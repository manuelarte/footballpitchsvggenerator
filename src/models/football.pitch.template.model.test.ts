import { describe, expect, test } from 'vitest'
import { FootballPitchTemplate } from '@/models/football.pitch.template.model'
import { FootballPitchVariables } from '@/models/football.pitch.variables.model'

function renderPitch (length: number, width: number): string {
  return new FootballPitchTemplate().apply(new FootballPitchVariables(length, width))
}

describe('football pitch SVG', () => {
  test.each([
    [90, 45],
    [105, 68],
    [120, 90],
  ])('keeps the markings to scale on a %s by %s pitch', (length, width) => {
    const svg = renderPitch(length, width)
    const center = width / 2
    const arc = svg.match(/id="penalty-arc" d="M ([\d.]+) 16\.5 A ([\d.]+) ([\d.]+) 0 0 0 ([\d.]+) 16\.5"/)

    expect(svg).toContain(`viewBox="0 0 ${width + 6} ${length + 6}"`)
    expect(svg).toContain(`id="border" d="M 0 0 h ${width} v ${length} h -${width} Z"`)
    expect(svg).toContain(`id="center-circle" r="9.15" cx="${center}" cy="${length / 2}"`)
    expect(svg).toContain(`id="penalty-area" d="M ${(width - 40.32) / 2} 0 v 16.5 h 40.32 v -16.5"`)
    expect(svg).toContain(`id="penalty-goal-area" d="M ${(width - 18.32) / 2} 0 v 5.5 h 18.32 v -5.5"`)
    expect(svg).toContain(`id="penalty-spot" r="0.11" cx="${center}" cy="11"`)
    expect(arc).not.toBeNull()
    const [, left, radiusX, radiusY, right] = arc!
    expect(Number(radiusX)).toBe(9.15)
    expect(Number(radiusY)).toBe(9.15)
    expect((Number(left) + Number(right)) / 2).toBeCloseTo(center)
    expect(Math.hypot(center - Number(left), 16.5 - 11)).toBeCloseTo(9.15)
    expect(Math.hypot(Number(right) - center, 16.5 - 11)).toBeCloseTo(9.15)
    expect(svg).toContain(`xlink:href="#penalty-up" transform="rotate(180, ${center}, ${length / 2})"`)
  })

  test('draws one-meter corner arcs at all four corners', () => {
    const svg = renderPitch(105, 68)
    expect(svg).toContain('id="corner-arc-left-up" d="M 0 1 A 1 1 0 0 0 1 0"')
    expect(svg).toContain('transform="translate(68 0) rotate(90)"')
    expect(svg).toContain('transform="translate(0 105) rotate(270)"')
    expect(svg).toContain('transform="translate(68 105) rotate(180)"')
  })

  test('draws a scaled goal and covers the entire canvas with grass', () => {
    const svg = renderPitch(120, 90)
    expect(svg).toContain('id="goal" transform="translate(41.34 -2)"')
    expect(svg).toContain('id="goal-frame" d="M 0 2 V 0 H 7.32 V 2"')
    expect(svg).toContain('<circle cx="0" cy="2" r="0.05" fill="white"')
    expect(svg).toContain('<circle cx="7.32" cy="2" r="0.05" fill="white"')
    expect(svg).toContain('id="net" patternUnits="userSpaceOnUse" width="0.15" height="0.15"')
    expect(svg).toContain('patternUnits="userSpaceOnUse" width="1" height="12"')
    expect(svg).toContain('id="pitch-grass" width="100%" height="100%"')
    expect(svg).toContain('id="grass-texture" patternUnits="userSpaceOnUse"')
    expect(svg).toContain('id="pitch-texture" width="100%" height="100%"')
  })

  test.each([
    [90, 45, '25.5', '18', '51', '96'],
    [105, 68, '14', '10.5', '74', '111'],
    [120, 90, '3', '3', '96', '126'],
  ])('centers a full %s by %s pitch on fixed preview turf', (length, width, x, y, fieldWidth, fieldHeight) => {
    const vars = new FootballPitchVariables(length, width)
    const template = new FootballPitchTemplate()
    const preview = template.applyPreview(vars)
    const exported = template.apply(vars)

    expect(preview).toContain('viewBox="0 0 96 126"')
    expect(preview).toContain('<rect id="pitch-grass" width="100%" height="100%"')
    expect(preview).toContain(`id="pitch-lines" fill="none" stroke="white" stroke-width="0.1" transform="translate(${x} ${y})"`)
    expect(exported).toContain(`viewBox="0 0 ${fieldWidth} ${fieldHeight}"`)
    expect(exported).toContain('id="pitch-lines" fill="none" stroke="white" stroke-width="0.1" transform="translate(3 3)"')
  })
})

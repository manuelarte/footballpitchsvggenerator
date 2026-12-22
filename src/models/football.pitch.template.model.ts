import type { FootballPitchVariables } from '@/models/football.pitch.variables.model'

export class FootballPitchTemplate {
  apply (vars: FootballPitchVariables): string {
    return templateSVG(vars.length, vars.width, vars.linesWidth, vars.extraSpace, vars.percentageShown)
  }
}

function templateSVG (
  pitchLength: number,
  pitchWidth: number,
  lineWidth: number,
  extraSpace: number,
  percentageShown: number,
): string {
  const centerX = pitchWidth / 2
  const circleRadius = 9.15
  const penaltySpotDistance = 11
  const penaltyAreaDepth = 16.5
  const arcHalfWidth = Math.sqrt(circleRadius ** 2 - (penaltyAreaDepth - penaltySpotDistance) ** 2)

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg
  xmlns="http://www.w3.org/2000/svg"
  xmlns:xlink="http://www.w3.org/1999/xlink"
  role="img"
  aria-labelledby="title"
  preserveAspectRatio="xMidYMid meet"
  viewBox="0 0 ${pitchWidth + 2 * extraSpace} ${percentageShown * (pitchLength + 2 * extraSpace)}">
  <title id="title">Football pitch</title>

  <defs>
    <pattern id="grass" patternUnits="userSpaceOnUse" width="1" height="12" y="${extraSpace}">
      <rect width="1" height="12" fill="#3E7B3E"/>
      <rect width="1" height="6" fill="#4A934A"/>
    </pattern>
    <pattern id="net" patternUnits="userSpaceOnUse" width="0.5" height="0.5">
      <path d="M 0 0 H 0.5 M 0 0 V 0.5" fill="none" stroke="white" stroke-opacity="0.5" stroke-width="0.02"/>
    </pattern>
  </defs>

  <rect id="pitch-grass" width="100%" height="100%" fill="url(#grass)"/>

  <g id="pitch-lines" fill="none" stroke="white" stroke-width="${lineWidth}" transform="translate(${extraSpace} ${extraSpace})">
    <path id="border" d="M 0 0 h ${pitchWidth} v ${pitchLength} h -${pitchWidth} Z"/>
    <path id="center-line" d="M 0 ${pitchLength / 2} h ${pitchWidth}"/>
    <circle id="center-circle" r="${circleRadius}" cx="${centerX}" cy="${pitchLength / 2}"/>
    <circle id="center-point" r="0.11" cx="${centerX}" cy="${pitchLength / 2}" stroke="none" fill="white"/>

    <g id="penalty-up">
      <g id="goal" transform="translate(${(pitchWidth - 7.32) / 2} -2)">
        <rect width="7.32" height="2" fill="url(#net)" stroke="none"/>
        <path id="goal-frame" d="M 0 2 V 0 H 7.32 V 2"/>
      </g>
      <path id="penalty-area" d="M ${(pitchWidth - 40.32) / 2} 0 v 16.5 h 40.32 v -16.5"/>
      <path id="penalty-goal-area" d="M ${(pitchWidth - 18.32) / 2} 0 v 5.5 h 18.32 v -5.5"/>
      <circle id="penalty-spot" r="0.11" cx="${centerX}" cy="${penaltySpotDistance}" stroke="none" fill="white"/>
      <path id="penalty-arc" d="M ${centerX - arcHalfWidth} ${penaltyAreaDepth} A ${circleRadius} ${circleRadius} 0 0 0 ${centerX + arcHalfWidth} ${penaltyAreaDepth}"/>
    </g>
    <use xlink:href="#penalty-up" transform="rotate(180, ${centerX}, ${pitchLength / 2})"/>
    <g id="corner-arcs">
      <path id="corner-arc-left-up" d="M 0 1 A 1 1 0 0 0 1 0"/>
      <use id="corner-arc-right-down" xlink:href="#corner-arc-left-up" transform="translate(${pitchWidth} ${pitchLength}) rotate(180)"/>
      <use id="corner-arc-right-up" xlink:href="#corner-arc-left-up" transform="translate(${pitchWidth} 0) rotate(90)"/>
      <use id="corner-arc-left-down" xlink:href="#corner-arc-left-up" transform="translate(0 ${pitchLength}) rotate(270)"/>
    </g>
  </g>
</svg>`
}

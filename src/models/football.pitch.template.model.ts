import { type FootballPitchVariables, MAX_PITCH_LENGTH, MAX_PITCH_WIDTH } from '@/models/football.pitch.variables.model'

export class FootballPitchTemplate {
  apply (vars: FootballPitchVariables): string {
    return templateSVG(vars.length, vars.width, vars.linesWidth, vars.extraSpace)
  }

  applyPreview (vars: FootballPitchVariables): string {
    return templateSVG(vars.length, vars.width, vars.linesWidth, vars.extraSpace, true)
  }
}

function templateSVG (
  pitchLength: number,
  pitchWidth: number,
  lineWidth: number,
  extraSpace: number,
  preview = false,
): string {
  const width = pitchWidth + 2 * extraSpace
  const height = pitchLength + 2 * extraSpace
  const canvasWidth = preview ? MAX_PITCH_WIDTH + 2 * extraSpace : width
  const canvasHeight = preview ? MAX_PITCH_LENGTH + 2 * extraSpace : height
  const offsetX = (canvasWidth - width) / 2
  const offsetY = (canvasHeight - height) / 2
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
  viewBox="0 0 ${canvasWidth} ${canvasHeight}">
  <title id="title">Football pitch</title>

  <defs>
    <linearGradient id="grass-light" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#478448"/>
      <stop offset="0.5" stop-color="#508e4e"/>
      <stop offset="1" stop-color="#478448"/>
    </linearGradient>
    <linearGradient id="grass-dark" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#356b3a"/>
      <stop offset="0.5" stop-color="#3d7940"/>
      <stop offset="1" stop-color="#356b3a"/>
    </linearGradient>
    <pattern id="grass" patternUnits="userSpaceOnUse" width="1" height="12" y="${extraSpace}">
      <rect width="1" height="12" fill="url(#grass-dark)"/>
      <rect width="1" height="6" fill="url(#grass-light)"/>
    </pattern>
    <pattern id="grass-texture" patternUnits="userSpaceOnUse" width="4" height="4">
      <path d="M .2 .5 l .35 -.08 M 1.4 .3 l .3 .05 M 2.8 .7 l .4 -.06 M .8 1.7 l .38 .08 M 2 1.4 l .3 -.05 M 3.5 2 l .3 .06 M .2 3 l .4 -.05 M 1.6 3.5 l .3 .05 M 2.7 2.9 l .4 -.08" fill="none" stroke="#d4e5b4" stroke-opacity="0.16" stroke-width="0.05"/>
      <path d="M .8 .9 l .35 .06 M 2.1 .5 l .3 -.05 M 3.5 1.1 l .3 .06 M .3 2.1 l .35 -.07 M 1.5 2.4 l .4 .05 M 2.8 1.9 l .35 -.06 M .9 3.5 l .3 .05 M 2.2 3.2 l .35 -.06 M 3.5 3.4 l .3 .05" fill="none" stroke="#173d20" stroke-opacity="0.18" stroke-width="0.05"/>
    </pattern>
    <pattern id="net" patternUnits="userSpaceOnUse" width="0.15" height="0.15">
      <path d="M 0 0 H 0.15 M 0 0 V 0.15" fill="none" stroke="white" stroke-opacity="0.55" stroke-width="0.01"/>
    </pattern>
  </defs>

  <rect id="pitch-grass" width="100%" height="100%" fill="url(#grass)"/>
  <rect id="pitch-texture" width="100%" height="100%" fill="url(#grass-texture)"/>

  <g id="pitch-lines" fill="none" stroke="white" stroke-width="${lineWidth}" transform="translate(${extraSpace + offsetX} ${extraSpace + offsetY})">
    <path id="border" d="M 0 0 h ${pitchWidth} v ${pitchLength} h -${pitchWidth} Z"/>
    <path id="center-line" d="M 0 ${pitchLength / 2} h ${pitchWidth}"/>
    <circle id="center-circle" r="${circleRadius}" cx="${centerX}" cy="${pitchLength / 2}"/>
    <circle id="center-point" r="0.11" cx="${centerX}" cy="${pitchLength / 2}" stroke="none" fill="white"/>

    <g id="penalty-up">
      <g id="goal" transform="translate(${(pitchWidth - 7.32) / 2} -2)">
        <path d="M 0 2 V 0 H 7.32 V 2" stroke="#173d20" stroke-opacity="0.35" stroke-width="${lineWidth * 2}" transform="translate(0.08 0.08)"/>
        <rect width="7.32" height="2" fill="url(#net)" stroke="none"/>
        <path id="goal-frame" d="M 0 2 V 0 H 7.32 V 2"/>
        <circle cx="0" cy="2" r="${lineWidth / 2}" fill="white" stroke="none"/>
        <circle cx="7.32" cy="2" r="${lineWidth / 2}" fill="white" stroke="none"/>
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

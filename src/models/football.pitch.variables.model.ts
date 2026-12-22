export const MAX_PITCH_LENGTH = 120
export const MAX_PITCH_WIDTH = 90

export class FootballPitchVariables {
  private readonly _extraSpace: number
  private readonly _length: number
  private readonly _linesWidth: number
  private readonly _width: number

  constructor (length: number, width: number) {
    if (length < 90 || length > MAX_PITCH_LENGTH) {
      throw new Error(`not valid length: ${length}`)
    }
    if (width < 45 || width > MAX_PITCH_WIDTH) {
      throw new Error(`not valid width: ${width}`)
    }
    this._extraSpace = 3
    this._length = length
    this._linesWidth = 0.1
    this._width = width
  }

  get extraSpace (): number {
    return this._extraSpace
  }

  /**
   * The length of the pitch.
   */
  get length (): number {
    return this._length
  }

  /**
   * The width of the lines.
   */
  get linesWidth (): number {
    return this._linesWidth
  }

  /**
   * The width of the pitch.
   */
  get width () {
    return this._width
  }
}

const RKM_PATTERN =
  /^([+-]?)(\d*)(T|G|M|K|k|m|µ|μ|u|n|p|f|R|r|Ω)(\d+)([a-zA-ZΩµμ]*)$/

/**
 * Normalizes IEC 60062 RKM notation (e.g. "4k7" -> "4.7k", "2u2F" -> "2.2uF",
 * "1R5" -> "1.5Ω", "R47" -> "0.47Ω") into standard decimal + unit syntax.
 */
export function normalizeRkmNotation(
  input: string,
  options?: { unitlessR?: boolean },
): string {
  const trimmed = input.trim()
  const match = trimmed.match(RKM_PATTERN)
  if (!match) return input

  const [, sign, intPart, marker, fracPart, trailingUnit] = match
  const normalizedInt = intPart === "" ? "0" : intPart

  if (marker === "R" || marker === "r" || marker === "Ω") {
    const suffix = trailingUnit || (options?.unitlessR ? "" : "Ω")
    return `${sign}${normalizedInt}.${fracPart}${suffix}`
  }

  return `${sign}${normalizedInt}.${fracPart}${marker}${trailingUnit}`
}

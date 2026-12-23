export function isAtLeast(version: string | undefined, wanted: `${number}.${number}.${number}`): boolean {
  const parts = version?.match(/^v?(\d+)\.(\d+)\.(\d+)/)?.slice(1).map(Number)
  if (!parts) return false
  const target = wanted.split('.').map(Number)
  const index = parts.findIndex((part, i) => part !== target[i])
  return index === -1 || parts[index]! > target[index]!
}

export class Invalid extends Error {}
export function requireThat(ok, message) {
  if (!ok) throw new Invalid(message)
}
export function field(form, key, max, min = 1) {
  const value = String(form.get(key) ?? '').trim()
  requireThat(
    value.length >= min && value.length <= max,
    'Check ' + key + ' (' + min + '–' + max + ' characters).',
  )
  return value
}
export function handle(s) {
  s = s.toLowerCase()
  requireThat(
    /^[a-z0-9][a-z0-9_-]{2,29}$/.test(s),
    'Choose a 3–30 character handle using letters, digits, underscores or hyphens.',
  )
  return s
}
export function email(s) {
  requireThat(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 254, 'Enter a valid email.')
  return s.toLowerCase()
}
export function cents(s) {
  requireThat(
    /^\d{1,5}(\.\d{1,2})?$/.test(s),
    'Enter a dollar price with up to two decimal places.',
  )
  const n = Math.round(Number(s) * 100)
  requireThat(n === 0 || n >= 50, 'Use $0 for free or at least $0.50.')
  return n
}

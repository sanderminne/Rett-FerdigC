export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function isValidId(id: string): boolean {
  return typeof id === 'string' && id.length > 0
}

export function isValidName(name: string): boolean {
  return typeof name === 'string' && name.trim().length > 0
}

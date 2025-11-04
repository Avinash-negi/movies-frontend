export function isValidEmail(email: string): boolean {
  const re = /^(?:[a-zA-Z0-9_'^&\/+-])+(?:\.(?:[a-zA-Z0-9_'^&\/+-])+)*@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
  return re.test(email.trim());
}

export function isValidYear(year: number): boolean {
  const now = new Date().getFullYear();
  return Number.isInteger(year) && year >= 1900 && year <= now + 10;
}

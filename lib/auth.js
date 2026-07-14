export const SESSION_COOKIE = 'crm_session';
export const SESSION_VALUE = 'true';

export function checkPassword(candidate) {
  const expected = process.env.ADMIN_PASSWORD || 'admin123';
  return candidate === expected;
}

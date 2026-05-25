// src/utils/auth.js
// Module 7-8: Mock JWT / localStorage token system

const TOKEN_KEY = 'aurora_token';

/**
 * Encode a user object as a base64 "mock JWT" and persist to localStorage.
 * Real JWTs have 3 parts; this mock just uses a single base64 payload.
 */
export function saveToken(user) {
  const payload = btoa(JSON.stringify({ ...user, iat: Date.now() }));
  localStorage.setItem(TOKEN_KEY, payload);
}

/** Remove the auth token (logout). */
export function removeToken() {
  localStorage.removeItem(TOKEN_KEY);
}

/** Return the raw token string, or null if not present. */
export function getRawToken() {
  return localStorage.getItem(TOKEN_KEY);
}

/**
 * Decode the stored mock JWT and return the user object,
 * or null if the token is missing / malformed.
 */
export function decodeToken() {
  try {
    const raw = localStorage.getItem(TOKEN_KEY);
    if (!raw) return null;
    return JSON.parse(atob(raw));
  } catch {
    return null;
  }
}

/** Validate a student ID in range 252U1R1001 – 252U1R1500. */
export function validateStudentId(id) {
  const match = id.trim().match(/^252U1R(\d+)$/i);
  if (!match) return false;
  const num = parseInt(match[1], 10);
  return num >= 1001 && num <= 1500;
}

/** Validate canteen password. */
export function validateCanteenPassword(pw) {
  return pw === 'AURORA@CANTEEN';
}

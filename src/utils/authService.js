/**
 * Authentication service structured for future Firebase or Supabase integration.
 * When no backend credentials are configured via VITE_AUTH_PROVIDER,
 * this runs in clearly labelled Simulated Demo Authentication Mode.
 *
 * Security note: Plaintext passwords are NEVER stored in LocalStorage.
 */

const SESSION_KEY = 'aarsa_demo_session_v1';
const USERS_REGISTRY_KEY = 'aarsa_demo_users_v1';

export const AUTH_CONFIG = {
  provider: import.meta.env.VITE_AUTH_PROVIDER || 'demo',
  isDemoMode:
    !import.meta.env.VITE_FIREBASE_API_KEY &&
    !import.meta.env.VITE_SUPABASE_URL,
};

/**
 * Computes a salted SHA-256 hex digest using Web Crypto so plaintext
 * passwords are never persisted in LocalStorage even in demo mode.
 */
async function hashPassword(password, salt) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(`${salt}::${password}`);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback non-plaintext deterministic obfuscation if subtle crypto is unavailable
  let acc = 0;
  const combined = `${salt}:${password}`;
  for (let i = 0; i < combined.length; i += 1) {
    acc = (acc * 31 + combined.charCodeAt(i)) >>> 0;
  }
  return `fb_${acc.toString(16)}`;
}

function readRegistry() {
  try {
    const raw = localStorage.getItem(USERS_REGISTRY_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeRegistry(users) {
  localStorage.setItem(USERS_REGISTRY_KEY, JSON.stringify(users));
}

export function getStoredSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearStoredSession() {
  localStorage.removeItem(SESSION_KEY);
}

export async function signUpWithEmail({ name, email, password }) {
  const normalizedEmail = email.trim().toLowerCase();
  const cleanName = name.trim();

  if (!AUTH_CONFIG.isDemoMode) {
    throw new Error(
      'External Firebase/Supabase credentials detected, but provider SDK adapter is not wired yet.'
    );
  }

  const users = readRegistry();
  const existing = users.find((u) => u.email === normalizedEmail);
  if (existing) {
    throw new Error('An account with this email already exists. Please sign in.');
  }

  const salt = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const passwordDigest = await hashPassword(password, salt);

  const newUserRecord = {
    id: `usr_${Date.now().toString(36)}`,
    name: cleanName,
    email: normalizedEmail,
    salt,
    passwordDigest,
    createdAt: new Date().toISOString(),
  };

  writeRegistry([...users, newUserRecord]);

  const safeSessionUser = {
    id: newUserRecord.id,
    name: newUserRecord.name,
    email: newUserRecord.email,
    provider: 'demo-simulated',
    createdAt: newUserRecord.createdAt,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(safeSessionUser));
  return safeSessionUser;
}

export async function signInWithEmail({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  if (!AUTH_CONFIG.isDemoMode) {
    throw new Error(
      'External Firebase/Supabase credentials detected, but provider SDK adapter is not wired yet.'
    );
  }

  const users = readRegistry();
  const found = users.find((u) => u.email === normalizedEmail);

  if (!found) {
    throw new Error(
      'No demo account found for this email. Please create an account or use Quick Demo Sign-In.'
    );
  }

  const attemptDigest = await hashPassword(password, found.salt);
  if (attemptDigest !== found.passwordDigest) {
    throw new Error('Incorrect password. Please try again or reset your password.');
  }

  const safeSessionUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    provider: 'demo-simulated',
    createdAt: found.createdAt,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(safeSessionUser));
  return safeSessionUser;
}

export async function signInAsDemoGuest() {
  const demoUser = {
    id: 'usr_demo_guest',
    name: 'AARSA Connoisseur',
    email: 'guest@aarsa-demo.example',
    provider: 'demo-simulated',
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(demoUser));
  return demoUser;
}

export async function requestPasswordReset(email) {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes('@')) {
    throw new Error('Please enter a valid email address.');
  }
  return {
    sent: true,
    message: `Simulated reset notice: In production, a password reset link would be sent to ${normalizedEmail}.`,
  };
}

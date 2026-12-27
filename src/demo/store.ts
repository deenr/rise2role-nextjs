'use client';

import { jobApplication, jobCategory, sharedBoardLink, userProfile } from '@/types/models';
import { useSyncExternalStore } from 'react';
import seed from './seed.json';

/**
 * The whole app runs on this store. The first visit copies seed.json into the
 * browser's local storage; every change after that only touches that copy.
 */
export interface DemoState {
  signedIn: boolean;
  profile: userProfile;
  categories: jobCategory[];
  applications: jobApplication[];
  sharedBoard: sharedBoardLink;
}

export const DEMO_EMAIL = seed.profile.email;
export const DEMO_PASSWORD = 'demo1234';

// Raise the version when the shape of DemoState changes: visitors then start from the seed again.
const STORAGE_KEY = 'rise2role-demo-v1';

let state: DemoState | null = null;
const listeners = new Set<() => void>();

const seedState = (signedIn: boolean): DemoState => ({ signedIn, ...structuredClone(seed) });

function read(): DemoState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as DemoState;
  } catch {
    // Storage is blocked or its content is broken, so start from the seed.
  }
  const initial = seedState(false);
  write(initial);
  return initial;
}

function write(next: DemoState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage is blocked or full: the demo still works until the page is closed.
  }
}

export function getDemoState(): DemoState {
  state ??= read();
  return state;
}

export function updateDemoState(change: Partial<DemoState>) {
  state = { ...getDemoState(), ...change };
  write(state);
  listeners.forEach((listener) => listener());
}

function onStorage(event: StorageEvent) {
  // Another tab changed the demo. A null key means that storage was cleared.
  if (event.key !== STORAGE_KEY && event.key !== null) return;
  state = null;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  if (listeners.size === 0) window.addEventListener('storage', onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener('storage', onStorage);
  };
}

/** The demo data, or null while the page is still being rendered on the server. */
export function useDemoState(): DemoState | null {
  return useSyncExternalStore(subscribe, getDemoState, () => null);
}

export function signIn(email: string, password: string): boolean {
  if (email.trim().toLowerCase() !== DEMO_EMAIL || password !== DEMO_PASSWORD) return false;
  updateDemoState({ signedIn: true });
  return true;
}

export function signOut() {
  updateDemoState({ signedIn: false });
}

export function resetDemo() {
  updateDemoState(seedState(getDemoState().signedIn));
}

export const sortedCategories = (demo: DemoState) => [...demo.categories].sort((a, b) => a.order - b.order);

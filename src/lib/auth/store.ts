import "server-only";

import { randomBytes } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { DEMO_ACCOUNTS, DEMO_PASSWORD } from "./constants";
import { hashPassword, verifyPassword } from "./password";
import type { PublicUser, Role } from "./types";

export type { PublicUser, Role };

type StoredUser = PublicUser & { passwordHash: string };

type ResetToken = {
  token: string;
  userId: string;
  expiresAt: string;
};

type Store = {
  users: StoredUser[];
  resets: ResetToken[];
};

export type AuthAdapter = {
  findById(id: string): Promise<PublicUser | null>;
  verifyCredentials(email: string, password: string): Promise<PublicUser | null>;
  register(input: {
    name: string;
    email: string;
    password: string;
  }): Promise<{ user: PublicUser } | { error: "taken" }>;
  updateProfile(id: string, name: string): Promise<PublicUser | null>;
  changePassword(
    id: string,
    current: string,
    next: string,
  ): Promise<"ok" | "invalid">;
  requestPasswordReset(email: string): Promise<string | null>;
  resetPassword(token: string, password: string): Promise<"ok" | "invalid">;
};

const FILE = path.join(process.cwd(), ".data", "auth-store.json");

let memory: Store | null = null;
let queue: Promise<void> = Promise.resolve();

function toPublic(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}

function seedStore(): Store {
  const passwordHash = hashPassword(DEMO_PASSWORD);
  return {
    users: DEMO_ACCOUNTS.map((account) => ({
      id: account.id,
      name: account.name,
      email: account.email,
      role: account.role,
      passwordHash,
      createdAt: "2026-08-12T15:00:00.000Z",
    })),
    resets: [],
  };
}

function load(): Store {
  if (memory) return memory;
  try {
    memory = JSON.parse(readFileSync(FILE, "utf8")) as Store;
  } catch {
    memory = seedStore();
    persist(memory);
  }
  return memory;
}

function persist(store: Store) {
  try {
    mkdirSync(path.dirname(FILE), { recursive: true });
    writeFileSync(FILE, JSON.stringify(store, null, 2));
  } catch {
    // The in-memory store still serves the current process.
  }
}

function mutate<T>(fn: (store: Store) => T): Promise<T> {
  const run = queue.then(() => fn(load()));
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function findByEmail(store: Store, email: string) {
  const normalized = email.trim().toLowerCase();
  return store.users.find((user) => user.email === normalized) ?? null;
}

export function createDemoAuthAdapter(): AuthAdapter {
  return {
    async findById(id) {
      const user = load().users.find((item) => item.id === id);
      return user ? toPublic(user) : null;
    },
    async verifyCredentials(email, password) {
      const user = findByEmail(load(), email);
      if (!user || !verifyPassword(password, user.passwordHash)) return null;
      return toPublic(user);
    },
    async register({ name, email, password }) {
      return mutate((store) => {
        const normalized = email.trim().toLowerCase();
        if (findByEmail(store, normalized)) return { error: "taken" as const };
        const user: StoredUser = {
          id: `usr_${randomBytes(6).toString("hex")}`,
          name: name.trim(),
          email: normalized,
          role: "member",
          passwordHash: hashPassword(password),
          createdAt: new Date().toISOString(),
        };
        store.users.push(user);
        persist(store);
        return { user: toPublic(user) };
      });
    },
    async updateProfile(id, name) {
      return mutate((store) => {
        const user = store.users.find((item) => item.id === id);
        if (!user) return null;
        user.name = name.trim();
        persist(store);
        return toPublic(user);
      });
    },
    async changePassword(id, current, next) {
      return mutate((store) => {
        const user = store.users.find((item) => item.id === id);
        if (!user || !verifyPassword(current, user.passwordHash)) return "invalid" as const;
        user.passwordHash = hashPassword(next);
        persist(store);
        return "ok" as const;
      });
    },
    async requestPasswordReset(email) {
      return mutate((store) => {
        const user = findByEmail(store, email);
        if (!user) return null;
        const token = randomBytes(24).toString("hex");
        store.resets = store.resets.filter((item) => item.userId !== user.id);
        store.resets.push({
          token,
          userId: user.id,
          expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
        });
        persist(store);
        return token;
      });
    },
    async resetPassword(token, password) {
      return mutate((store) => {
        const reset = store.resets.find((item) => item.token === token);
        if (!reset || Date.parse(reset.expiresAt) < Date.now()) return "invalid" as const;
        const user = store.users.find((item) => item.id === reset.userId);
        if (!user) return "invalid" as const;
        user.passwordHash = hashPassword(password);
        store.resets = store.resets.filter((item) => item.token !== token);
        persist(store);
        return "ok" as const;
      });
    },
  };
}

let adapter: AuthAdapter | null = null;

export function getAuthAdapter() {
  adapter ??= createDemoAuthAdapter();
  return adapter;
}

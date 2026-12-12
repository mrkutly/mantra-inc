import type { KeystoneConfig } from "@keystone-6/core/types";
import { Envar } from "../environment";
import { seedDb } from "../seeds";
import { Env } from "../types";

export const DBConfig: Record<Env, KeystoneConfig["db"]> = {
  development: {
    provider: 'postgresql' as const,
    url: 'postgres://postgres:postgres@localhost:5432/mantra',
    enableLogging: true,
    onConnect: seedDb,
    idField: { kind: 'uuid' as const },
  },
  production: {
    provider: 'postgresql' as const,
    url: Envar.databaseUrl!,
    enableLogging: true,
    onConnect: seedDb,
    idField: { kind: 'uuid' as const },
  },
}

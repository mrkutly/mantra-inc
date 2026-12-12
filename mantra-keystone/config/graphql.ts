import type { KeystoneConfig } from "@keystone-6/core/types";
import { Env } from "../types";

export const GQLConfig: Record<Env, KeystoneConfig["graphql"]> = {
  [Env.development]: {},
  [Env.production]: {
    playground: true,
    apolloConfig: { introspection: true },
  }
}


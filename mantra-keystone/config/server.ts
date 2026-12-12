import type { KeystoneConfig } from "@keystone-6/core/types";
import { Envar } from "../environment";
import { Env } from "../types";

const PORT = Number(Envar.port ?? 3000)

export const ServConfig: Record<Env, KeystoneConfig["server"]> = {
  development: { port: 3000 },
  production: {
    cors: { origin: ['*'] },
    port: PORT
  }
}


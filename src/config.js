// SPDX-License-Identifier: Apache-2.0

"use strict";

/**
 * Runtime configuration, read from environment variables.
 * No credentials are hard-coded. Empty database values are deliberate:
 * the server should still start, and /db/health reports the real state.
 */
const config = {
  port: Number(process.env.PORT) || 3000,
  database: {
    host: process.env.DB_HOST || "127.0.0.1",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "",
  },
};

module.exports = config;

// SPDX-License-Identifier: Apache-2.0

"use strict";

const express = require("express");
const _ = require("lodash");
const mysql = require("mysql2/promise");
const config = require("./config");

const app = express();
app.use(express.json());

let pool = null;

/**
 * Create the MySQL connection pool lazily, only when a route needs it.
 * This lets the server (and the health check) start without a database.
 */
function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: config.database.host,
      port: config.database.port,
      user: config.database.user,
      password: config.database.password,
      database: config.database.database,
      waitForConnections: true,
      connectionLimit: 5,
    });
  }
  return pool;
}

app.get("/health", (req, res) => {
  res.json({ status: "ok", project: "swe311-lab01" });
});

app.get("/", (req, res) => {
  const features = _.compact([
    "Express HTTP server",
    "Lodash utilities",
    "MySQL2 database driver (lazy pool)",
    null,
  ]);
  res.json({
    project: "SWE311 Lab Exercise 1.1",
    topic: "License Compliance Audit and SPDX Integration",
    license: "Apache-2.0",
    features,
  });
});

app.get("/db/health", async (req, res) => {
  // Be honest when no database is configured instead of faking a pass.
  if (!config.database.user || !config.database.database) {
    return res.status(503).json({
      status: "not configured",
      detail: "Set DB_USER, DB_PASSWORD and DB_NAME to enable the database check.",
    });
  }
  try {
    await getPool().query("SELECT 1");
    return res.json({ status: "ok", database: "reachable" });
  } catch (error) {
    return res.status(503).json({ status: "unavailable", detail: error.code || "DB_ERROR" });
  }
});

if (require.main === module) {
  app.listen(config.port, () => {
    console.log(`swe311-lab01 listening on http://127.0.0.1:${config.port}`);
  });
}

module.exports = app;

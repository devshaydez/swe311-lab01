# SWE311 Lab Exercise 1.1

**License Compliance Audit and SPDX Integration**

A small Node.js project built with Express, Lodash and MySQL2, audited for
open-source license compliance and released under the Apache License 2.0.

I installed three packages and npm brought in 75. So instead of only
checking the licenses I picked myself, I audited the full tree that
would actually ship. Short version: everything in it is permissive, a
proprietary product could use this stack, and the one thing to keep out
of it is an AGPL library added without thinking. The full reasoning is
in [LICENSE_AUDIT.md](LICENSE_AUDIT.md).

## Audit at a glance

```text
Direct dependencies        3    express, lodash, mysql2 (all MIT)
Packages installed        75    what npm actually brought in
Audit entries             76    75 packages + this project itself
MIT                       69
ISC                        4    inherits, once, setprototypeof, wrappy
Apache-2.0                 2    long (via mysql2) + this project
BSD-3-Clause               1    qs (via express)
Copyleft found             0    no GPL, LGPL, AGPL, MPL or EPL
Verdict                    OK for a proprietary product, with notices kept
```

## How the audit flows

```text
npm install express lodash mysql2
        |
        v
75 packages in node_modules (3 direct + 72 transitive)
        |
        v
npx license-checker --summary   -->   docs/license-checker-summary.txt
npx license-checker --json      -->   docs/license-checker.json
        |
        v
Analysis, AGPL scenario and compatibility matrix in LICENSE_AUDIT.md
```

## Project structure

```text
swe311-lab01/
├── src/
│   ├── index.js              Express server (health and info routes)
│   └── config.js             Environment-based configuration
├── scripts/
│   └── verify-spdx.js        Checks SPDX headers on every source file
├── docs/
│   ├── license-checker-summary.txt
│   ├── license-checker.json  Full dependency license evidence
│   └── verification.txt      Recorded verification output
├── LICENSE                   Apache License 2.0 (full text)
├── LICENSE_AUDIT.md          License compliance audit report
├── NOTICE                    Project attribution notice
├── package.json
└── package-lock.json
```

## Run

```bash
npm install
npm start
```

Then open <http://127.0.0.1:3000/health>. The server starts without a
database; the MySQL2 pool is created lazily and only used by `/db/health`
when `DB_HOST`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` are set.

## License audit

```bash
npx license-checker --summary
# or
npm run license-check
```

## Verify SPDX headers

Every source file begins with:

```js
// SPDX-License-Identifier: Apache-2.0
```

Check them all with:

```bash
npm run verify-spdx
```

## Notes from building it

- The server starts without a database on purpose. The MySQL2 pool is
  created lazily, and `/db/health` says "not configured" until real
  credentials are set, rather than pretending to be connected.
- The audit count is 76, not 75, because `license-checker` counts this
  project in its own report. That confused me for a minute too.
- `npm run verify-spdx` fails if any source file loses its SPDX header,
  so the headers cannot quietly rot as files are added.

## License

Apache-2.0. See [LICENSE](LICENSE), [NOTICE](NOTICE) and the full audit in
[LICENSE_AUDIT.md](LICENSE_AUDIT.md).

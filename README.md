# SWE311 Lab Exercise 1.1

License Compliance Audit and SPDX Integration.

This is a small Node.js project that uses Express, Lodash and MySQL2.
The licenses of all installed packages were checked with
`license-checker`, and SPDX license headers were added to the source
files. The full report is in [LICENSE_AUDIT.md](LICENSE_AUDIT.md).

## Installation

```bash
npm install
```

## Run

```bash
npm start
```

The server starts on port 3000 by default. The port can be changed with
the `PORT` environment variable. A database is not required to start the
server. To enable the database check, set `DB_HOST`, `DB_PORT`,
`DB_USER`, `DB_PASSWORD` and `DB_NAME`.

Routes:

- `GET /` returns basic information about the project.
- `GET /health` returns the server status.
- `GET /db/health` checks the database connection.

## License check

```bash
npx license-checker --summary
```

This can also be run with:

```bash
npm run license-check
```

## Verify SPDX headers

```bash
npm run verify-spdx
```

## Project structure

```text
swe311-lab01/
├── LICENSE
├── LICENSE_AUDIT.md
├── NOTICE
├── README.md
├── docs/
│   ├── license-checker-summary.txt
│   ├── license-checker.json
│   └── verification.txt
├── package.json
├── package-lock.json
├── scripts/
│   └── verify-spdx.js
└── src/
    ├── config.js
    └── index.js
```

## License

This project is licensed under the Apache License, Version 2.0. See the
[LICENSE](LICENSE) file for the full text and the [NOTICE](NOTICE) file
for attribution. The dependencies keep their own licenses, as listed in
[LICENSE_AUDIT.md](LICENSE_AUDIT.md).

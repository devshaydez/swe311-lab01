# SWE311 Lab Exercise 1.1: License Compliance Audit Report

**Course:** SWE311
**Topic:** License Compliance Audit and SPDX Integration
**Project:** swe311-lab01 (Node.js)
**Author:** Charles Anene
**Project license:** Apache-2.0
**Date:** 20 December 2026

## 1. Objective

The objective of this lab is to check the licenses of the packages used
in a Node.js project and to apply SPDX license identifiers to the source
files. The project uses three direct dependencies: Express, Lodash and
MySQL2. The audit also covers their transitive dependencies, since those
packages are installed and distributed with the project as well.

The report answers three questions:

1. What licenses are present in the installed packages?
2. Can these packages be used in a proprietary commercial product?
3. What would happen if an AGPL-3.0 licensed library is added later?

## 2. Tools and commands used

The project was created and audited with the following commands:

```bash
mkdir swe311-lab01
cd swe311-lab01
npm init -y
npm install express lodash mysql2
npx license-checker --summary
```

Node.js v24.22.1 and npm 10.9.4 were used. The `license-checker` tool
reads the license field of every package in `node_modules` and reports a
summary by license type. The full output is saved in
`docs/license-checker-summary.txt` and `docs/license-checker.json`.

## 3. Results

### 3.1 Direct dependencies

| Package | Version installed | License |
| --- | --- | --- |
| express | 5.3.0 | MIT |
| lodash | 4.18.1 | MIT |
| mysql2 | 3.27.0 | MIT |

All three direct dependencies use the MIT license.

### 3.2 License summary for all installed packages

Running `npx license-checker --summary` gave this result:

```text
├─ MIT: 69
├─ ISC: 4
├─ Apache-2.0: 2
└─ BSD-3-Clause: 1
```

The total is 76 entries. This is made up of the 75 packages installed by
npm plus this project itself, which is licensed under Apache-2.0. The
second Apache-2.0 entry is the `long` package, which comes in through
mysql2. The BSD-3-Clause package is `qs`. The four ISC packages are
`inherits`, `once`, `setprototypeof` and `wrappy`.

No GPL, LGPL or AGPL packages were found in the installed tree.

## 4. Analysis

### 4.1 Suitability for a proprietary commercial product

The licenses found in this project are suitable for a proprietary
commercial product. MIT, ISC, BSD-3-Clause and Apache-2.0 are all
permissive licenses. They allow the software to be used, modified and
sold as part of a closed-source product. The company does not have to
publish its own source code because of these packages.

There are still conditions to follow:

- The copyright and license notices of the MIT, ISC and BSD-3-Clause
  packages must be kept in the distributed product.
- For BSD-3-Clause, the name of the copyright holder must not be used to
  endorse or promote the product without permission.
- For Apache-2.0 packages, a copy of the Apache-2.0 license must be
  included, any `NOTICE` file contents must be reproduced, and modified
  files must be marked as changed. Apache-2.0 also includes a patent
  grant, which ends if the user files a patent claim against the work.

In practice, this means the company should keep a list of the open-source
packages it uses, include their license texts and notices with the
product, and re-run the license check when dependencies are added or
updated. The versions in `package-lock.json` should be kept so that the
audited set of packages is the set that is actually shipped.

### 4.2 Effect of adding an AGPL-3.0 library later

The position would change if the company later adds a library licensed
under AGPL-3.0 (the GNU Affero General Public License, version 3).

AGPL-3.0 is a copyleft license. If an AGPL-3.0 library is combined with
the company's code into one program, the combined work must be licensed
under AGPL-3.0 as a whole. The company would have to provide the
complete corresponding source code to everyone who receives the program.

AGPL-3.0 also has a network clause (section 13) which GPLv3 does not
have. If users interact with the program over a network, for example
through a website or an API, they must also be offered the source code.
This closes the gap where a company could run GPL software as a hosted
service without distributing it and so avoid sharing the source.

For a proprietary product, the result is that the company could no
longer keep the combined work closed-source. Its options would be:

- not use the AGPL-3.0 library, and find a permissively licensed
  alternative instead;
- replace the library before the product is released or hosted;
- obtain a separate commercial license from the library's copyright
  holder, if one is offered; or
- accept AGPL-3.0 and release the source code of the combined work.

For this reason, new dependencies should be checked before they are
added, not after. One AGPL-3.0 package in the tree is enough to affect
the licensing of the whole product.

## 5. License compatibility matrix

The table below shows whether code under the license in the row can be
included in a work distributed under the license in the column.

| From / Into | MIT | Apache-2.0 | GPLv3 | AGPLv3 | Proprietary |
| --- | --- | --- | --- | --- | --- |
| MIT | Yes | Yes | Yes | Yes | Yes |
| Apache-2.0 | No | Yes | Yes | Yes | Yes |
| GPLv3 | No | No | Yes | Yes | No |
| AGPLv3 | No | No | No | Yes | No |

Notes on the matrix:

- MIT is permissive, so MIT code can be used in MIT, Apache-2.0, GPLv3,
  AGPLv3 and proprietary works, as long as the MIT notice is retained.
- Apache-2.0 code can be included in a GPLv3 or AGPLv3 work. This
  compatibility is one-way: GPLv3 code cannot be relicensed under
  Apache-2.0. Apache-2.0 code also cannot simply be relicensed as MIT,
  because its notice, patent and `NOTICE` file conditions still apply,
  although it can be used next to MIT code in the same product.
- GPLv3 code can be combined with AGPLv3 code, and the result is
  distributed under AGPLv3. AGPLv3 code cannot be moved into GPLv3,
  Apache-2.0, MIT or a proprietary license, because that would remove
  the network copyleft condition.
- A proprietary product can include MIT, ISC, BSD-3-Clause and
  Apache-2.0 components. It cannot include GPLv3 or AGPLv3 components in
  the combined work unless a separate commercial license is obtained.

| Feature | MIT | Apache-2.0 | GPLv3 | AGPLv3 |
| --- | --- | --- | --- | --- |
| Type | Permissive | Permissive | Copyleft | Copyleft |
| Proprietary use allowed | Yes | Yes | No | No |
| Source code must be shared | No | No | On distribution | On distribution and network use |
| Copyright and license notices kept | Yes | Yes | Yes | Yes |
| Modified files must be marked | No | Yes | Yes | Yes |
| Patent grant included | No | Yes | Yes | Yes |
| Network use clause | No | No | No | Yes |

## 6. SPDX headers

An SPDX license identifier was added to the first line of every source
file in the project:

```js
// SPDX-License-Identifier: Apache-2.0
```

The files with the header are:

- `src/index.js`
- `src/config.js`
- `scripts/verify-spdx.js`

SPDX identifiers give the license of a file in a standard, machine
readable form, so tools can detect it without reading the full license
text.

The headers were verified with:

```bash
npm run verify-spdx
grep -rn "SPDX-License-Identifier" src scripts
```

Result:

```text
OK   src/config.js: // SPDX-License-Identifier: Apache-2.0
OK   src/index.js: // SPDX-License-Identifier: Apache-2.0
OK   scripts/verify-spdx.js: // SPDX-License-Identifier: Apache-2.0
All source files carry the SPDX Apache-2.0 header.
```

## 7. LICENSE and NOTICE files

The project contains two license files in the root folder:

- `LICENSE` contains the full official text of the Apache License,
  Version 2.0.
- `NOTICE` contains the project attribution (Copyright 2026 Charles
  Anene) and states that the project is licensed under Apache-2.0. It
  also notes that the third-party dependencies keep their own licenses.

The `license` field in `package.json` is also set to `Apache-2.0`, so
the project license is stated in the package metadata, the `LICENSE`
file, the `NOTICE` file and the SPDX header of each source file.

## 8. Conclusion

The audit found that the 75 installed packages use permissive licenses
only. `license-checker` reported 76 entries in total, including this
project: 69 MIT, 4 ISC, 2 Apache-2.0 and 1 BSD-3-Clause. These
licenses allow the packages to be used in a proprietary commercial
product, provided the required copyright and license notices are kept.
Adding an AGPL-3.0 library later would require the source code of the
combined work to be made available, including to users who access it
over a network, so such a library should not be added to a proprietary
product without a separate commercial license. SPDX Apache-2.0 headers
were added to all source files and verified.

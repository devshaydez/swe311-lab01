# SWE311 Lab Exercise 1.1: License Compliance Audit Report

**Topic:** License Compliance Audit and SPDX Integration
**Project:** `swe311-lab01` (Node.js)
**Author:** Charles Anene
**Project license:** Apache-2.0
**Audit date:** 20 December 2026
**Tooling:** Node.js v24.22.1, npm 10.9.4, `license-checker` (via `npx`)

---

## My verdict up front

I installed three packages. npm brought in 75. That gap is the whole
point of this lab for me: the licenses I chose directly were only a small
part of what would actually ship in the product.

The good news is that nothing in the tree blocks a proprietary product.
All 75 installed packages use permissive licenses, and there is no GPL,
LGPL, AGPL, MPL or EPL code hiding underneath Express, Lodash or MySQL2.
The work that remains is the unglamorous part: keep the copyright and
license notices, keep the `LICENSE` and `NOTICE` files, and re-run this
audit whenever the dependencies change. Permissive does not mean
"no obligations". It means the obligations are manageable.

## 1. Objective

Build a small Node.js project using Express, Lodash and MySQL2; audit the
licenses of every installed package, including transitive dependencies;
assess whether those licenses are suitable for a proprietary commercial
product; examine the effect of adding an AGPL-3.0 library later; and apply
SPDX license identification to the project's own source files, which are
released under the Apache License 2.0.

### How I approached this

I treated this like a release check, not a paperwork exercise. First I
built the smallest server that genuinely uses the stack: Express for the
HTTP routes, Lodash in the info route, and a MySQL2 pool that is created
lazily so the server can start before any database exists. Then I audited
what npm actually installed, rather than reading the three license fields
I expected to see and stopping there.

That order mattered. If I had only checked `express`, `lodash` and
`mysql2`, I would have written "everything is MIT" and been wrong about
the product as a whole. The full tree contains ISC, BSD-3-Clause and
Apache-2.0 packages as well. None of them changes the final verdict, but
a compliance report that misses them is not much of a compliance report.

I also kept the evidence instead of only describing it. The summary, the
full JSON output and the verification run are saved under `docs/`, so
anyone marking or reviewing this can compare my conclusions against the
tool output directly.

## 2. Method

The following commands were actually run in the project folder:

```bash
mkdir swe311-lab01 && cd swe311-lab01
npm init -y
npm install express lodash mysql2
npx license-checker --summary
npx license-checker --json > docs/license-checker.json
```

`npm install` added **75 packages**. `license-checker` reports **76
entries** because it also counts the project itself (`swe311-lab01@1.0.0`)
alongside the 75 installed dependency packages. Full machine-readable
evidence is saved in `docs/license-checker.json`; the summary is saved in
`docs/license-checker-summary.txt`; verification output is recorded in
`docs/verification.txt`.

## 3. Direct dependencies

| Package | Installed version | License | Purpose |
| --- | --- | --- | --- |
| express | 5.3.0 | MIT | HTTP server framework |
| lodash | 4.18.1 | MIT | Utility library |
| mysql2 | 3.27.0 | MIT | MySQL database driver |

All three direct dependencies are MIT licensed.

## 4. Audit results

Output of `npx license-checker --summary`:

```text
├─ MIT: 69
├─ ISC: 4
├─ Apache-2.0: 2
└─ BSD-3-Clause: 1
```

| License | Packages | Share of 76 entries | Which packages |
| --- | ---: | ---: | --- |
| MIT | 69 | 90.8% | Includes all 3 direct dependencies (express, lodash, mysql2) and most transitive dependencies |
| ISC | 4 | 5.3% | `inherits@2.0.4`, `once@1.4.0`, `setprototypeof@1.2.0`, `wrappy@1.0.2` |
| Apache-2.0 | 2 | 2.6% | `long@5.3.2` (transitive, via mysql2) and this project, `swe311-lab01@1.0.0` |
| BSD-3-Clause | 1 | 1.3% | `qs@6.17.2` (transitive, via express) |
| **Total** | **76** | **100%** | 75 installed packages + the project itself |

No copyleft licenses (GPL, LGPL, AGPL, MPL, EPL) were found anywhere in
the dependency tree. Every license found is permissive.

### What surprised me

Four things stood out when I read the results properly:

1. **Three packages became 75.** I asked npm for Express, Lodash and
   MySQL2. It installed 72 more packages underneath them. When a company
   says "we use Express", it is really shipping that whole tree, and it
   is responsible for every license in it.
2. **The count was 76, not 75.** My first reaction was that I had
   miscounted. I had not: `license-checker` includes this project,
   `swe311-lab01@1.0.0`, in its own report. That also explains one of
   the two Apache-2.0 entries. The other is `long@5.3.2`, pulled in
   through MySQL2.
3. **The odd ones out were easy to miss.** All three direct dependencies
   are MIT, yet `qs@6.17.2` under Express is BSD-3-Clause, and four
   small packages (`inherits`, `once`, `setprototypeof` and `wrappy`)
   are ISC. If I had audited only the top level, none of that would
   have appeared in this report.
4. **No copyleft at all.** Given the size of the tree, I expected at
   least one package to need a harder conversation. There was none.
   That is a result for this exact dependency set on this date, though,
   not a promise about the next `npm install`.

## 5. Suitability for a proprietary commercial product

**Conclusion: yes, this dependency set is suitable for a proprietary
commercial product**, subject to the notice obligations below. MIT, ISC,
BSD-3-Clause and Apache-2.0 are all permissive licenses: they allow use,
copying, modification, distribution and sale, including inside a
closed-source commercial product, without requiring the company's own
source code to be disclosed.

The obligations that remain are mostly about attribution and notices:

| License | What it allows | What the company must do |
| --- | --- | --- |
| MIT | Use, modify, distribute, sublicense and sell, including proprietarily | Include the copyright notice and the MIT permission notice in copies or substantial portions of the software |
| ISC | Functionally equivalent to MIT | Include the copyright and permission notice |
| BSD-3-Clause | Redistribution in source or binary form, proprietarily | Retain the copyright notice, conditions and disclaimer; do not use the names of the copyright holder or contributors to endorse or promote the product without permission (the third clause) |
| Apache-2.0 | Use, modify, distribute and sell, with an express patent grant from contributors | Include a copy of the Apache-2.0 license; retain copyright, patent, trademark and attribution notices; reproduce any `NOTICE` file contents; mark modified files; the patent grant terminates if the licensee brings patent litigation over the work |

Practical compliance steps for the company:

1. Ship a third-party notices file (or an in-app "open source licenses"
   screen) reproducing the copyright and license notices of the bundled
   packages, as the MIT/ISC/BSD notices require.
2. Keep this project's `LICENSE` (Apache-2.0) and `NOTICE` files with any
   distribution of the project code.
3. Re-run the audit in CI on every dependency change, because a single
   future transitive dependency could introduce a copyleft license even
   when the direct dependencies are permissive.
4. Note that none of these licenses provides a warranty; the software is
   supplied "as is", so the company carries its own support and liability
   risk.

### My traffic-light call on this stack

This is the rule I would apply when reviewing a dependency for a
closed-source product. It is a screening rule, not a substitute for
reading the actual license.

| Light | Licenses | My call |
| --- | --- | --- |
| Green | MIT, ISC, BSD-2-Clause, BSD-3-Clause, Apache-2.0 | Accept, then do the notice work properly |
| Amber | LGPL, MPL, EPL, dual-licensed or custom licenses, anything with no clear license | Stop and review how it is linked and distributed before it goes in |
| Red | GPL, AGPL | Do not add to a proprietary product without a deliberate management and legal decision |

On that scale, this project is green across the board: 69 MIT, 4 ISC,
1 BSD-3-Clause and 1 Apache-2.0 package among the installed
dependencies, plus this project itself under Apache-2.0.

### What this means for a real small company here

Take a small Nigerian software company selling a school management
system to private schools: admissions, results, fees and parent
notifications, charged as an annual licence with support. It could be
installed on a school server or hosted by the company and opened in a
browser by school staff and parents.

Built on this exact stack, that company can keep its own source code
closed and charge for the product. Express, Lodash and MySQL2 do not
force it to publish its code, and neither do the 72 packages underneath
them. What it cannot do is strip out other people's copyright notices
and present the whole bundle as if every line were written in-house. A
third-party notices page in the product, or a notices file shipped with
the installer, covers that duty.

The decision changes if a developer later adds an AGPL-3.0 reporting
library because it saves a week of work. If that library becomes part
of the hosted system that school staff and parents use over the network,
the company may have to offer those users the complete corresponding
source code of the combined work. For a business whose product is the
asset it sells, that is not a small technical detail. It is the kind of
choice that should be made by the owners, with legal advice, before the
package is installed. Not discovered by a customer afterwards.

### What I would do before shipping

- [ ] Commit `package-lock.json` and install with `npm ci` in release
      builds, so the audited tree is the tree that ships.
- [ ] Keep `LICENSE` and `NOTICE` with the product and add a
      third-party notices file or screen for the bundled packages.
- [ ] Run `npx license-checker --summary` in CI and fail the build if a
      new license appears that is not on the approved list.
- [ ] Review every new direct dependency before merging it, including
      what it pulls in underneath.
- [ ] Reject AGPL dependencies at review for a proprietary product
      unless management and legal have signed off in writing.
- [ ] Re-run the full audit before each release, not once at the start
      of the project and never again.

## 6. What if an AGPL-3.0 library is added later?

Adding a library under the GNU Affero General Public License v3
(AGPL-3.0) would change the position fundamentally:

- **Strong copyleft.** AGPL-3.0 is a copyleft license. If the AGPL
  library is combined with the company's code into one work (for example,
  linked or imported into the same application), the combined work must be
  licensed under AGPL-3.0 as a whole when distributed. The company could
  no longer keep that combined work proprietary.
- **The network clause (section 13).** Unlike GPLv3, AGPL-3.0 also
  triggers when users interact with the software **over a network**. If
  the company runs a modified version on a server that customers use
  remotely (for example, a SaaS product), it must offer those remote users
  the complete corresponding source code of the combined work, even
  though no copy was ever distributed to them. This closes the
  "hosted service" route that GPLv3 alone leaves open.
- **Source disclosure.** The offer must cover the whole combined work,
  including the company's own code that forms part of it, under AGPL-3.0
  terms, so competitors and customers could reuse it freely.
- **Patent grant.** AGPL-3.0, like GPLv3 and Apache-2.0, includes an
  express patent grant and terminates the license if the licensee sues
  over patents in the work.

Options if an AGPL-3.0 component is ever proposed:

1. **Avoid it:** choose a permissively licensed alternative (the usual
   choice for a proprietary product).
2. **Buy a commercial/dual license** from the copyright holder, if one is
   offered, so the component can be used proprietarily.
3. **Isolate it** so it is not part of the same work, for example, run it
   as a genuinely separate program communicating at arm's length. This is
   fact-sensitive and needs legal review; merely wrapping an import does
   not avoid copyleft.
4. **Comply:** release the combined work under AGPL-3.0 and provide the
   source offer to all users, including remote network users.
5. **Replace it later is not a cure** for versions already distributed or
   served under AGPL obligations; the decision must be made before use.

## 7. License compatibility matrix

"Combine" below means including code under the row license in a work
distributed under the column license. Compatibility is often one-way.

| From ↓ / Into → | MIT | Apache-2.0 | GPLv3 | AGPLv3 | Proprietary |
| --- | --- | --- | --- | --- | --- |
| **MIT** | Yes | Yes | Yes | Yes | Yes |
| **Apache-2.0** | No* | Yes | Yes (one-way) | Yes (one-way) | Yes |
| **GPLv3** | No | No | Yes | Yes | No |
| **AGPLv3** | No | No | No | Yes | No |

\* Apache-2.0 code cannot simply be relicensed as MIT: its notice,
patent and `NOTICE`-file conditions must still be honoured. It can be
*used* alongside MIT code in one product, with each part keeping its own
license.

Key points behind the matrix:

- **Permissive into anything:** MIT code can be combined into Apache-2.0,
  GPLv3, AGPLv3 or proprietary works, provided its notice is retained.
- **Apache-2.0 into GPLv3/AGPLv3 is one-way:** the Free Software
  Foundation considers Apache-2.0 compatible with GPLv3, so Apache-2.0
  code may be included in a GPLv3 (or AGPLv3) work, which is then
  distributed under GPLv3/AGPLv3 terms. The reverse is not allowed:
  GPLv3 code cannot be relicensed under Apache-2.0.
- **Copyleft stays copyleft:** GPLv3 code can move into AGPLv3 (GPLv3
  section 13 expressly permits combining with AGPLv3 code), but AGPLv3
  code cannot move down into GPLv3, Apache-2.0, MIT or a proprietary
  license, because that would strip the network-copyleft protection.
- **Proprietary distribution** is possible with MIT, ISC, BSD-3-Clause and
  Apache-2.0 components, and impossible for a combined work containing
  GPLv3 or AGPLv3 components (unless a separate commercial license is
  obtained).

### Comparison of the four licenses

| Feature | MIT | Apache-2.0 | GPLv3 | AGPLv3 |
| --- | --- | --- | --- | --- |
| Type | Permissive | Permissive | Copyleft | Copyleft (network) |
| Commercial/proprietary use | Yes | Yes | Only if combined work is GPLv3 | Only if combined work is AGPLv3 |
| Source disclosure required | No | No | Yes, on distribution | Yes, on distribution **and** remote network use |
| Keep copyright/license notices | Yes | Yes, plus `NOTICE` contents | Yes | Yes |
| Mark modified files | No | Yes | Yes | Yes |
| Express patent grant | No | Yes | Yes | Yes |
| Patent litigation termination | No | Yes | Yes | Yes |
| Trademark use granted | No | No | No | No |
| Network (SaaS) clause | No | No | No | Yes (section 13) |
| Warranty | None ("as is") | None ("as is") | None ("as is") | None ("as is") |

## 8. SPDX integration

SPDX (Software Package Data Exchange) provides standard short identifiers
for licenses. This project declares its license in three consistent places:

1. `package.json`: `"license": "Apache-2.0"`.
2. The full license text in `LICENSE` and attribution in `NOTICE`.
3. An SPDX header as the first line of every source file:

```js
// SPDX-License-Identifier: Apache-2.0
```

Files carrying the header:

| File | Header verified |
| --- | --- |
| `src/index.js` | Yes, line 1 |
| `src/config.js` | Yes, line 1 |
| `scripts/verify-spdx.js` | Yes, line 1 |

Verification is automated by `scripts/verify-spdx.js`
(`npm run verify-spdx`), which fails with a non-zero exit code if any
source file is missing the exact header. Machine-readable identifiers like
this let tools such as `license-checker` audit a project reliably instead
of guessing from license file text.

## 9. Verification evidence

All checks below were run against the finished project; the recorded
output is in `docs/verification.txt`.

| Check | Command | Result |
| --- | --- | --- |
| Dependencies installed | `npm install express lodash mysql2` | 75 packages added |
| Direct dependency versions | `npm ls --depth=0` | express@5.3.0, lodash@4.18.1, mysql2@3.27.0 |
| License audit | `npx license-checker --summary` | MIT 69, ISC 4, Apache-2.0 2, BSD-3-Clause 1 |
| Full license evidence | `npx license-checker --json` | Saved to `docs/license-checker.json` (76 entries) |
| Syntax | `node --check` on all 3 source files | OK |
| SPDX headers | `npm run verify-spdx` | All 3 source files OK |
| Server starts | `node src/index.js` | Listening; no database required |
| Health route | `GET /health` | `{"status":"ok","project":"swe311-lab01"}` |
| Info route | `GET /` | Project, topic, license and features returned |
| Database route | `GET /db/health` | HTTP 503 "not configured" (honest state; no DB credentials set) |

## 10. If this were my company's repo

The policy I would set is short enough that developers would actually
follow it:

- **Allowlist:** MIT, ISC, BSD-2-Clause, BSD-3-Clause and Apache-2.0
  can be used without asking, provided their notices are kept.
- **Ask first:** LGPL, MPL, EPL, dual-licensed packages, custom
  licenses and anything with no license file. "No license stated" does
  not mean free to use. It means the default copyright position applies
  until the owner says otherwise.
- **Banned by default:** GPL and AGPL components in a proprietary
  product. An exception needs written sign-off from management and
  legal advice, recorded in the repo, before the dependency is added.
- **Every pull request** that changes `package.json` or
  `package-lock.json` shows the new license summary, so a risky package
  cannot slip in as a transitive dependency nobody looked at.
- **Every release** ships with the third-party notices and a dated
  copy of the audit output, the same way this lab keeps its evidence
  in `docs/`.

My reasoning is simple. Developers should not need a law degree to pick
a utility library, so the safe choices should be pre-approved. But the
one decision that can change what the company owns, adding strong
copyleft code, should never be made casually in a pull request.

## 11. Honest limitations of this audit

I trust this result for what it is, and I would not stretch it further
than that:

- `license-checker` reads package metadata and license files. If a
  package declares the wrong license in its `package.json`, the tool
  will faithfully repeat the wrong answer. I spot-checked the direct
  dependencies and the non-MIT packages, but I did not read all 75
  license files line by line.
- The tool audits installed npm packages. It says nothing about code
  copied into the project by hand, fonts, images, or services the
  product calls over an API. Those need their own checks.
- This is a snapshot of the versions installed on 20 December 2026.
  Transitive dependencies change between releases, and a package can
  change its license in a new version. The audit has to be re-run, not
  framed and hung on the wall.
- Dual-licensed packages and unusual linking arrangements need a human
  to read the terms. None appeared in this tree, which is part of why
  the verdict here is clean.
- I am a software engineering student, not a lawyer. This report is a
  compliance audit for a lab exercise and a sensible engineering
  screening process. A company betting a product on these questions
  should still get proper legal advice.

## 12. Conclusion and recommendation

The audit found 76 license entries (75 installed packages plus this
project): 69 MIT, 4 ISC, 2 Apache-2.0 and 1 BSD-3-Clause. All are
permissive, so the project, and a proprietary commercial product built on
the same dependency set, can be distributed closed-source, provided the
copyright/license notices are retained, the Apache-2.0 `LICENSE`/`NOTICE`
requirements are honoured, and the audit is re-run whenever dependencies
change. An AGPL-3.0 library must not be added to a proprietary product
without a deliberate decision, because its copyleft and network clauses
would require the combined work's source to be offered to all users,
including remote network users. SPDX headers on every source file, the
`package.json` license field, and the `LICENSE`/`NOTICE` files together
make the project's licensing clear to both humans and automated tools.

My own takeaway is that license compliance is mostly a habit, not a
crisis. Checking took minutes once the tooling was in place. The
expensive version of this story is the company that never checks, builds
for two years on a copyleft component, and finds out during a customer
audit or a funding round. I would rather run one command in CI.

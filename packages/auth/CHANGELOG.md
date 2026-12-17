# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [3.1.7](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.6...%40sp-api-sdk%2Fauth%403.1.7) (2026-12-17)

**Note:** Version bump only for package @sp-api-sdk/auth

## [3.1.6](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.5...%40sp-api-sdk%2Fauth%403.1.6) (2026-10-08)

**Note:** Version bump only for package @sp-api-sdk/auth

## [3.1.5](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.4...%40sp-api-sdk%2Fauth%403.1.5) (2026-09-29)

**Note:** Version bump only for package @sp-api-sdk/auth

## [3.1.4](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.3...%40sp-api-sdk%2Fauth%403.1.4) (2026-08-20)

**Note:** Version bump only for package @sp-api-sdk/auth

## [3.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.2...%40sp-api-sdk%2Fauth%403.1.3) (2026-08-06)

**Note:** Version bump only for package @sp-api-sdk/auth

## [3.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.1...%40sp-api-sdk%2Fauth%403.1.2) (2026-07-30)

**Note:** Version bump only for package @sp-api-sdk/auth

## [3.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.1.0...%40sp-api-sdk%2Fauth%403.1.1) (2026-07-21)

### Bug Fixes

* correct package metadata and keywords ([#1836](https://github.com/bizon/selling-partner-api-sdk/issues/1836)) ([e19a20c](https://github.com/bizon/selling-partner-api-sdk/commit/e19a20c7f81030e733e39c2c3f4a9b86219304ab))

## [3.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fauth%403.0.0...%40sp-api-sdk%2Fauth%403.1.0) (2026-07-21)

### Features

* bump lint dependencies, fix issues, require node 20 ([76a34f6](https://github.com/bizon/selling-partner-api-sdk/commit/76a34f6a2fd11ec6e433ac69c92562c1415bae63))

# [3.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.25...@sp-api-sdk/auth@3.0.0) (2026-05-27)

* chore!: migrate to tsup with modern exports (#1788) ([20f7731](https://github.com/bizon/selling-partner-api-sdk/commit/20f77312a1dda1d6a48efc5d48e6ba56e034bd6e)), closes [#1788](https://github.com/bizon/selling-partner-api-sdk/issues/1788)

### BREAKING CHANGES

* dist layout changed from dist/{cjs,es,types}/ to a
flat dist/. Consumers using only the documented barrel import
(import {X} from '@sp-api-sdk/<package>') are unaffected. Any
undocumented deep imports into dist/cjs/... etc. now fail with
ERR_PACKAGE_PATH_NOT_EXPORTED.

## [2.2.25](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.24...@sp-api-sdk/auth@2.2.25) (2026-04-30)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.24](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.23...@sp-api-sdk/auth@2.2.24) (2026-03-11)

### Bug Fixes

* **auth:** deduplicate concurrent token requests ([#1713](https://github.com/bizon/selling-partner-api-sdk/issues/1713)) ([1d301fc](https://github.com/bizon/selling-partner-api-sdk/commit/1d301fc881627f1d92d55189a11f00ab30290c65))

## [2.2.23](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.22...@sp-api-sdk/auth@2.2.23) (2026-03-02)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.22](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.21...@sp-api-sdk/auth@2.2.22) (2026-02-13)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.21](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.20...@sp-api-sdk/auth@2.2.21) (2026-02-02)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.20](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.19...@sp-api-sdk/auth@2.2.20) (2026-01-23)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.19](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.18...@sp-api-sdk/auth@2.2.19) (2026-01-14)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.18](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.17...@sp-api-sdk/auth@2.2.18) (2026-01-09)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.17](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.16...@sp-api-sdk/auth@2.2.17) (2026-01-08)

### Bug Fixes

* upgrade eslint and xo to use flat config ([f307c0c](https://github.com/bizon/selling-partner-api-sdk/commit/f307c0c2e572352df654f2a1910b34f88b68c0f8))

## [2.2.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.15...@sp-api-sdk/auth@2.2.16) (2026-01-05)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.15](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.14...@sp-api-sdk/auth@2.2.15) (2025-12-05)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.13...@sp-api-sdk/auth@2.2.14) (2025-10-23)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.12...@sp-api-sdk/auth@2.2.13) (2025-10-03)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.11...@sp-api-sdk/auth@2.2.12) (2025-08-28)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.10...@sp-api-sdk/auth@2.2.11) (2025-08-26)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.9...@sp-api-sdk/auth@2.2.10) (2025-06-26)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.8...@sp-api-sdk/auth@2.2.9) (2025-05-01)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.7...@sp-api-sdk/auth@2.2.8) (2025-04-14)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.6...@sp-api-sdk/auth@2.2.7) (2025-03-15)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.5...@sp-api-sdk/auth@2.2.6) (2025-03-03)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.4...@sp-api-sdk/auth@2.2.5) (2025-01-30)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.3...@sp-api-sdk/auth@2.2.4) (2025-01-20)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.2...@sp-api-sdk/auth@2.2.3) (2025-01-08)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.1...@sp-api-sdk/auth@2.2.2) (2024-12-23)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.2.0...@sp-api-sdk/auth@2.2.1) (2024-12-13)

**Note:** Version bump only for package @sp-api-sdk/auth

# [2.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.1.4...@sp-api-sdk/auth@2.2.0) (2024-11-28)

### Features

* **auth:** expose accessTokenExpiration to subclasses ([#1377](https://github.com/bizon/selling-partner-api-sdk/issues/1377)) ([3e942f7](https://github.com/bizon/selling-partner-api-sdk/commit/3e942f71623777c0358f3ee90cc83b5e9d45a4ae)), closes [#1373](https://github.com/bizon/selling-partner-api-sdk/issues/1373)

## [2.1.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.1.3...@sp-api-sdk/auth@2.1.4) (2024-11-23)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.1.2...@sp-api-sdk/auth@2.1.3) (2024-11-12)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.1.1...@sp-api-sdk/auth@2.1.2) (2024-10-09)

### Bug Fixes

* **auth:** add missing CLIENT_CREDENTIAL_ROTATION grantless scope ([#1333](https://github.com/bizon/selling-partner-api-sdk/issues/1333)) ([cfa41b8](https://github.com/bizon/selling-partner-api-sdk/commit/cfa41b854e1d5c13e1ecdc46d5b54f443561efd2))

## [2.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.1.0...@sp-api-sdk/auth@2.1.1) (2024-10-07)

### Bug Fixes

* remove exports from package.json ([6a34763](https://github.com/bizon/selling-partner-api-sdk/commit/6a347634f8089f511a393ad481a93796431e8947))

# [2.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.13...@sp-api-sdk/auth@2.1.0) (2024-10-07)

### Features

* modernize exports ([#1327](https://github.com/bizon/selling-partner-api-sdk/issues/1327)) ([dbd7e77](https://github.com/bizon/selling-partner-api-sdk/commit/dbd7e77ebe5d64131a46671df332fdf66f8b0e0c))

## [2.0.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.12...@sp-api-sdk/auth@2.0.13) (2024-09-20)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.11...@sp-api-sdk/auth@2.0.12) (2024-08-28)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.10...@sp-api-sdk/auth@2.0.11) (2024-08-19)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.9...@sp-api-sdk/auth@2.0.10) (2024-07-03)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.8...@sp-api-sdk/auth@2.0.9) (2024-06-17)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.7...@sp-api-sdk/auth@2.0.8) (2024-05-20)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.6...@sp-api-sdk/auth@2.0.7) (2024-04-08)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.5...@sp-api-sdk/auth@2.0.6) (2024-03-27)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.4...@sp-api-sdk/auth@2.0.5) (2024-02-12)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.3...@sp-api-sdk/auth@2.0.4) (2023-12-23)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.2...@sp-api-sdk/auth@2.0.3) (2023-11-21)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.1...@sp-api-sdk/auth@2.0.2) (2023-11-09)

**Note:** Version bump only for package @sp-api-sdk/auth

## [2.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@2.0.0...@sp-api-sdk/auth@2.0.1) (2023-11-04)

**Note:** Version bump only for package @sp-api-sdk/auth

# [2.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.6...@sp-api-sdk/auth@2.0.0) (2023-10-14)

### Features

* **auth:** stop signing requests using AWS4 ([#997](https://github.com/bizon/selling-partner-api-sdk/issues/997)) ([cda0f19](https://github.com/bizon/selling-partner-api-sdk/commit/cda0f190959b6e5b124446696f3efdcc7cfbadfe))

### BREAKING CHANGES

* **auth:** this stops requiring IAM request signing.

## [1.11.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.5...@sp-api-sdk/auth@1.11.6) (2023-09-27)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.11.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.4...@sp-api-sdk/auth@1.11.5) (2023-08-24)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.11.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.3...@sp-api-sdk/auth@1.11.4) (2023-07-21)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.11.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.2...@sp-api-sdk/auth@1.11.3) (2023-06-22)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.11.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.1...@sp-api-sdk/auth@1.11.2) (2023-05-19)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.11.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.11.0...@sp-api-sdk/auth@1.11.1) (2023-05-19)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.11.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.12...@sp-api-sdk/auth@1.11.0) (2023-05-06)

### Features

* **deps:** bump axios from 0.27.2 to 1.4.0 ([#792](https://github.com/bizon/selling-partner-api-sdk/issues/792)) ([4611c91](https://github.com/bizon/selling-partner-api-sdk/commit/4611c91bc0ad05f77bee17feeb99fa231c60e7ed))

## [1.10.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.11...@sp-api-sdk/auth@1.10.12) (2023-04-24)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.10...@sp-api-sdk/auth@1.10.11) (2023-04-03)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.9...@sp-api-sdk/auth@1.10.10) (2023-02-22)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.8...@sp-api-sdk/auth@1.10.9) (2023-02-11)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.7...@sp-api-sdk/auth@1.10.8) (2023-01-26)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.6...@sp-api-sdk/auth@1.10.7) (2023-01-09)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.5...@sp-api-sdk/auth@1.10.6) (2022-12-31)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.4...@sp-api-sdk/auth@1.10.5) (2022-12-07)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.3...@sp-api-sdk/auth@1.10.4) (2022-11-01)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.2...@sp-api-sdk/auth@1.10.3) (2022-10-13)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.10.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.1...@sp-api-sdk/auth@1.10.2) (2022-09-25)

### Bug Fixes

* add fallback for read-pkg-up ([#546](https://github.com/bizon/selling-partner-api-sdk/issues/546)) ([f4c543a](https://github.com/bizon/selling-partner-api-sdk/commit/f4c543ab86350ea92f1915e202fb580a6d67f537)), closes [#545](https://github.com/bizon/selling-partner-api-sdk/issues/545)

## [1.10.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.10.0...@sp-api-sdk/auth@1.10.1) (2022-09-21)

### Bug Fixes

* **auth:** use baseUrl on axios instance ([1070ffb](https://github.com/bizon/selling-partner-api-sdk/commit/1070ffb78861d20334115fdb3b08e9841391affc))

## [1.10.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.24...@sp-api-sdk/auth@1.10.0) (2022-09-06)

### Features

* **auth:** rewrite auth error management ([#524](https://github.com/bizon/selling-partner-api-sdk/issues/524)) ([1569826](https://github.com/bizon/selling-partner-api-sdk/commit/1569826a0f934614f9a229f65e5cfa909cf4c2b2))

## [1.9.24](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.23...@sp-api-sdk/auth@1.9.24) (2022-09-01)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.23](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.22...@sp-api-sdk/auth@1.9.23) (2022-08-25)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.22](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.21...@sp-api-sdk/auth@1.9.22) (2022-08-16)

### Bug Fixes

* **auth:** update AWS STS client usage ([#488](https://github.com/bizon/selling-partner-api-sdk/issues/488)) ([6069646](https://github.com/bizon/selling-partner-api-sdk/commit/6069646fb5b34e82b02fda060fc846db5a3e86d3))

## [1.9.21](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.20...@sp-api-sdk/auth@1.9.21) (2022-08-10)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.20](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.19...@sp-api-sdk/auth@1.9.20) (2022-08-07)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.19](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.18...@sp-api-sdk/auth@1.9.19) (2022-07-25)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.18](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.17...@sp-api-sdk/auth@1.9.18) (2022-06-14)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.17](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.16...@sp-api-sdk/auth@1.9.17) (2022-05-19)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.15...@sp-api-sdk/auth@1.9.16) (2022-05-10)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.15](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.14...@sp-api-sdk/auth@1.9.15) (2022-05-03)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.13...@sp-api-sdk/auth@1.9.14) (2022-05-02)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.12...@sp-api-sdk/auth@1.9.13) (2022-04-28)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.11...@sp-api-sdk/auth@1.9.12) (2022-04-27)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.10...@sp-api-sdk/auth@1.9.11) (2022-04-12)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.9...@sp-api-sdk/auth@1.9.10) (2022-03-28)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.8...@sp-api-sdk/auth@1.9.9) (2022-03-14)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.7...@sp-api-sdk/auth@1.9.8) (2022-02-18)

**Note:** Version bump only for package @sp-api-sdk/auth

### [1.9.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.6...@sp-api-sdk/auth@1.9.7) (2021-12-31)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.5...@sp-api-sdk/auth@1.9.6) (2021-12-01)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.4...@sp-api-sdk/auth@1.9.5) (2021-11-26)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.3...@sp-api-sdk/auth@1.9.4) (2021-11-15)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.2...@sp-api-sdk/auth@1.9.3) (2021-10-21)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.1...@sp-api-sdk/auth@1.9.2) (2021-10-15)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.9.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.9.0...@sp-api-sdk/auth@1.9.1) (2021-09-17)

**Note:** Version bump only for package @sp-api-sdk/auth

# [1.9.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.8.4...@sp-api-sdk/auth@1.9.0) (2021-08-25)

### Features

* merge the 3 differents auth errors in one ([#95](https://github.com/bizon/selling-partner-api-sdk/issues/95)) ([aba01e3](https://github.com/bizon/selling-partner-api-sdk/commit/aba01e35cf453b165e1933622cff7ccadaa2a380))

## [1.8.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.8.3...@sp-api-sdk/auth@1.8.4) (2021-08-13)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.8.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.8.2...@sp-api-sdk/auth@1.8.3) (2021-08-10)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.8.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.8.1...@sp-api-sdk/auth@1.8.2) (2021-08-02)

### Bug Fixes

* **auth:** make sts service private ([08c81e3](https://github.com/bizon/selling-partner-api-sdk/commit/08c81e38744baec1a3f4f194165ffa40b9d92e15))

## [1.8.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.8.0...@sp-api-sdk/auth@1.8.1) (2021-08-02)

### Bug Fixes

* **auth:** pass sessionToken to STS service when available ([#70](https://github.com/bizon/selling-partner-api-sdk/issues/70)) ([5b93bf6](https://github.com/bizon/selling-partner-api-sdk/commit/5b93bf64ff0001ae0ac4c3207f9bb6b54864be5c))

# [1.8.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.7.4...@sp-api-sdk/auth@1.8.0) (2021-08-01)

### Features

* **auth:** support auth using temporary IAM credentials ([#69](https://github.com/bizon/selling-partner-api-sdk/issues/69)) ([58da7f9](https://github.com/bizon/selling-partner-api-sdk/commit/58da7f9b7bfca8e273e7d786523d597e2e8d80d3))

## [1.7.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.7.3...@sp-api-sdk/auth@1.7.4) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.7.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.7.2...@sp-api-sdk/auth@1.7.3) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/auth

## [1.7.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.7.1...@sp-api-sdk/auth@1.7.2) (2021-07-27)

### Bug Fixes

* **auth:** update the default value of session name for AWS role ([#59](https://github.com/bizon/selling-partner-api-sdk/issues/59)) ([3411905](https://github.com/bizon/selling-partner-api-sdk/commit/3411905eda7686b69b58f9d8225c52742ef45af1))

## [1.7.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.7.0...@sp-api-sdk/auth@1.7.1) (2021-07-26)

**Note:** Version bump only for package @sp-api-sdk/auth

# [1.7.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.6.1...@sp-api-sdk/auth@1.7.0) (2021-07-20)

### Features

* **auth:** allow configuring AWS region using env variable ([#48](https://github.com/bizon/selling-partner-api-sdk/issues/48)) ([b518675](https://github.com/bizon/selling-partner-api-sdk/commit/b51867549e2dcf4cfab30322c38f57ed325d3669))

## [1.6.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@1.6.0...@sp-api-sdk/auth@1.6.1) (2021-07-19)

**Note:** Version bump only for package @sp-api-sdk/auth

# [1.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.4.0...@sp-api-sdk/auth@1.6.0) (2021-07-16)

* feat(auth)!: rename/add default values with env (#22) ([a034376](https://github.com/bizon/selling-partner-api-sdk/commit/a034376105613d51b10e880458dcb9333eabaf26)), closes [#22](https://github.com/bizon/selling-partner-api-sdk/issues/22)

### BREAKING CHANGES

* some names of env variables has changed

# [0.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.3.4...@sp-api-sdk/auth@0.4.0) (2021-07-02)

### Features

* **auth:** handle grantless operations ([#21](https://github.com/bizon/selling-partner-api-sdk/issues/21)) ([8922749](https://github.com/bizon/selling-partner-api-sdk/commit/8922749c09af42ae1c553dd352990ae6aef42eb1))

## [0.3.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.3.3...@sp-api-sdk/auth@0.3.4) (2021-06-29)

**Note:** Version bump only for package @sp-api-sdk/auth

## [0.3.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.3.2...@sp-api-sdk/auth@0.3.3) (2021-06-28)

**Note:** Version bump only for package @sp-api-sdk/auth

## [0.3.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.3.1...@sp-api-sdk/auth@0.3.2) (2021-06-22)

**Note:** Version bump only for package @sp-api-sdk/auth

## [0.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.3.0...@sp-api-sdk/auth@0.3.1) (2021-06-03)

### Bug Fixes

* **auth:** set default value for session name ([1f914b3](https://github.com/bizon/selling-partner-api-sdk/commit/1f914b368e80ca4251389a91574909dff410da73))

# [0.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.0.16...@sp-api-sdk/auth@0.3.0) (2021-06-02)

## 0.2.2 (2021-05-28)

### Bug Fixes

* **auth:** remove useless comment ([4dd4607](https://github.com/bizon/selling-partner-api-sdk/commit/4dd46072089b66c9d905f9eb3f24a9107d55b76f))

## 0.2.1 (2021-05-28)

### Bug Fixes

* useless comment ([6b2fd2f](https://github.com/bizon/selling-partner-api-sdk/commit/6b2fd2f195c37e29231f021062909bf77cb62501))

# 0.2.0 (2021-05-28)

### Features

* fake ([07296af](https://github.com/bizon/selling-partner-api-sdk/commit/07296af1c8c79c3953bf5cd1674512ffd8cec0ba))
* fake ([a4af833](https://github.com/bizon/selling-partner-api-sdk/commit/a4af83344d43246feec2f35c7ac238e04d2c961a))

# 0.1.0 (2021-05-28)

### Features

* fake ([288c1be](https://github.com/bizon/selling-partner-api-sdk/commit/288c1be371186939b8b6e3d9abd19a0d8aa15336))

## [0.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/v0.2.1...v0.2.2) (2021-05-28)

### Bug Fixes

* **auth:** remove useless comment ([4dd4607](https://github.com/bizon/selling-partner-api-sdk/commit/4dd46072089b66c9d905f9eb3f24a9107d55b76f))

## [0.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/v0.2.0...v0.2.1) (2021-05-28)

### Bug Fixes

* useless comment ([6b2fd2f](https://github.com/bizon/selling-partner-api-sdk/commit/6b2fd2f195c37e29231f021062909bf77cb62501))

# [0.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/v0.1.0...v0.2.0) (2021-05-28)

### Features

* fake ([07296af](https://github.com/bizon/selling-partner-api-sdk/commit/07296af1c8c79c3953bf5cd1674512ffd8cec0ba))
* fake ([a4af833](https://github.com/bizon/selling-partner-api-sdk/commit/a4af83344d43246feec2f35c7ac238e04d2c961a))

# [0.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.15...v0.1.0) (2021-05-28)

### Features

* fake ([288c1be](https://github.com/bizon/selling-partner-api-sdk/commit/288c1be371186939b8b6e3d9abd19a0d8aa15336))

## [0.0.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/auth@0.0.9-alpha.0...@sp-api-sdk/auth@0.0.16) (2021-05-28)

## 0.0.15 (2021-05-28)

## 0.0.14 (2021-05-28)

## 0.0.13 (2021-05-28)

## 0.0.12 (2021-05-28)

## 0.0.11 (2021-05-27)

## 0.0.10 (2021-05-27)

## 0.0.9 (2021-05-26)

## 0.0.8 (2021-05-26)

## 0.0.8-alpha.0 (2021-05-26)

## 0.0.7-alpha.0 (2021-05-26)

## 0.0.6-alpha.0 (2021-05-26)

## 0.0.5-alpha.0 (2021-05-26)

## 0.0.4-alpha.0 (2021-05-26)

## 0.0.3-alpha.0 (2021-05-26)

## 0.0.2-alpha.0 (2021-05-26)

## 0.0.1-alpha.0 (2021-05-26)

**Note:** Version bump only for package @sp-api-sdk/auth

## [0.0.15](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.14...v0.0.15) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/auth

## [0.0.14](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.13...v0.0.14) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/auth

## [0.0.13](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.12...v0.0.13) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/auth

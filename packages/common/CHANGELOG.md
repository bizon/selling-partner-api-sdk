# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.0.7](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.6...%40sp-api-sdk%2Fcommon%404.0.7) (2026-12-17)

**Note:** Version bump only for package @sp-api-sdk/common

## [4.0.6](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.5...%40sp-api-sdk%2Fcommon%404.0.6) (2026-10-08)

**Note:** Version bump only for package @sp-api-sdk/common

## [4.0.5](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.4...%40sp-api-sdk%2Fcommon%404.0.5) (2026-09-29)

**Note:** Version bump only for package @sp-api-sdk/common

## [4.0.4](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.3...%40sp-api-sdk%2Fcommon%404.0.4) (2026-08-20)

**Note:** Version bump only for package @sp-api-sdk/common

## [4.0.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.2...%40sp-api-sdk%2Fcommon%404.0.3) (2026-08-06)

**Note:** Version bump only for package @sp-api-sdk/common

## [4.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.1...%40sp-api-sdk%2Fcommon%404.0.2) (2026-07-30)

**Note:** Version bump only for package @sp-api-sdk/common

## [4.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%404.0.0...%40sp-api-sdk%2Fcommon%404.0.1) (2026-07-21)

### Bug Fixes

* correct package metadata and keywords ([#1836](https://github.com/bizon/selling-partner-api-sdk/issues/1836)) ([e19a20c](https://github.com/bizon/selling-partner-api-sdk/commit/e19a20c7f81030e733e39c2c3f4a9b86219304ab))

## [4.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fcommon%403.0.0...%40sp-api-sdk%2Fcommon%404.0.0) (2026-07-21)

### ⚠ BREAKING CHANGES

* **common:** `sellingPartnerRegions[region].awsRegion` is
  removed. Consumers reading it must inline the value instead
  (na: us-east-1, eu: eu-west-1, fe: us-west-2).

### Features

* bump lint dependencies, fix issues, require node 20 ([76a34f6](https://github.com/bizon/selling-partner-api-sdk/commit/76a34f6a2fd11ec6e433ac69c92562c1415bae63))
* **common:** drop vestigial awsRegion from regions ([#1832](https://github.com/bizon/selling-partner-api-sdk/issues/1832)) ([394c39d](https://github.com/bizon/selling-partner-api-sdk/commit/394c39d8d22de05d31568760d33f42929bff50fc)), references [#997](https://github.com/bizon/selling-partner-api-sdk/issues/997)

# [3.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.31...@sp-api-sdk/common@3.0.0) (2026-05-27)

* chore!: migrate to tsup with modern exports (#1788) ([20f7731](https://github.com/bizon/selling-partner-api-sdk/commit/20f77312a1dda1d6a48efc5d48e6ba56e034bd6e)), closes [#1788](https://github.com/bizon/selling-partner-api-sdk/issues/1788)

### BREAKING CHANGES

* dist layout changed from dist/{cjs,es,types}/ to a
flat dist/. Consumers using only the documented barrel import
(import {X} from '@sp-api-sdk/<package>') are unaffected. Any
undocumented deep imports into dist/cjs/... etc. now fail with
ERR_PACKAGE_PATH_NOT_EXPORTED.

## [2.1.31](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.30...@sp-api-sdk/common@2.1.31) (2026-04-30)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.30](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.29...@sp-api-sdk/common@2.1.30) (2026-03-11)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.29](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.28...@sp-api-sdk/common@2.1.29) (2026-03-02)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.28](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.27...@sp-api-sdk/common@2.1.28) (2026-02-13)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.27](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.26...@sp-api-sdk/common@2.1.27) (2026-02-02)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.26](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.25...@sp-api-sdk/common@2.1.26) (2026-01-23)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.25](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.24...@sp-api-sdk/common@2.1.25) (2026-01-14)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.24](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.23...@sp-api-sdk/common@2.1.24) (2026-01-09)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.23](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.22...@sp-api-sdk/common@2.1.23) (2026-01-08)

### Bug Fixes

* upgrade eslint and xo to use flat config ([f307c0c](https://github.com/bizon/selling-partner-api-sdk/commit/f307c0c2e572352df654f2a1910b34f88b68c0f8))

## [2.1.22](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.21...@sp-api-sdk/common@2.1.22) (2026-01-05)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.21](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.20...@sp-api-sdk/common@2.1.21) (2025-12-05)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.20](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.19...@sp-api-sdk/common@2.1.20) (2025-10-23)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.19](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.18...@sp-api-sdk/common@2.1.19) (2025-10-03)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.18](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.17...@sp-api-sdk/common@2.1.18) (2025-08-31)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.17](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.16...@sp-api-sdk/common@2.1.17) (2025-08-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.15...@sp-api-sdk/common@2.1.16) (2025-08-26)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.15](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.14...@sp-api-sdk/common@2.1.15) (2025-06-26)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.13...@sp-api-sdk/common@2.1.14) (2025-05-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.12...@sp-api-sdk/common@2.1.13) (2025-04-14)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.11...@sp-api-sdk/common@2.1.12) (2025-03-15)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.10...@sp-api-sdk/common@2.1.11) (2025-03-03)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.9...@sp-api-sdk/common@2.1.10) (2025-01-30)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.8...@sp-api-sdk/common@2.1.9) (2025-01-20)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.7...@sp-api-sdk/common@2.1.8) (2025-01-08)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.6...@sp-api-sdk/common@2.1.7) (2024-12-23)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.5...@sp-api-sdk/common@2.1.6) (2024-12-13)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.4...@sp-api-sdk/common@2.1.5) (2024-11-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.3...@sp-api-sdk/common@2.1.4) (2024-11-23)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.2...@sp-api-sdk/common@2.1.3) (2024-11-12)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.1...@sp-api-sdk/common@2.1.2) (2024-10-09)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.1.0...@sp-api-sdk/common@2.1.1) (2024-10-07)

### Bug Fixes

* remove exports from package.json ([6a34763](https://github.com/bizon/selling-partner-api-sdk/commit/6a347634f8089f511a393ad481a93796431e8947))

# [2.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.14...@sp-api-sdk/common@2.1.0) (2024-10-07)

### Features

* modernize exports ([#1327](https://github.com/bizon/selling-partner-api-sdk/issues/1327)) ([dbd7e77](https://github.com/bizon/selling-partner-api-sdk/commit/dbd7e77ebe5d64131a46671df332fdf66f8b0e0c))

## [2.0.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.13...@sp-api-sdk/common@2.0.14) (2024-09-20)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.12...@sp-api-sdk/common@2.0.13) (2024-08-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.11...@sp-api-sdk/common@2.0.12) (2024-08-19)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.10...@sp-api-sdk/common@2.0.11) (2024-07-03)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.9...@sp-api-sdk/common@2.0.10) (2024-06-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.8...@sp-api-sdk/common@2.0.9) (2024-06-17)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.7...@sp-api-sdk/common@2.0.8) (2024-05-20)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.6...@sp-api-sdk/common@2.0.7) (2024-04-08)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.5...@sp-api-sdk/common@2.0.6) (2024-03-27)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.4...@sp-api-sdk/common@2.0.5) (2024-02-12)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.3...@sp-api-sdk/common@2.0.4) (2023-12-23)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.2...@sp-api-sdk/common@2.0.3) (2023-11-21)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.1...@sp-api-sdk/common@2.0.2) (2023-11-09)

**Note:** Version bump only for package @sp-api-sdk/common

## [2.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@2.0.0...@sp-api-sdk/common@2.0.1) (2023-11-04)

**Note:** Version bump only for package @sp-api-sdk/common

# [2.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.6...@sp-api-sdk/common@2.0.0) (2023-10-14)

### Features

* **auth:** stop signing requests using AWS4 ([#997](https://github.com/bizon/selling-partner-api-sdk/issues/997)) ([cda0f19](https://github.com/bizon/selling-partner-api-sdk/commit/cda0f190959b6e5b124446696f3efdcc7cfbadfe))

### BREAKING CHANGES

* **auth:** this stops requiring IAM request signing.

## [1.11.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.5...@sp-api-sdk/common@1.11.6) (2023-09-27)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.11.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.4...@sp-api-sdk/common@1.11.5) (2023-08-24)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.11.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.3...@sp-api-sdk/common@1.11.4) (2023-07-21)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.11.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.2...@sp-api-sdk/common@1.11.3) (2023-06-22)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.11.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.1...@sp-api-sdk/common@1.11.2) (2023-05-19)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.11.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.11.0...@sp-api-sdk/common@1.11.1) (2023-05-19)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.11.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.10.2...@sp-api-sdk/common@1.11.0) (2023-05-06)

### Features

* **deps:** bump axios from 0.27.2 to 1.4.0 ([#792](https://github.com/bizon/selling-partner-api-sdk/issues/792)) ([4611c91](https://github.com/bizon/selling-partner-api-sdk/commit/4611c91bc0ad05f77bee17feeb99fa231c60e7ed))

## [1.10.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.10.1...@sp-api-sdk/common@1.10.2) (2023-04-24)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.10.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.10.0...@sp-api-sdk/common@1.10.1) (2023-04-03)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.10.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.22...@sp-api-sdk/common@1.10.0) (2023-02-22)

### Features

* allow passing restricted data tokens ([#711](https://github.com/bizon/selling-partner-api-sdk/issues/711)) ([7af7122](https://github.com/bizon/selling-partner-api-sdk/commit/7af7122b7bdabd3912e2d0460d7ca5db46cfc813))

## [1.9.22](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.21...@sp-api-sdk/common@1.9.22) (2023-02-11)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.21](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.20...@sp-api-sdk/common@1.9.21) (2023-01-26)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.20](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.19...@sp-api-sdk/common@1.9.20) (2023-01-09)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.19](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.18...@sp-api-sdk/common@1.9.19) (2022-12-31)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.18](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.17...@sp-api-sdk/common@1.9.18) (2022-12-07)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.17](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.16...@sp-api-sdk/common@1.9.17) (2022-11-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.15...@sp-api-sdk/common@1.9.16) (2022-10-13)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.15](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.14...@sp-api-sdk/common@1.9.15) (2022-09-25)

### Bug Fixes

* add fallback for read-pkg-up ([#546](https://github.com/bizon/selling-partner-api-sdk/issues/546)) ([f4c543a](https://github.com/bizon/selling-partner-api-sdk/commit/f4c543ab86350ea92f1915e202fb580a6d67f537)), closes [#545](https://github.com/bizon/selling-partner-api-sdk/issues/545)

## [1.9.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.13...@sp-api-sdk/common@1.9.14) (2022-09-21)

### Bug Fixes

* **common:** add more info to onRetry handler ([#526](https://github.com/bizon/selling-partner-api-sdk/issues/526)) ([1325b6b](https://github.com/bizon/selling-partner-api-sdk/commit/1325b6bb81fd20e13f69300bf275ed6cbbd94d37))

## [1.9.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.12...@sp-api-sdk/common@1.9.13) (2022-09-06)

### Bug Fixes

* **common:** stop wrapping auth errors ([#525](https://github.com/bizon/selling-partner-api-sdk/issues/525)) ([1063ec8](https://github.com/bizon/selling-partner-api-sdk/commit/1063ec8471970e0bfa802968b478fed78b8dfdba))

## [1.9.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.11...@sp-api-sdk/common@1.9.12) (2022-09-06)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.10...@sp-api-sdk/common@1.9.11) (2022-09-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.9...@sp-api-sdk/common@1.9.10) (2022-08-26)

### Reverts

* **common:** replace + encoded spaces to %20 ([3f8bc66](https://github.com/bizon/selling-partner-api-sdk/commit/3f8bc66d46f39db4de7807be90d4d3cc3f9d6648))

## [1.9.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.8...@sp-api-sdk/common@1.9.9) (2022-08-25)

### Bug Fixes

* **common:** let URL.search’s setter percent-encode spaces ([e549c9d](https://github.com/bizon/selling-partner-api-sdk/commit/e549c9d3dfeb1fd6f0a4b9be0c6c4289eb452cf0))
* **common:** replace + encoded spaces to %20 ([#505](https://github.com/bizon/selling-partner-api-sdk/issues/505)) ([c0ef537](https://github.com/bizon/selling-partner-api-sdk/commit/c0ef5379f67c914887c9d26ecf5ebb4b108dc13e))

## [1.9.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.7...@sp-api-sdk/common@1.9.8) (2022-08-16)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.6...@sp-api-sdk/common@1.9.7) (2022-08-10)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.5...@sp-api-sdk/common@1.9.6) (2022-08-07)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.4...@sp-api-sdk/common@1.9.5) (2022-07-25)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.9.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.3...@sp-api-sdk/common@1.9.4) (2022-06-14)

**Note:** Version bump only for package @sp-api-sdk/common

### [1.9.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.2...@sp-api-sdk/common@1.9.3) (2022-05-19)

### Bug Fixes

* **logger:** update error logger default configuration ([#382](https://github.com/bizon/selling-partner-api-sdk/issues/382)) ([ae96c48](https://github.com/bizon/selling-partner-api-sdk/commit/ae96c480c284d4ea1cf8a0a28f777dbc956b5575))

### [1.9.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.1...@sp-api-sdk/common@1.9.2) (2022-05-10)

### Bug Fixes

* **deps:** bump axios-logger from 2.6.0 to 2.6.1 ([#375](https://github.com/bizon/selling-partner-api-sdk/issues/375)) ([db839e5](https://github.com/bizon/selling-partner-api-sdk/commit/db839e54347378f0398ec09005c7ed1b9598bd89))

### [1.9.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.9.0...@sp-api-sdk/common@1.9.1) (2022-05-03)

### Bug Fixes

* **common:** ensure that error.config is defined in error logger ([#373](https://github.com/bizon/selling-partner-api-sdk/issues/373)) ([d0e831c](https://github.com/bizon/selling-partner-api-sdk/commit/d0e831cb8a062a0c72b6519834e812f259329538))

## [1.9.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.8.0...@sp-api-sdk/common@1.9.0) (2022-05-02)

### Features

* log response errors ([#364](https://github.com/bizon/selling-partner-api-sdk/issues/364)) ([90ced69](https://github.com/bizon/selling-partner-api-sdk/commit/90ced6929607effad2b5c4b07ce4789da47d6446))

### Bug Fixes

* add default logging date format ([#363](https://github.com/bizon/selling-partner-api-sdk/issues/363)) ([e962414](https://github.com/bizon/selling-partner-api-sdk/commit/e96241429b82dded89f160651598009995f598f2))
* allow independent error logging configuration ([#365](https://github.com/bizon/selling-partner-api-sdk/issues/365)) ([c2602cd](https://github.com/bizon/selling-partner-api-sdk/commit/c2602cda750a2634de5e1a188bb8e12cfb4feb15))

## [1.8.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.14...@sp-api-sdk/common@1.8.0) (2022-04-28)

### Features

* add API request and response logging ([#358](https://github.com/bizon/selling-partner-api-sdk/issues/358)) ([a475daf](https://github.com/bizon/selling-partner-api-sdk/commit/a475daf869450ce0e5cb03b8ea31e7b5ebca9132))

### [1.7.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.13...@sp-api-sdk/common@1.7.14) (2022-04-27)

### Bug Fixes

* **deps:** bump axios from 0.26.1 to 0.27.1 ([#350](https://github.com/bizon/selling-partner-api-sdk/issues/350)) ([15390cc](https://github.com/bizon/selling-partner-api-sdk/commit/15390cc1dbbcd4d82c830b429539ee2c5b30784b))

### [1.7.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.12...@sp-api-sdk/common@1.7.13) (2022-04-12)

**Note:** Version bump only for package @sp-api-sdk/common

### [1.7.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.11...@sp-api-sdk/common@1.7.12) (2022-03-28)

**Note:** Version bump only for package @sp-api-sdk/common

### [1.7.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.10...@sp-api-sdk/common@1.7.11) (2022-03-14)

**Note:** Version bump only for package @sp-api-sdk/common

### [1.7.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.9...@sp-api-sdk/common@1.7.10) (2022-02-18)

### Bug Fixes

* **deps:** bump aws4-axios from 2.4.6 to 2.4.9 ([#274](https://github.com/bizon/selling-partner-api-sdk/issues/274)) ([3073e2c](https://github.com/bizon/selling-partner-api-sdk/commit/3073e2cb20c3d280dca1b64876140e8fe85f6abe))

### [1.7.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.8...@sp-api-sdk/common@1.7.9) (2021-12-31)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.7...@sp-api-sdk/common@1.7.8) (2021-12-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.6...@sp-api-sdk/common@1.7.7) (2021-11-26)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.5...@sp-api-sdk/common@1.7.6) (2021-11-24)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.4...@sp-api-sdk/common@1.7.5) (2021-11-15)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.3...@sp-api-sdk/common@1.7.4) (2021-10-21)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.2...@sp-api-sdk/common@1.7.3) (2021-10-15)

### Bug Fixes

* **common:** handle unexpected errors while requesting with axios ([#152](https://github.com/bizon/selling-partner-api-sdk/issues/152)) ([dc50ede](https://github.com/bizon/selling-partner-api-sdk/commit/dc50edebafa7f8799e1a0582f0eb8d5407bbc56d))

## [1.7.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.1...@sp-api-sdk/common@1.7.2) (2021-09-17)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.7.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.7.0...@sp-api-sdk/common@1.7.1) (2021-08-25)

**Note:** Version bump only for package @sp-api-sdk/common

# [1.7.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.11...@sp-api-sdk/common@1.7.0) (2021-08-13)

### Features

* **clients:** throw SellingPartnerApiError that exposes api client info ([#81](https://github.com/bizon/selling-partner-api-sdk/issues/81)) ([7e3cb79](https://github.com/bizon/selling-partner-api-sdk/commit/7e3cb797b47e1c270f2e2fdc8c096d30cb54b99d))

## [1.6.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.10...@sp-api-sdk/common@1.6.11) (2021-08-10)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.9...@sp-api-sdk/common@1.6.10) (2021-08-10)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.8...@sp-api-sdk/common@1.6.9) (2021-08-02)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.7...@sp-api-sdk/common@1.6.8) (2021-08-02)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.6...@sp-api-sdk/common@1.6.7) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.5...@sp-api-sdk/common@1.6.6) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.4...@sp-api-sdk/common@1.6.5) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.3...@sp-api-sdk/common@1.6.4) (2021-07-27)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.2...@sp-api-sdk/common@1.6.3) (2021-07-26)

**Note:** Version bump only for package @sp-api-sdk/common

## [1.6.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.1...@sp-api-sdk/common@1.6.2) (2021-07-20)

### Bug Fixes

* rate limiting ([#47](https://github.com/bizon/selling-partner-api-sdk/issues/47)) ([03a26be](https://github.com/bizon/selling-partner-api-sdk/commit/03a26be41e7812f1d616927421541c67a774bf23))

## [1.6.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@1.6.0...@sp-api-sdk/common@1.6.1) (2021-07-19)

**Note:** Version bump only for package @sp-api-sdk/common

# [1.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.6.3...@sp-api-sdk/common@1.6.0) (2021-07-16)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.6.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.6.2...@sp-api-sdk/common@0.6.3) (2021-07-02)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.6.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.6.1...@sp-api-sdk/common@0.6.2) (2021-06-29)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.6.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.6.0...@sp-api-sdk/common@0.6.1) (2021-06-28)

**Note:** Version bump only for package @sp-api-sdk/common

# [0.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.4.0...@sp-api-sdk/common@0.6.0) (2021-06-22)

### Features

* add rate limiting handle ([#3](https://github.com/bizon/selling-partner-api-sdk/issues/3)) ([24e0d0a](https://github.com/bizon/selling-partner-api-sdk/commit/24e0d0a7e7795b2ed72a7ed7163e52e469630f08))

# [0.5.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.4.0...@sp-api-sdk/common@0.5.0) (2021-06-21)

### Features

* add rate limiting handle ([#3](https://github.com/bizon/selling-partner-api-sdk/issues/3)) ([24e0d0a](https://github.com/bizon/selling-partner-api-sdk/commit/24e0d0a7e7795b2ed72a7ed7163e52e469630f08))

# [0.5.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.4.0...@sp-api-sdk/common@0.5.0) (2021-06-21)

### Features

* add rate limiting handle ([#3](https://github.com/bizon/selling-partner-api-sdk/issues/3)) ([24e0d0a](https://github.com/bizon/selling-partner-api-sdk/commit/24e0d0a7e7795b2ed72a7ed7163e52e469630f08))

# [0.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.3.2...@sp-api-sdk/common@0.4.0) (2021-06-04)

### Features

* **common:** add object for converting region code to aws region ([95694b2](https://github.com/bizon/selling-partner-api-sdk/commit/95694b205b79c71afacaf4c28dfbf9aeea35f586))

## [0.3.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.3.1...@sp-api-sdk/common@0.3.2) (2021-06-03)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.3.0...@sp-api-sdk/common@0.3.1) (2021-06-03)

### Bug Fixes

* use correct aws region when creating clients ([15468dc](https://github.com/bizon/selling-partner-api-sdk/commit/15468dc1fa7bf1a85bd69ebc2f3764ce7fc6a9b8))

# [0.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.2.4...@sp-api-sdk/common@0.3.0) (2021-06-03)

### Features

* **common:** update keys for getting endpoints ([c68da4f](https://github.com/bizon/selling-partner-api-sdk/commit/c68da4f8a1bc4716e123abea7b4cc94347075b8b))

## [0.2.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.2.3...@sp-api-sdk/common@0.2.4) (2021-06-02)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.0.16...@sp-api-sdk/common@0.2.3) (2021-06-02)

### Bug Fixes

* **common:** Add sandbox boolean in ClientConfiguration interface ([2a918a5](https://github.com/bizon/selling-partner-api-sdk/commit/2a918a59f59557313b42a4adee85a21325218db3))

## 0.2.2 (2021-05-28)

## 0.2.1 (2021-05-28)

# 0.2.0 (2021-05-28)

# 0.1.0 (2021-05-28)

## [0.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/v0.2.1...v0.2.2) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/v0.2.0...v0.2.1) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

# [0.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/v0.1.0...v0.2.0) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

# [0.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.15...v0.1.0) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.0.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/common@0.0.9-alpha.0...@sp-api-sdk/common@0.0.16) (2021-05-28)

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

**Note:** Version bump only for package @sp-api-sdk/common

## [0.0.15](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.14...v0.0.15) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.0.14](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.13...v0.0.14) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

## [0.0.13](https://github.com/bizon/selling-partner-api-sdk/compare/v0.0.12...v0.0.13) (2021-05-28)

**Note:** Version bump only for package @sp-api-sdk/common

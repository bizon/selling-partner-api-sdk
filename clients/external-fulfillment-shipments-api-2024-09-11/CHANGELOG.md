# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [2.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.3.0...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.4.0) (2026-12-17)

### Features

* **clients:** update models as of 2026-10-30 ([#1929](https://github.com/bizon/selling-partner-api-sdk/issues/1929)) ([aa574d1](https://github.com/bizon/selling-partner-api-sdk/commit/aa574d1d534ed8c377d91de2bedd9796abf652ea))

## [2.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.2.1...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.3.0) (2026-10-14)

### Features

* **clients:** update models as of 2026-10-14 ([#1916](https://github.com/bizon/selling-partner-api-sdk/issues/1916)) ([d65c06b](https://github.com/bizon/selling-partner-api-sdk/commit/d65c06b175cd6fb9ec03485f7de8842d5140e8bd))

## [2.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.2.0...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.2.1) (2026-10-08)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [2.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.5...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.2.0) (2026-09-29)

### Features

* **clients:** update models as of 2026-09-29 ([#1899](https://github.com/bizon/selling-partner-api-sdk/issues/1899)) ([7c4885e](https://github.com/bizon/selling-partner-api-sdk/commit/7c4885eacf432656fcf1c2a5ce298f90e561a041))

## [2.1.5](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.4...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.5) (2026-08-27)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [2.1.4](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.3...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.4) (2026-08-20)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [2.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.2...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.3) (2026-08-06)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [2.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.1...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.2) (2026-07-30)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [2.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.0...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.1) (2026-07-21)

### Bug Fixes

* correct package metadata and keywords ([#1836](https://github.com/bizon/selling-partner-api-sdk/issues/1836)) ([e19a20c](https://github.com/bizon/selling-partner-api-sdk/commit/e19a20c7f81030e733e39c2c3f4a9b86219304ab))

## [2.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.0.0...%40sp-api-sdk%2Fexternal-fulfillment-shipments-api-2024-09-11%402.1.0) (2026-07-21)

### Features

* bump lint dependencies, fix issues, require node 20 ([76a34f6](https://github.com/bizon/selling-partner-api-sdk/commit/76a34f6a2fd11ec6e433ac69c92562c1415bae63))

# [2.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.3.0...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@2.0.0) (2026-05-27)

* chore!: migrate to tsup with modern exports (#1788) ([20f7731](https://github.com/bizon/selling-partner-api-sdk/commit/20f77312a1dda1d6a48efc5d48e6ba56e034bd6e)), closes [#1788](https://github.com/bizon/selling-partner-api-sdk/issues/1788)

### BREAKING CHANGES

* dist layout changed from dist/{cjs,es,types}/ to a
flat dist/. Consumers using only the documented barrel import
(import {X} from '@sp-api-sdk/<package>') are unaffected. Any
undocumented deep imports into dist/cjs/... etc. now fail with
ERR_PACKAGE_PATH_NOT_EXPORTED.

# [1.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.9...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.3.0) (2026-04-30)

### Features

* **clients:** update models as of 2026-04-30 ([#1760](https://github.com/bizon/selling-partner-api-sdk/issues/1760)) ([67ccc67](https://github.com/bizon/selling-partner-api-sdk/commit/67ccc67279668dc9938ffa29028c11187b59d925))

## [1.2.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.8...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.9) (2026-03-11)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.7...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.8) (2026-03-02)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.6...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.7) (2026-02-13)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.5...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.6) (2026-02-02)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.4...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.5) (2026-01-23)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.3...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.4) (2026-01-14)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.2...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.3) (2026-01-09)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

## [1.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.1...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.2) (2026-01-08)

### Bug Fixes

* upgrade eslint and xo to use flat config ([f307c0c](https://github.com/bizon/selling-partner-api-sdk/commit/f307c0c2e572352df654f2a1910b34f88b68c0f8))

## [1.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.0...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.1) (2026-01-05)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

# [1.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.1.1...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.2.0) (2025-12-05)

### Features

* **clients:** update models as of 2025-12-05 ([#1639](https://github.com/bizon/selling-partner-api-sdk/issues/1639)) ([cabf126](https://github.com/bizon/selling-partner-api-sdk/commit/cabf1269136f6e17b1173e4441ac2eabb4c814df))

## [1.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.1.0...@sp-api-sdk/external-fulfillment-shipments-api-2024-09-11@1.1.1) (2025-10-23)

**Note:** Version bump only for package @sp-api-sdk/external-fulfillment-shipments-api-2024-09-11

# 1.1.0 (2025-10-03)

### Features

* **clients:** update models as of 2025-10-02 ([#1602](https://github.com/bizon/selling-partner-api-sdk/issues/1602)) ([b230e97](https://github.com/bizon/selling-partner-api-sdk/commit/b230e97e3a78cc45ea450e8495381c1f6d89b4c2))

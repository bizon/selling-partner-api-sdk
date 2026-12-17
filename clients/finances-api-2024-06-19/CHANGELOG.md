# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.5...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.4.0) (2026-12-17)

### Features

* **clients:** update models as of 2026-11-19 ([#1952](https://github.com/bizon/selling-partner-api-sdk/issues/1952)) ([fc508b2](https://github.com/bizon/selling-partner-api-sdk/commit/fc508b216b9e18990a26e33dc1870b7ce9371a7f))
* **clients:** update models as of 2026-12-17 ([#1976](https://github.com/bizon/selling-partner-api-sdk/issues/1976)) ([3bc4843](https://github.com/bizon/selling-partner-api-sdk/commit/3bc484319d707e3fe7390f8635cd313fe5b6a60a))

## [4.3.5](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.4...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.5) (2026-10-08)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [4.3.4](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.3...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.4) (2026-09-29)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [4.3.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.2...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.3) (2026-08-27)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [4.3.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.1...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.2) (2026-08-20)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [4.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.0...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.1) (2026-08-06)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [4.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.2.0...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.3.0) (2026-07-31)

### Features

* **clients:** update models as of 2026-07-31 ([#1857](https://github.com/bizon/selling-partner-api-sdk/issues/1857)) ([e844f71](https://github.com/bizon/selling-partner-api-sdk/commit/e844f71b6f18ff86a9a8ca92be1a70d6944c3155))

## [4.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.1.1...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.2.0) (2026-07-30)

### Features

* **clients:** update models as of 2026-07-30 ([#1848](https://github.com/bizon/selling-partner-api-sdk/issues/1848)) ([6d94c82](https://github.com/bizon/selling-partner-api-sdk/commit/6d94c82902a3962e506aecf9c4dceabd42192783))

## [4.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.1.0...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.1.1) (2026-07-21)

### Bug Fixes

* correct package metadata and keywords ([#1836](https://github.com/bizon/selling-partner-api-sdk/issues/1836)) ([e19a20c](https://github.com/bizon/selling-partner-api-sdk/commit/e19a20c7f81030e733e39c2c3f4a9b86219304ab))

## [4.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffinances-api-2024-06-19%404.0.0...%40sp-api-sdk%2Ffinances-api-2024-06-19%404.1.0) (2026-07-21)

### Features

* bump lint dependencies, fix issues, require node 20 ([76a34f6](https://github.com/bizon/selling-partner-api-sdk/commit/76a34f6a2fd11ec6e433ac69c92562c1415bae63))

# [4.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.3.4...@sp-api-sdk/finances-api-2024-06-19@4.0.0) (2026-05-27)

* chore!: migrate to tsup with modern exports (#1788) ([20f7731](https://github.com/bizon/selling-partner-api-sdk/commit/20f77312a1dda1d6a48efc5d48e6ba56e034bd6e)), closes [#1788](https://github.com/bizon/selling-partner-api-sdk/issues/1788)

### BREAKING CHANGES

* dist layout changed from dist/{cjs,es,types}/ to a
flat dist/. Consumers using only the documented barrel import
(import {X} from '@sp-api-sdk/<package>') are unaffected. Any
undocumented deep imports into dist/cjs/... etc. now fail with
ERR_PACKAGE_PATH_NOT_EXPORTED.

## [3.3.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.3.3...@sp-api-sdk/finances-api-2024-06-19@3.3.4) (2026-04-30)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.3.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.3.2...@sp-api-sdk/finances-api-2024-06-19@3.3.3) (2026-03-11)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.3.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.3.1...@sp-api-sdk/finances-api-2024-06-19@3.3.2) (2026-03-02)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.3.0...@sp-api-sdk/finances-api-2024-06-19@3.3.1) (2026-02-13)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

# [3.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.2.5...@sp-api-sdk/finances-api-2024-06-19@3.3.0) (2026-02-02)

### Features

* **clients:** update models as of 2026-01-31 ([#1684](https://github.com/bizon/selling-partner-api-sdk/issues/1684)) ([9d1031f](https://github.com/bizon/selling-partner-api-sdk/commit/9d1031f403d5c2216b4eab5f4cebc48e371f1f9f))

## [3.2.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.2.4...@sp-api-sdk/finances-api-2024-06-19@3.2.5) (2026-01-23)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.2.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.2.3...@sp-api-sdk/finances-api-2024-06-19@3.2.4) (2026-01-14)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.2.2...@sp-api-sdk/finances-api-2024-06-19@3.2.3) (2026-01-09)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.2.1...@sp-api-sdk/finances-api-2024-06-19@3.2.2) (2026-01-08)

### Bug Fixes

* upgrade eslint and xo to use flat config ([f307c0c](https://github.com/bizon/selling-partner-api-sdk/commit/f307c0c2e572352df654f2a1910b34f88b68c0f8))

## [3.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.2.0...@sp-api-sdk/finances-api-2024-06-19@3.2.1) (2026-01-05)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

# [3.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.1.5...@sp-api-sdk/finances-api-2024-06-19@3.2.0) (2025-12-05)

### Features

* **clients:** update models as of 2025-12-05 ([#1639](https://github.com/bizon/selling-partner-api-sdk/issues/1639)) ([cabf126](https://github.com/bizon/selling-partner-api-sdk/commit/cabf1269136f6e17b1173e4441ac2eabb4c814df))

## [3.1.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.1.4...@sp-api-sdk/finances-api-2024-06-19@3.1.5) (2025-10-23)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.1.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.1.3...@sp-api-sdk/finances-api-2024-06-19@3.1.4) (2025-10-03)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.1.2...@sp-api-sdk/finances-api-2024-06-19@3.1.3) (2025-08-31)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.1.1...@sp-api-sdk/finances-api-2024-06-19@3.1.2) (2025-08-28)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [3.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.1.0...@sp-api-sdk/finances-api-2024-06-19@3.1.1) (2025-08-26)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

# [3.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@3.0.0...@sp-api-sdk/finances-api-2024-06-19@3.1.0) (2025-06-26)

### Features

* **clients:** update finances-api-2024-06-19 client ([#1528](https://github.com/bizon/selling-partner-api-sdk/issues/1528)) ([3130eb4](https://github.com/bizon/selling-partner-api-sdk/commit/3130eb4d7d032fdf3b65c8548766733d40338c4e))

# [3.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@2.1.2...@sp-api-sdk/finances-api-2024-06-19@3.0.0) (2025-05-01)

### Features

* **clients:** update models as of 2025-05-01 ([#1487](https://github.com/bizon/selling-partner-api-sdk/issues/1487)) ([6cb2617](https://github.com/bizon/selling-partner-api-sdk/commit/6cb2617db019924a6300c1810e7a8e62546d0f59))
* **codegen:** rename all base models ([#1488](https://github.com/bizon/selling-partner-api-sdk/issues/1488)) ([6500812](https://github.com/bizon/selling-partner-api-sdk/commit/65008125692894a6ae5a307d05455626515cb321))

### BREAKING CHANGES

* **codegen:** underlying models have been renamed.

## [2.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@2.1.1...@sp-api-sdk/finances-api-2024-06-19@2.1.2) (2025-04-14)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [2.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@2.1.0...@sp-api-sdk/finances-api-2024-06-19@2.1.1) (2025-03-15)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

# [2.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@2.0.1...@sp-api-sdk/finances-api-2024-06-19@2.1.0) (2025-03-03)

### Features

* **clients:** update models as of 2025-03-03 ([#1437](https://github.com/bizon/selling-partner-api-sdk/issues/1437)) ([df6c5f4](https://github.com/bizon/selling-partner-api-sdk/commit/df6c5f4623078ea559ae40757b7ba90bd780711c))

## [2.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@2.0.0...@sp-api-sdk/finances-api-2024-06-19@2.0.1) (2025-01-30)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

# [2.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.8...@sp-api-sdk/finances-api-2024-06-19@2.0.0) (2025-01-20)

### Features

* **clients:** bump openapi-generator to 7.11.0 ([#1407](https://github.com/bizon/selling-partner-api-sdk/issues/1407)) ([f838283](https://github.com/bizon/selling-partner-api-sdk/commit/f838283172bb7acc895cdecadeddbe9879c07ba6))

### BREAKING CHANGES

* **clients:** Add prefix to enums.

## [1.2.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.7...@sp-api-sdk/finances-api-2024-06-19@1.2.8) (2025-01-08)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.6...@sp-api-sdk/finances-api-2024-06-19@1.2.7) (2024-12-23)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.5...@sp-api-sdk/finances-api-2024-06-19@1.2.6) (2024-12-13)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.4...@sp-api-sdk/finances-api-2024-06-19@1.2.5) (2024-11-28)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.3...@sp-api-sdk/finances-api-2024-06-19@1.2.4) (2024-11-23)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.2...@sp-api-sdk/finances-api-2024-06-19@1.2.3) (2024-11-12)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.1...@sp-api-sdk/finances-api-2024-06-19@1.2.2) (2024-10-09)

**Note:** Version bump only for package @sp-api-sdk/finances-api-2024-06-19

## [1.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.2.0...@sp-api-sdk/finances-api-2024-06-19@1.2.1) (2024-10-07)

### Bug Fixes

* remove exports from package.json ([6a34763](https://github.com/bizon/selling-partner-api-sdk/commit/6a347634f8089f511a393ad481a93796431e8947))

# [1.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/finances-api-2024-06-19@1.1.0...@sp-api-sdk/finances-api-2024-06-19@1.2.0) (2024-10-07)

### Bug Fixes

* **finances-api-2024-06-19:** patch broken model ([#1331](https://github.com/bizon/selling-partner-api-sdk/issues/1331)) ([2fd8126](https://github.com/bizon/selling-partner-api-sdk/commit/2fd8126e9d753344fbf2c3c7376dcc16e124f720))

### Features

* modernize exports ([#1327](https://github.com/bizon/selling-partner-api-sdk/issues/1327)) ([dbd7e77](https://github.com/bizon/selling-partner-api-sdk/commit/dbd7e77ebe5d64131a46671df332fdf66f8b0e0c))

# 1.1.0 (2024-09-26)

### Features

* **clients:** update models as of 2024-09-26 ([#1320](https://github.com/bizon/selling-partner-api-sdk/issues/1320)) ([9300b94](https://github.com/bizon/selling-partner-api-sdk/commit/9300b94c17df12d40a99b754d69408b52bfd7e58))

# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [4.2.7](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.6...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.7) (2026-12-17)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [4.2.6](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.5...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.6) (2026-10-08)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [4.2.5](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.4...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.5) (2026-09-29)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [4.2.4](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.3...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.4) (2026-08-27)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [4.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.2...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.3) (2026-08-24)

### Bug Fixes

* **clients:** update models as of 2026-08-22 ([#1878](https://github.com/bizon/selling-partner-api-sdk/issues/1878)) ([d4815e2](https://github.com/bizon/selling-partner-api-sdk/commit/d4815e2833c717bcbd33ec8165f0d5fed2d0f0ad))

## [4.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.1...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.2) (2026-08-20)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [4.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.0...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.1) (2026-08-06)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [4.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.1.1...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.2.0) (2026-07-30)

### Features

* **clients:** update models as of 2026-07-30 ([#1848](https://github.com/bizon/selling-partner-api-sdk/issues/1848)) ([6d94c82](https://github.com/bizon/selling-partner-api-sdk/commit/6d94c82902a3962e506aecf9c4dceabd42192783))

## [4.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.1.0...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.1.1) (2026-07-21)

### Bug Fixes

* correct package metadata and keywords ([#1836](https://github.com/bizon/selling-partner-api-sdk/issues/1836)) ([e19a20c](https://github.com/bizon/selling-partner-api-sdk/commit/e19a20c7f81030e733e39c2c3f4a9b86219304ab))

## [4.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.0.0...%40sp-api-sdk%2Ffulfillment-inbound-api-2024-03-20%404.1.0) (2026-07-21)

### Features

* bump lint dependencies, fix issues, require node 20 ([76a34f6](https://github.com/bizon/selling-partner-api-sdk/commit/76a34f6a2fd11ec6e433ac69c92562c1415bae63))

# [4.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.10...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@4.0.0) (2026-05-27)

* chore!: migrate to tsup with modern exports (#1788) ([20f7731](https://github.com/bizon/selling-partner-api-sdk/commit/20f77312a1dda1d6a48efc5d48e6ba56e034bd6e)), closes [#1788](https://github.com/bizon/selling-partner-api-sdk/issues/1788)

### BREAKING CHANGES

* dist layout changed from dist/{cjs,es,types}/ to a
flat dist/. Consumers using only the documented barrel import
(import {X} from '@sp-api-sdk/<package>') are unaffected. Any
undocumented deep imports into dist/cjs/... etc. now fail with
ERR_PACKAGE_PATH_NOT_EXPORTED.

## [3.3.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.9...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.10) (2026-04-30)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.8...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.9) (2026-03-11)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.7...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.8) (2026-03-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.6...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.7) (2026-02-13)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.5...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.6) (2026-02-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.4...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.5) (2026-01-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.3...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.4) (2026-01-14)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.3) (2026-01-09)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.3.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.2) (2026-01-08)

### Bug Fixes

* upgrade eslint and xo to use flat config ([f307c0c](https://github.com/bizon/selling-partner-api-sdk/commit/f307c0c2e572352df654f2a1910b34f88b68c0f8))

## [3.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.1) (2026-01-05)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [3.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.2.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.3.0) (2025-12-05)

### Features

* **clients:** update models as of 2025-12-05 ([#1639](https://github.com/bizon/selling-partner-api-sdk/issues/1639)) ([cabf126](https://github.com/bizon/selling-partner-api-sdk/commit/cabf1269136f6e17b1173e4441ac2eabb4c814df))

## [3.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.2.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.2.2) (2025-10-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.2.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.2.1) (2025-10-03)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [3.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.1.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.2.0) (2025-09-12)

### Features

* **clients:** update models as of 2025-09-12 ([#1584](https://github.com/bizon/selling-partner-api-sdk/issues/1584)) ([b5df64b](https://github.com/bizon/selling-partner-api-sdk/commit/b5df64b87e78928ac66362204220b22ef8718b45))

## [3.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.1.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.1.1) (2025-08-31)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [3.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.0.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.1.0) (2025-08-28)

### Features

* **clients:** update models as of 2025-08-28 ([#1572](https://github.com/bizon/selling-partner-api-sdk/issues/1572)) ([d539b28](https://github.com/bizon/selling-partner-api-sdk/commit/d539b285a89a109ac8b5246a8754262f4154582f))

## [3.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.0.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.0.2) (2025-08-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [3.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.0.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.0.1) (2025-06-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [3.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.3...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@3.0.0) (2025-05-01)

### Features

* **codegen:** rename all base models ([#1488](https://github.com/bizon/selling-partner-api-sdk/issues/1488)) ([6500812](https://github.com/bizon/selling-partner-api-sdk/commit/65008125692894a6ae5a307d05455626515cb321))

### BREAKING CHANGES

* **codegen:** underlying models have been renamed.

## [2.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.3) (2025-04-14)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [2.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.2) (2025-03-15)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [2.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.1) (2025-03-03)

### Bug Fixes

* **clients:** update models as of 2025-02-06 ([#1424](https://github.com/bizon/selling-partner-api-sdk/issues/1424)) ([e02a9f2](https://github.com/bizon/selling-partner-api-sdk/commit/e02a9f2ee46c9b8fe3dc46fb2f915bf7c8f90f58))

# [2.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.0.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.1.0) (2025-01-30)

### Features

* **clients:** update models as of 2025-01-30 ([#1419](https://github.com/bizon/selling-partner-api-sdk/issues/1419)) ([4b57dc4](https://github.com/bizon/selling-partner-api-sdk/commit/4b57dc4c25936c313b9f15326c26450ec505b0a1))

# [2.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.6...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@2.0.0) (2025-01-20)

### Features

* **clients:** bump openapi-generator to 7.11.0 ([#1407](https://github.com/bizon/selling-partner-api-sdk/issues/1407)) ([f838283](https://github.com/bizon/selling-partner-api-sdk/commit/f838283172bb7acc895cdecadeddbe9879c07ba6))

### BREAKING CHANGES

* **clients:** Add prefix to enums.

## [1.6.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.5...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.6) (2025-01-08)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.6.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.4...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.5) (2024-12-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.6.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.3...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.4) (2024-12-13)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.6.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.3) (2024-11-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.6.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.2) (2024-11-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.6.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.1) (2024-11-12)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [1.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.5.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.6.0) (2024-11-07)

### Features

* **clients:** update models as of 2024-11-07 ([#1354](https://github.com/bizon/selling-partner-api-sdk/issues/1354)) ([8bb0857](https://github.com/bizon/selling-partner-api-sdk/commit/8bb085707b83da14288b7a5e8746d204808ab12e))

# [1.5.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.4.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.5.0) (2024-10-15)

### Features

* **clients:** update models as of 2024-10-15 ([#1339](https://github.com/bizon/selling-partner-api-sdk/issues/1339)) ([56f537f](https://github.com/bizon/selling-partner-api-sdk/commit/56f537f721b10aa2a55102ce6d4b089b8753ee0e))

## [1.4.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.4.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.4.2) (2024-10-09)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.4.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.4.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.4.1) (2024-10-07)

### Bug Fixes

* remove exports from package.json ([6a34763](https://github.com/bizon/selling-partner-api-sdk/commit/6a347634f8089f511a393ad481a93796431e8947))

# [1.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.3.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.4.0) (2024-10-07)

### Features

* modernize exports ([#1327](https://github.com/bizon/selling-partner-api-sdk/issues/1327)) ([dbd7e77](https://github.com/bizon/selling-partner-api-sdk/commit/dbd7e77ebe5d64131a46671df332fdf66f8b0e0c))

## [1.3.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.3.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.3.2) (2024-09-20)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.3.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.3.1) (2024-08-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [1.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.2.2...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.3.0) (2024-08-19)

### Features

* expose request types and base API classes ([#1284](https://github.com/bizon/selling-partner-api-sdk/issues/1284)) ([ca794d0](https://github.com/bizon/selling-partner-api-sdk/commit/ca794d023bcb7b0177de0fdae93ae1aaa7ac3670)), closes [#757](https://github.com/bizon/selling-partner-api-sdk/issues/757)

## [1.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.2.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.2.2) (2024-07-03)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

## [1.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.2.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.2.1) (2024-06-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

# [1.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.1.0...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.2.0) (2024-06-17)

### Features

* **clients:** update models as of 2024-06-05 ([#1205](https://github.com/bizon/selling-partner-api-sdk/issues/1205)) ([0d9ff4c](https://github.com/bizon/selling-partner-api-sdk/commit/0d9ff4c555a895dc7eb5f7ec6b917d8021840493))

# [1.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.0.1...@sp-api-sdk/fulfillment-inbound-api-2024-03-20@1.1.0) (2024-05-20)

### Features

* **codegen:** bump openapi to 7.6.0 ([#1192](https://github.com/bizon/selling-partner-api-sdk/issues/1192)) ([85453ee](https://github.com/bizon/selling-partner-api-sdk/commit/85453ee82ef861547ddc34254a28a59aac6ccc96))

## 1.0.1 (2024-04-08)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-inbound-api-2024-03-20

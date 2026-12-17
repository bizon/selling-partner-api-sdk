# Change Log

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [5.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.3...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.3.0) (2026-12-17)

### Features

* **clients:** update models as of 2026-12-17 ([#1976](https://github.com/bizon/selling-partner-api-sdk/issues/1976)) ([3bc4843](https://github.com/bizon/selling-partner-api-sdk/commit/3bc484319d707e3fe7390f8635cd313fe5b6a60a))

## [5.2.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.2...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.3) (2026-10-08)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [5.2.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.1...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.2) (2026-09-29)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [5.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.0...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.1) (2026-08-27)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [5.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.3...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.2.0) (2026-08-20)

### Features

* **codegen:** note sandbox-only operations ([#1876](https://github.com/bizon/selling-partner-api-sdk/issues/1876)) ([de70622](https://github.com/bizon/selling-partner-api-sdk/commit/de7062241f97649eefcfa58af5597a0d3f3d20e8))

## [5.1.3](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.2...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.3) (2026-08-06)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [5.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.1...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.2) (2026-07-30)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [5.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.0...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.1) (2026-07-21)

### Bug Fixes

* correct package metadata and keywords ([#1836](https://github.com/bizon/selling-partner-api-sdk/issues/1836)) ([e19a20c](https://github.com/bizon/selling-partner-api-sdk/commit/e19a20c7f81030e733e39c2c3f4a9b86219304ab))

## [5.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.0.0...%40sp-api-sdk%2Ffulfillment-outbound-api-2020-07-01%405.1.0) (2026-07-21)

### Features

* bump lint dependencies, fix issues, require node 20 ([76a34f6](https://github.com/bizon/selling-partner-api-sdk/commit/76a34f6a2fd11ec6e433ac69c92562c1415bae63))

# [5.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.7.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@5.0.0) (2026-05-27)

* chore!: migrate to tsup with modern exports (#1788) ([20f7731](https://github.com/bizon/selling-partner-api-sdk/commit/20f77312a1dda1d6a48efc5d48e6ba56e034bd6e)), closes [#1788](https://github.com/bizon/selling-partner-api-sdk/issues/1788)

### BREAKING CHANGES

* dist layout changed from dist/{cjs,es,types}/ to a
flat dist/. Consumers using only the documented barrel import
(import {X} from '@sp-api-sdk/<package>') are unaffected. Any
undocumented deep imports into dist/cjs/... etc. now fail with
ERR_PACKAGE_PATH_NOT_EXPORTED.

# [4.7.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.6.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.7.0) (2026-04-30)

### Features

* **clients:** update models as of 2026-04-30 ([#1760](https://github.com/bizon/selling-partner-api-sdk/issues/1760)) ([67ccc67](https://github.com/bizon/selling-partner-api-sdk/commit/67ccc67279668dc9938ffa29028c11187b59d925))

## [4.6.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.6.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.6.1) (2026-03-11)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [4.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.6...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.6.0) (2026-03-02)

### Features

* **clients:** update models as of 2026-02-26 ([#1709](https://github.com/bizon/selling-partner-api-sdk/issues/1709)) ([047540f](https://github.com/bizon/selling-partner-api-sdk/commit/047540f742e68510b3842a90cba0a7a4d5716b21))
* **clients:** update models as of 2026-03-01 ([#1710](https://github.com/bizon/selling-partner-api-sdk/issues/1710)) ([19d7f3d](https://github.com/bizon/selling-partner-api-sdk/commit/19d7f3d21075c3c2a9b2f67b8482639459726c8b))

## [4.5.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.6) (2026-02-13)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [4.5.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.5) (2026-02-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [4.5.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.4) (2026-01-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [4.5.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.3) (2026-01-14)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [4.5.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.2) (2026-01-09)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [4.5.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.1) (2026-01-08)

### Bug Fixes

* upgrade eslint and xo to use flat config ([f307c0c](https://github.com/bizon/selling-partner-api-sdk/commit/f307c0c2e572352df654f2a1910b34f88b68c0f8))

# [4.5.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.4.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.5.0) (2026-01-05)

### Features

* **clients:** update models as of 2025-12-19 ([#1647](https://github.com/bizon/selling-partner-api-sdk/issues/1647)) ([6c5ba2f](https://github.com/bizon/selling-partner-api-sdk/commit/6c5ba2f29f391222ddaee8f951005e93be7f2ba6))

# [4.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.3.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.4.0) (2025-12-05)

### Features

* **clients:** update models as of 2025-12-05 ([#1639](https://github.com/bizon/selling-partner-api-sdk/issues/1639)) ([cabf126](https://github.com/bizon/selling-partner-api-sdk/commit/cabf1269136f6e17b1173e4441ac2eabb4c814df))

## [4.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.3.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.3.1) (2025-10-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [4.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.2.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.3.0) (2025-10-03)

### Features

* **clients:** update models as of 2025-10-02 ([#1602](https://github.com/bizon/selling-partner-api-sdk/issues/1602)) ([b230e97](https://github.com/bizon/selling-partner-api-sdk/commit/b230e97e3a78cc45ea450e8495381c1f6d89b4c2))

# [4.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.1.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.2.0) (2025-09-10)

### Features

* **clients:** update models as of 2025-09-10 ([#1583](https://github.com/bizon/selling-partner-api-sdk/issues/1583)) ([296aab0](https://github.com/bizon/selling-partner-api-sdk/commit/296aab089dab22b97b5044f11177b159664ff8fd))

## [4.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.1.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.1.1) (2025-08-31)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [4.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.0.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.1.0) (2025-08-28)

### Features

* **clients:** update models as of 2025-08-28 ([#1572](https://github.com/bizon/selling-partner-api-sdk/issues/1572)) ([d539b28](https://github.com/bizon/selling-partner-api-sdk/commit/d539b285a89a109ac8b5246a8754262f4154582f))

## [4.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.0.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.0.2) (2025-08-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [4.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.0.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.0.1) (2025-06-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [4.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.1.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@4.0.0) (2025-05-01)

### Features

* **codegen:** rename all base models ([#1488](https://github.com/bizon/selling-partner-api-sdk/issues/1488)) ([6500812](https://github.com/bizon/selling-partner-api-sdk/commit/65008125692894a6ae5a307d05455626515cb321))

### BREAKING CHANGES

* **codegen:** underlying models have been renamed.

## [3.1.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.1.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.1.2) (2025-04-14)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [3.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.1.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.1.1) (2025-03-15)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [3.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.0.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.1.0) (2025-03-03)

### Features

* **clients:** update models as of 2025-03-03 ([#1437](https://github.com/bizon/selling-partner-api-sdk/issues/1437)) ([df6c5f4](https://github.com/bizon/selling-partner-api-sdk/commit/df6c5f4623078ea559ae40757b7ba90bd780711c))

## [3.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.0.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.0.1) (2025-01-30)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [3.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.6...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@3.0.0) (2025-01-20)

### Features

* **clients:** bump openapi-generator to 7.11.0 ([#1407](https://github.com/bizon/selling-partner-api-sdk/issues/1407)) ([f838283](https://github.com/bizon/selling-partner-api-sdk/commit/f838283172bb7acc895cdecadeddbe9879c07ba6))

### BREAKING CHANGES

* **clients:** Add prefix to enums.

## [2.8.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.6) (2025-01-08)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.8.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.5) (2024-12-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.8.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.4) (2024-12-13)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.8.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.3) (2024-11-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.8.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.2) (2024-11-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.8.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.1) (2024-11-12)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.8.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.7.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.8.0) (2024-11-07)

### Features

* **clients:** update models as of 2024-11-07 ([#1354](https://github.com/bizon/selling-partner-api-sdk/issues/1354)) ([8bb0857](https://github.com/bizon/selling-partner-api-sdk/commit/8bb085707b83da14288b7a5e8746d204808ab12e))

## [2.7.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.7.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.7.2) (2024-10-09)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.7.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.7.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.7.1) (2024-10-07)

### Bug Fixes

* remove exports from package.json ([6a34763](https://github.com/bizon/selling-partner-api-sdk/commit/6a347634f8089f511a393ad481a93796431e8947))

# [2.7.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.6.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.7.0) (2024-10-07)

### Features

* modernize exports ([#1327](https://github.com/bizon/selling-partner-api-sdk/issues/1327)) ([dbd7e77](https://github.com/bizon/selling-partner-api-sdk/commit/dbd7e77ebe5d64131a46671df332fdf66f8b0e0c))

# [2.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.5.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.6.0) (2024-09-20)

### Features

* **clients:** update models as of 2024-09-12 ([#1310](https://github.com/bizon/selling-partner-api-sdk/issues/1310)) ([a1c7753](https://github.com/bizon/selling-partner-api-sdk/commit/a1c77534f56bc51e4652007d9a8db7c36596db35))

## [2.5.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.5.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.5.1) (2024-08-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.5.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.4.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.5.0) (2024-08-19)

### Features

* expose request types and base API classes ([#1284](https://github.com/bizon/selling-partner-api-sdk/issues/1284)) ([ca794d0](https://github.com/bizon/selling-partner-api-sdk/commit/ca794d023bcb7b0177de0fdae93ae1aaa7ac3670)), closes [#757](https://github.com/bizon/selling-partner-api-sdk/issues/757)

## [2.4.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.4.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.4.1) (2024-07-03)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.3.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.4.0) (2024-06-29)

### Features

* **clients:** update models as of 2024-06-29 ([#1237](https://github.com/bizon/selling-partner-api-sdk/issues/1237)) ([0e17a63](https://github.com/bizon/selling-partner-api-sdk/commit/0e17a633734d422898359eb77f3dba3e37254a9e))

## [2.3.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.3.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.3.1) (2024-06-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.2.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.3.0) (2024-06-20)

### Features

* **clients:** update models as of 2024-06-20 ([#1221](https://github.com/bizon/selling-partner-api-sdk/issues/1221)) ([72d530e](https://github.com/bizon/selling-partner-api-sdk/commit/72d530e12c34c8230682ad8a3c0ebc128e7f10ca))

## [2.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.2.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.2.1) (2024-06-17)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.1.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.2.0) (2024-05-20)

### Features

* **codegen:** bump openapi to 7.6.0 ([#1192](https://github.com/bizon/selling-partner-api-sdk/issues/1192)) ([85453ee](https://github.com/bizon/selling-partner-api-sdk/commit/85453ee82ef861547ddc34254a28a59aac6ccc96))

## [2.1.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.1.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.1.1) (2024-04-08)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.1.0) (2024-03-27)

### Features

* **clients:** update models as of 2024-03-22 ([#1143](https://github.com/bizon/selling-partner-api-sdk/issues/1143)) ([56cf18e](https://github.com/bizon/selling-partner-api-sdk/commit/56cf18e07838771b66f22f08b469d66fe27cf903))

## [2.0.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.5) (2024-02-12)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.0.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.4) (2023-12-23)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.0.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.3) (2023-11-21)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.2) (2023-11-09)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [2.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.1) (2023-11-04)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [2.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@2.0.0) (2023-10-14)

### Features

* **auth:** stop signing requests using AWS4 ([#997](https://github.com/bizon/selling-partner-api-sdk/issues/997)) ([cda0f19](https://github.com/bizon/selling-partner-api-sdk/commit/cda0f190959b6e5b124446696f3efdcc7cfbadfe))

### BREAKING CHANGES

* **auth:** this stops requiring IAM request signing.

## [1.13.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.5) (2023-09-27)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.13.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.4) (2023-08-24)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.13.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.3) (2023-07-21)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.13.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.2) (2023-06-22)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.13.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.1) (2023-05-19)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.13.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.12.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.13.0) (2023-05-06)

### Features

* **deps:** bump axios from 0.27.2 to 1.4.0 ([#792](https://github.com/bizon/selling-partner-api-sdk/issues/792)) ([4611c91](https://github.com/bizon/selling-partner-api-sdk/commit/4611c91bc0ad05f77bee17feeb99fa231c60e7ed))

## [1.12.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.11.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.12.0) (2023-04-24)

### Features

* **clients:** update models as of 2023-04-20 ([#782](https://github.com/bizon/selling-partner-api-sdk/issues/782)) ([3a1aec3](https://github.com/bizon/selling-partner-api-sdk/commit/3a1aec3dcb9b68f24516850de77efd5b15d2b91d))

## [1.11.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.11...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.11.0) (2023-04-03)

### Features

* **clients:** update models as of 2023-04-03 ([#760](https://github.com/bizon/selling-partner-api-sdk/issues/760)) ([c05d4bc](https://github.com/bizon/selling-partner-api-sdk/commit/c05d4bc88022354d39cc3919cc648662859fb82e))

## [1.10.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.10...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.11) (2023-02-22)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.9...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.10) (2023-02-11)

### Bug Fixes

* update openapi-generator to 6.3.0 ([#688](https://github.com/bizon/selling-partner-api-sdk/issues/688)) ([18bcd49](https://github.com/bizon/selling-partner-api-sdk/commit/18bcd493bd977b8b6b7e98358420f08574fef0ac))

## [1.10.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.8...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.9) (2023-01-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.7...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.8) (2023-01-09)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.6...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.7) (2022-12-31)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.6) (2022-12-07)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.5) (2022-11-01)

### Bug Fixes

* update openapi generator ([#593](https://github.com/bizon/selling-partner-api-sdk/issues/593)) ([ef547af](https://github.com/bizon/selling-partner-api-sdk/commit/ef547af41f13d8bf9861fe5b4d5574d6daa13fa4))

## [1.10.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.4) (2022-10-13)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.3) (2022-09-25)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.2) (2022-09-21)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.1) (2022-09-06)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.10.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.13...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.10.0) (2022-09-06)

### Features

* **auth:** rewrite auth error management ([#524](https://github.com/bizon/selling-partner-api-sdk/issues/524)) ([1569826](https://github.com/bizon/selling-partner-api-sdk/commit/1569826a0f934614f9a229f65e5cfa909cf4c2b2))

## [1.9.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.12...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.13) (2022-09-01)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.11...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.12) (2022-08-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.10...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.11) (2022-08-25)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.9...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.10) (2022-08-16)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.8...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.9) (2022-08-10)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.7...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.8) (2022-08-07)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.6...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.7) (2022-07-25)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.9.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.6) (2022-06-14)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

### [1.9.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.5) (2022-05-19)

### Bug Fixes

* **clients:** upgrade openapi-generator version ([#391](https://github.com/bizon/selling-partner-api-sdk/issues/391)) ([197dc46](https://github.com/bizon/selling-partner-api-sdk/commit/197dc466e267d953907e9488a038c6424d78bb23))

### [1.9.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.4) (2022-05-19)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

### [1.9.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.3) (2022-05-10)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

### [1.9.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.2) (2022-05-03)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

### [1.9.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.1) (2022-05-02)

### Bug Fixes

* allow independent error logging configuration ([#365](https://github.com/bizon/selling-partner-api-sdk/issues/365)) ([c2602cd](https://github.com/bizon/selling-partner-api-sdk/commit/c2602cda750a2634de5e1a188bb8e12cfb4feb15))

## [1.9.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.9.0) (2022-04-28)

### Features

* add API request and response logging ([#358](https://github.com/bizon/selling-partner-api-sdk/issues/358)) ([a475daf](https://github.com/bizon/selling-partner-api-sdk/commit/a475daf869450ce0e5cb03b8ea31e7b5ebca9132))

### [1.8.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.3) (2022-04-27)

### Bug Fixes

* **deps:** bump axios from 0.26.1 to 0.27.1 ([#350](https://github.com/bizon/selling-partner-api-sdk/issues/350)) ([15390cc](https://github.com/bizon/selling-partner-api-sdk/commit/15390cc1dbbcd4d82c830b429539ee2c5b30784b))

### [1.8.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.2) (2022-04-12)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

### [1.8.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.1) (2022-03-28)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.8.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.8.0) (2022-03-14)

### Features

* **clients:** update models as of 2022-03-14 ([#305](https://github.com/bizon/selling-partner-api-sdk/issues/305)) ([a5a16b3](https://github.com/bizon/selling-partner-api-sdk/commit/a5a16b3ce6ecb032eda88c7fd61f0c5168db585b))

### [1.7.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.5) (2022-02-18)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

### [1.7.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.4) (2021-12-31)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.7.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.3) (2021-12-01)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.7.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.2) (2021-11-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.7.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.1) (2021-11-24)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [1.7.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.18...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.7.0) (2021-11-15)

### Features

* **clients:** update models as of 2021-11-06 ([#180](https://github.com/bizon/selling-partner-api-sdk/issues/180)) ([33069f7](https://github.com/bizon/selling-partner-api-sdk/commit/33069f7cb19bdb8e2ad14d039d28d396ecab8b53))

## [1.6.18](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.17...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.18) (2021-10-21)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.17](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.16...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.17) (2021-10-15)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.16](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.15...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.16) (2021-09-17)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.15](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.14...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.15) (2021-08-25)

### Bug Fixes

* correct parameter types for clients constructors ([#90](https://github.com/bizon/selling-partner-api-sdk/issues/90)) ([83dbda7](https://github.com/bizon/selling-partner-api-sdk/commit/83dbda70ff50d1949ac2ead792fab6fde2b5b527))

## [1.6.14](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.13...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.14) (2021-08-13)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.13](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.12...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.13) (2021-08-10)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.12](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.11...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.12) (2021-08-10)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.11](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.10...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.11) (2021-08-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.10](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.9...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.10) (2021-08-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.9](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.8...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.9) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.8](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.7...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.8) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.7](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.6...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.7) (2021-08-01)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.6) (2021-07-30)

### Bug Fixes

* update package tags to trigger new release ([5c0865b](https://github.com/bizon/selling-partner-api-sdk/commit/5c0865b5b729d5ca0d42f5e77332af77bfd974af))

## [1.6.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.5) (2021-07-30)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.4) (2021-07-27)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.3) (2021-07-26)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.6.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.2) (2021-07-20)

### Bug Fixes

* rate limiting ([#47](https://github.com/bizon/selling-partner-api-sdk/issues/47)) ([03a26be](https://github.com/bizon/selling-partner-api-sdk/commit/03a26be41e7812f1d616927421541c67a774bf23))

## [1.6.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.1) (2021-07-19)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [1.6.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.6.0) (2021-07-16)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.4.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.4) (2021-07-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.4.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.3) (2021-06-29)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.4.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.2) (2021-06-29)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.4.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.1) (2021-06-28)

### Bug Fixes

* **deps:** remove @aws-sdk/client-sts from clients deps ([#14](https://github.com/bizon/selling-partner-api-sdk/issues/14)) ([0e05680](https://github.com/bizon/selling-partner-api-sdk/commit/0e056808c6df8aef4059aafc57c8797f717cce49))

# [1.4.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.2.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.4.0) (2021-06-22)

### Features

* add rate limiting handle ([#3](https://github.com/bizon/selling-partner-api-sdk/issues/3)) ([24e0d0a](https://github.com/bizon/selling-partner-api-sdk/commit/24e0d0a7e7795b2ed72a7ed7163e52e469630f08))

# [1.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.2.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.3.0) (2021-06-21)

### Features

* add rate limiting handle ([#3](https://github.com/bizon/selling-partner-api-sdk/issues/3)) ([24e0d0a](https://github.com/bizon/selling-partner-api-sdk/commit/24e0d0a7e7795b2ed72a7ed7163e52e469630f08))

# [1.3.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.2.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.3.0) (2021-06-21)

### Features

* add rate limiting handle ([#3](https://github.com/bizon/selling-partner-api-sdk/issues/3)) ([24e0d0a](https://github.com/bizon/selling-partner-api-sdk/commit/24e0d0a7e7795b2ed72a7ed7163e52e469630f08))

# [1.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.1.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.2.0) (2021-06-08)

### Features

* exports api's models ([ce861b1](https://github.com/bizon/selling-partner-api-sdk/commit/ce861b1eca84b257978a2755d8fbaa5a8b821ad2))

# [1.1.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.6...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.1.0) (2021-06-04)

### Features

* clients accept code region like "eu" ([754a3ef](https://github.com/bizon/selling-partner-api-sdk/commit/754a3ef3e344a3df4d16fd64c365c2971b9f007a))

## [1.0.6](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.5...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.6) (2021-06-03)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.0.5](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.4...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.5) (2021-06-03)

### Bug Fixes

* use correct aws region when creating clients ([15468dc](https://github.com/bizon/selling-partner-api-sdk/commit/15468dc1fa7bf1a85bd69ebc2f3764ce7fc6a9b8))

## [1.0.4](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.3...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.4) (2021-06-03)

### Bug Fixes

* use correct region in Getting Started section ([4b92f8b](https://github.com/bizon/selling-partner-api-sdk/commit/4b92f8b85a69b7aab18f3562a87aba0b40f5913c))

## [1.0.3](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.2...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.3) (2021-06-03)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.0.2](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.2) (2021-06-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

## [1.0.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.1) (2021-06-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [1.0.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@0.2.1...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@1.0.0) (2021-06-02)

* chore!: Set supportsES6 and useSingleRequestParameter options to true when generating clients ([ff6ad89](https://github.com/bizon/selling-partner-api-sdk/commit/ff6ad89b496dec81f0ce775a50f25615022fcfb2))

### BREAKING CHANGES

* All parameters of clients' methods have changed

## [0.2.1](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@0.2.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@0.2.1) (2021-06-02)

**Note:** Version bump only for package @sp-api-sdk/fulfillment-outbound-api-2020-07-01

# [0.2.0](https://github.com/bizon/selling-partner-api-sdk/compare/@sp-api-sdk/fulfillment-outbound-api-2020-07-01@0.1.0...@sp-api-sdk/fulfillment-outbound-api-2020-07-01@0.2.0) (2021-06-02)

### Features

* Able to choose sandbox or production endpoints when using clients ([00cc611](https://github.com/bizon/selling-partner-api-sdk/commit/00cc611bcaa6153606c8d918ad6946947d6a50de))

# 0.1.0 (2021-06-01)

### Features

* Add all selling-partner-api clients ([75315bc](https://github.com/bizon/selling-partner-api-sdk/commit/75315bc7681537a7803bf658e69b6bf7d4b6bbe2))

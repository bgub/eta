# Changelog

## [4.6.2](https://github.com/bgub/eta/compare/v4.6.1...v4.6.2) (2026-12-26)


### Bug Fixes

* scope compiled file caches to each Eta configuration ([#384](https://github.com/bgub/eta/issues/384)) ([052fbfa](https://github.com/bgub/eta/commit/052fbfa77dde05a0c0fd69a4eef3e05557288930))

## [4.6.1](https://github.com/bgub/eta/compare/v4.6.0...v4.6.1) (2026-12-01)


### Bug Fixes

* isolate layout block overrides from render data ([#378](https://github.com/bgub/eta/issues/378)) ([a4943fc](https://github.com/bgub/eta/commit/a4943fc846c2c778971aa6f32c74df82054803ff))

## [4.6.0](https://github.com/bgub/eta/compare/v4.5.1...v4.6.0) (2026-04-25)


### Features

* add block and blockAsync template helpers ([#367](https://github.com/bgub/eta/issues/367)) ([083954b](https://github.com/bgub/eta/commit/083954b19c93b5d613a65865956fb690f5126517))
* add capture and captureAsync template helpers ([#365](https://github.com/bgub/eta/issues/365)) ([2350544](https://github.com/bgub/eta/commit/2350544c30cfbad5d0bb1976426e660de8d31a63))
* add support for custom tag types ([5105744](https://github.com/bgub/eta/commit/51057447c415b546153c96992f6218a830beb128))

## [4.5.1](https://github.com/bgub/eta/compare/v4.5.0...v4.5.1) (2026-02-05)


### Bug Fixes

* add semicolons to compiled output to prevent ASI issues with forEach ([e0f1d65](https://github.com/bgub/eta/commit/e0f1d653f1c563b14b3592abef6378e3210dd90d))
* add semicolons to compiled template statements for consistency ([#362](https://github.com/bgub/eta/issues/362)) ([e0f1d65](https://github.com/bgub/eta/commit/e0f1d653f1c563b14b3592abef6378e3210dd90d))

## [4.5.0](https://github.com/bgub/eta/compare/v4.4.1...v4.5.0) (2025-12-12)


### Features

* add require field for core module in package.json ([#357](https://github.com/bgub/eta/issues/357)) ([29f52f8](https://github.com/bgub/eta/commit/29f52f8d06461b5cb57e5428be0c224b3286eada))

## [4.4.1](https://github.com/bgub/eta/compare/v4.4.0...v4.4.1) (2025-11-13)


### Bug Fixes

* revert "eta/core" to ESM build ([37cc1ab](https://github.com/bgub/eta/commit/37cc1ab70499608f433edccdd02b0f072756e88a))

## [4.4.0](https://github.com/bgub/eta/compare/v4.3.1...v4.4.0) (2025-11-13)


### Features

* add ts-base to README, update rmWhitespace explanation ([d6db743](https://github.com/bgub/eta/commit/d6db743ff53887dcfccdd2d9b776f521820fe51a))

## [4.3.1](https://github.com/bgub/eta/compare/v4.3.0...v4.3.1) (2025-11-13)


### Bug Fixes

* exports are .mjs not .js ([f870aaf](https://github.com/bgub/eta/commit/f870aaf85984118d840a2910860b5d0aaad086b0))

## [4.3.0](https://github.com/bgub/eta/compare/v4.2.0...v4.3.0) (2025-11-13)


### Features

* add error.cause to RuntimeErr ([#306](https://github.com/bgub/eta/issues/306)) ([61b8715](https://github.com/bgub/eta/commit/61b87155311d25dfe3326c24407c27f494d275a4))


### Bug Fixes

* generate a CJS build, update build and type exports ([65cafd0](https://github.com/bgub/eta/commit/65cafd0ca48a144c9bb3db8b0609e02f5e7a9354))

## [4.2.0](https://github.com/bgub/eta/compare/v4.1.0...v4.2.0) (2025-11-12)


### Features

* add prepare script to allow installation from Git ([#348](https://github.com/bgub/eta/issues/348)) ([d8bacbb](https://github.com/bgub/eta/commit/d8bacbb840369cace6d495ac738b1acebc6cc374))


### Bug Fixes

* merge data dictionary when including ([#347](https://github.com/bgub/eta/issues/347)) ([c0cd1db](https://github.com/bgub/eta/commit/c0cd1dbb8e9aede71670268cc188dd385c567384))
* remove typo from README ([eb948d3](https://github.com/bgub/eta/commit/eb948d300403af6c8cfc67100c7877264f982c1c))
* use correct path for types exports ([#340](https://github.com/bgub/eta/issues/340)) ([b8d4b30](https://github.com/bgub/eta/commit/b8d4b3076a93b059e074ae3bd57ecbd218481eb3))

## [4.1.0](https://github.com/bgub/eta/compare/v4.0.1...v4.1.0) (2025-11-12)


### Features

* add outputFunctionName config property ([ed33823](https://github.com/bgub/eta/commit/ed33823d4253c483a07c9149b2e42c2a10da39c8))
* Add outputFunctionName config property ([#331](https://github.com/bgub/eta/issues/331)) ([ed33823](https://github.com/bgub/eta/commit/ed33823d4253c483a07c9149b2e42c2a10da39c8))

## [4.0.1](https://github.com/bgub/eta/compare/eta-v4.0.0...eta-v4.0.1) (2025-09-17)


### Bug Fixes

* change deno.land link to jsr in README ([21b3afc](https://github.com/bgub/eta/commit/21b3afc82318d37e410ec49121c57feba7785445))

## [4.0.0](https://github.com/bgub/eta/compare/eta-v4.0.0-beta.1...eta-v4.0.0) (2025-09-17)


### Bug Fixes

* combine release-please and publish workflows ([02f033a](https://github.com/bgub/eta/commit/02f033a2db05f98b246e254288a21ca2b2e14fd8))


### Miscellaneous Chores

* remove mention of beta in README ([fb9e779](https://github.com/bgub/eta/commit/fb9e7795f6ed81d4cdcec831518af0b503821137))

## [4.0.0-beta.1](https://github.com/bgub/eta/compare/eta-v4.0.0-alpha.2...eta-v4.0.0-beta.1) (2025-09-13)


### Features

* rename browser export to 'core' ([#326](https://github.com/bgub/eta/issues/326)) ([9d73de2](https://github.com/bgub/eta/commit/9d73de247d2cc0ae824ab47623240ee3e5c5088a))


### Bug Fixes

* add CI token ([#322](https://github.com/bgub/eta/issues/322)) ([1129aba](https://github.com/bgub/eta/commit/1129aba061d53d9e2a379b6c86f9b3f453a1b569))
* install latest npm version ([4185b29](https://github.com/bgub/eta/commit/4185b290717cba0fc33e8044f0e6d464d1dce4b6))
* last try before bed ([#324](https://github.com/bgub/eta/issues/324)) ([7b3650a](https://github.com/bgub/eta/commit/7b3650a26a9fd69e4df78a60614ad10164154b2d))


### Miscellaneous Chores

* update README ([9d8f6f4](https://github.com/bgub/eta/commit/9d8f6f480beacea41aa39458699347022c15025a))

## [4.0.0-alpha.2](https://github.com/bgub/eta/compare/eta-v4.0.0-alpha.1...eta-v4.0.0-alpha.2) (2025-09-10)


### Bug Fixes

* CI tweaks ([#317](https://github.com/bgub/eta/issues/317)) ([cd533c6](https://github.com/bgub/eta/commit/cd533c63a1f03919a68145cb4cdb09a3346e53fa))
* remove -w flag in CI publish ([#319](https://github.com/bgub/eta/issues/319)) ([dfe66e0](https://github.com/bgub/eta/commit/dfe66e022f1763264fe12ce9cc885d85437560ae))
* switch to OIDC for npm publish ([#320](https://github.com/bgub/eta/issues/320)) ([69b6e84](https://github.com/bgub/eta/commit/69b6e8447f6a6f2a3c1923d6ccc521a7a7a37693))
* tweak CI ([#321](https://github.com/bgub/eta/issues/321)) ([58d28ff](https://github.com/bgub/eta/commit/58d28ff6d0b49ce6e7e344e7eb77f00e4937b686))

## [4.0.0-alpha.1](https://github.com/bgub/eta/compare/eta-v3.5.0...eta-v4.0.0-alpha.1) (2025-09-10)


### Features

* prep for version 4 ([c23560d](https://github.com/bgub/eta/commit/c23560debc876aa78725d88b9300c81c92b0a5f4))


### Bug Fixes

* add manifest ([#312](https://github.com/bgub/eta/issues/312)) ([2de3fe6](https://github.com/bgub/eta/commit/2de3fe6716e284963040d282d21605abe4dd273a))
* add release-please bootstrap-sha ([#314](https://github.com/bgub/eta/issues/314)) ([0dd4824](https://github.com/bgub/eta/commit/0dd48248a2737899600084626425b53bfc166130))
* semantic PR workflow ([#313](https://github.com/bgub/eta/issues/313)) ([dba2152](https://github.com/bgub/eta/commit/dba215257c7c286c2fdb84cfc8b055457c56754e))


### Miscellaneous Chores

* remove all-contributors section ([#316](https://github.com/bgub/eta/issues/316)) ([90bf130](https://github.com/bgub/eta/commit/90bf1309ae90b16ee03fbf95b8845c3ceef653e9))

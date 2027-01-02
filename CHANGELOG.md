# Changelog

All notable changes to **@ostro/config** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [2.0.1] - 2027-01-02

### Security
- Replaced the abandoned `lodash.set` dependency with a local helper that ignores `__proto__`, `constructor` and `prototype` paths.

## [2.0.0] - 2026-12-17

### Added
- Full TypeScript support with strict type definitions and `@ostro/contracts` integration.
- Comprehensive unit test suite targeting 100% statement, branch, function, and line coverage.
- Open-source community documentation (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `LICENSE.md`).

### Changed
- Standardized build pipeline, Jest configuration, and dependency versions across the OstroJS 2.x ecosystem.

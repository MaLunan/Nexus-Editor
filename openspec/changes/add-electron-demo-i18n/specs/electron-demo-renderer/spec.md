## ADDED Requirements

### Requirement: Localized renderer chrome

The Electron demo renderer SHALL expose user-visible chrome strings (toolbar, side panels, settings dialog, search bar, status line patterns, and live-preview image affordances) through a small in-process localization runtime so they can be switched without modifying `packages/core` or framework packages.

#### Scenario: User selects English

- **WHEN** the user sets Language to English in Settings and saves
- **THEN** toolbar and panel labels use the English message table
- **AND** `document.documentElement.lang` reflects the effective BCP 47 tag for English

#### Scenario: User selects Simplified Chinese

- **WHEN** the user sets Language to Simplified Chinese in Settings and saves
- **THEN** toolbar and panel labels use the Simplified Chinese message table
- **AND** `document.documentElement.lang` reflects the effective BCP 47 tag for Chinese

#### Scenario: Other Chinese tags use the Simplified bundle

- **WHEN** the effective tag starts with `zh` (for example `zh-TW` from the OS while Language is system default)
- **THEN** UI strings use the shipped Simplified Chinese table until a Traditional-specific bundle exists
- **AND** `document.documentElement.lang` still reflects the effective tag (for example `zh-TW`)

#### Scenario: Non-Chinese unsupported locale uses English strings

- **WHEN** the effective tag does not start with `zh` (for example `ja-JP`) and no Japanese bundle is shipped
- **THEN** UI strings use the English message table
- **AND** `document.documentElement.lang` still reflects the effective tag

#### Scenario: Legacy stored language tags

- **WHEN** local settings contain a language value from an older build that is no longer listed in the Settings picker
- **THEN** the value is still loaded and applied to `document.documentElement.lang` when not `system`
- **AND** UI strings resolve using the same fallback rules based on the effective tag

### Requirement: Language setting semantics

The demo's Language setting SHALL control both (1) translated UI chrome via the localization runtime, and (2) the HTML document language on the root element for accessibility and related browser behavior.

#### Scenario: System default follows OS or browser

- **WHEN** the user sets Language to system default
- **THEN** the effective BCP 47 tag is derived from the host environment (for example `navigator.language`)
- **AND** that tag is applied to `document.documentElement.lang`
- **AND** the localization runtime resolves UI strings using the same effective tag with the documented fallback rules

# Change: Electron demo renderer internationalization

## Why

The Electron demo ships substantial renderer chrome (toolbar, vault/outline/backlinks/search panels, settings). Contributors added a lightweight `setUiLocale` / `t` / `subscribeLocale` layer so users can switch language from Settings without pulling a heavy i18n framework into `packages/*`.

## What Changes

- Document the capability: localized demo renderer chrome, English + Simplified Chinese bundles, English fallback for other BCP 47 tags.
- Clarify semantics of the language setting: it drives **both** translated UI strings and `<html lang>` for accessibility.
- Add focused unit tests for message resolution, interpolation, and locale subscription lifecycle.

## Impact

- Affected specs: `electron-demo-renderer` (new capability delta).
- Affected code: `apps/electron-demo/src/renderer/i18n/*`, `settings.ts`, `app.ts`, panel modules, `editor-shell.ts` (live-preview chrome only).

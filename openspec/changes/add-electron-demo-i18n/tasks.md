## 1. Implementation

- [x] 1.1 Add `i18n/messages.ts` with `en` source table and `zh-CN` partial overlay
- [x] 1.2 Add `i18n/runtime.ts` with `setUiLocale`, `t`, `subscribeLocale`
- [x] 1.3 Wire renderer panels and settings to `t` / `applyI18n` / `subscribeLocale`
- [x] 1.4 Keep language picker scoped to `system`, `en`, `zh-CN` for maintainability

## 2. Verification

- [x] 2.1 Vitest cases for `resolveMessages`, `t` interpolation, subscribe/unsubscribe + notifications
- [x] 2.2 `pnpm test` (repo root) passes
- [x] 2.3 Manual smoke: switch language in Settings, confirm toolbar + panels update

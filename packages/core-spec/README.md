# @vectolith/core-spec

Framework-independent TypeScript types and lightweight validation helpers for Vectolith design-token documents and component contracts.

This package is a specification utility. It is not a rendering framework, component runtime, or platform adapter.

## Requirements

- Node.js 20 or newer
- TypeScript 5.8 or newer

## Development

```sh
npm install
npm run typecheck
npm run build
```

## Example

```ts
import { parseJsonDocument, validateDesignTokens } from "@vectolith/core-spec";

const document = parseJsonDocument(sourceText);
const result = validateDesignTokens(document);

if (!result.valid) {
  throw new Error(result.errors.join("\\n"));
}
```

The runtime validators provide useful structural checks. The versioned JSON Schemas in the repository remain the normative contract and should be used for full schema validation in CI.

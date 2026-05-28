# Personal Website (Portfolio + Owner CMS)

Layered React + TypeScript app using ports-and-adapters with Firebase backing services.

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Configure local environment values:

```bash
cp .env.example .env
```

3. Fill all required `VITE_FIREBASE_*` values from Firebase project settings.

4. Run development server:

```bash
npm run dev
```

## Firestore provisioning (`personal-website-es`)

This app expects a Firestore database. If your Firebase project does not have one yet, create it first.

1. Authenticate and select project:

```bash
npx firebase-tools login
npx firebase-tools use personal-website-es
```

2. Pick an eligible region (one-time lookup):

```bash
npx firebase-tools firestore:locations
```

3. Create the default Firestore database in native mode:

```bash
npx firebase-tools firestore:databases:create "(default)" --project personal-website-es --location YOUR_REGION_ID --edition standard
```

4. Deploy rules after database creation:

```bash
npx firebase-tools deploy --only firestore:rules --project personal-website-es
```

5. Seed owner access config:

```bash
FIREBASE_PROJECT_ID=personal-website-es FIREBASE_OWNER_UIDS=owner_uid_1,owner_uid_2 npm run seed:access
```

6. Verify backend readiness:

```bash
npx firebase-tools firestore:databases:list --project personal-website-es
npm run test:security
```

### First-run backend checklist

- Firestore database exists in `personal-website-es`.
- Firestore rules are deployed.
- `config/access.ownerUids` is seeded with real Firebase Auth owner UID values.
- `.env` contains valid `VITE_FIREBASE_*` values for `personal-website-es`.
- `npm run dev` loads backend data (no fallback seed content exists in app).

## Access allowlist bootstrap

Owner writes are controlled by `config/access.ownerUids` in Firestore rules. UIDs are never hardcoded in source or rules.

1. Set script inputs:
   - `FIREBASE_PROJECT_ID` (or `VITE_FIREBASE_PROJECT_ID`)
   - `FIREBASE_OWNER_UIDS` as comma-separated Firebase Auth UIDs
   - Optional: `FIREBASE_SERVICE_ACCOUNT_PATH` for a service account JSON file

2. Run seed script:

```bash
npm run seed:access
```

This writes/merges:

- `config/access`
  - `ownerUids: { "<uid>": true }`

## Validation commands

- Unit and integration tests:

```bash
npm test
```

- Security rules checks (Firestore + Storage emulators):

```bash
npm run test:security
```

- Type checking:

```bash
npm run typecheck
```

## GitHub Pages deployment

- Vite base path is derived from `VITE_APP_BASE_PATH` (no hardcoded repo path in source).
- GitHub workflow is at `.github/workflows/deploy.yml`.
- Configure repository variable `GH_PAGES_BASE_PATH` (for project pages usually `/<repo-name>/`).
- Optional manual override is supported via workflow_dispatch input `base_path`.

## Backend provider swap playbook

To add a second backend provider while keeping `ui` and `application` unchanged:

1. Implement provider adapters for:
   - `IAuth`
   - `IDatabase`
   - `IStorage`
   - `ITelemetry`
2. Implement a provider-specific `PortfolioRepositoryContract` concrete using explicit mappers.
3. Keep provider DTO parsing/mapping inside infrastructure only.
4. Wire the new adapters/repository in `src/composition/bootstrap.tsx`.
5. Re-run adapter contract suites (`tests/support/adapter-contract-suite.ts`) against:
   - current provider adapter
   - mock/new provider adapter
6. Ensure no provider imports are added to `src/ui` or `src/application`.

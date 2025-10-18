# Restaurant — Angular 20 Starter

Small Angular 20 app (TypeScript) with RxJS and Supabase.

## Prerequisites
- Node.js ≥ 20.19 (required by Angular CLI 20)
- npm (bundled with Node)
- Optional: nvm-windows to manage Node versions

Check:
```powershell
node -v
```

## Quick start (Windows)
```powershell
cd c:\site\restaurant
npm ci
npm start
# or
npx ng serve
```
Default URL: http://localhost:4200

If localhost refuses the connection:
```powershell
npx ng serve --host 127.0.0.1 --port 4200
```

## NPM scripts
From package.json:
- npm start — run dev server (ng serve)
- npm run build — production build (ng build)
- npm run ng — run Angular CLI

## Build
```powershell
npm run build
```
Output is written to the dist/ folder.

## Environment configuration
Store runtime config in Angular environment files (recommended):

```ts
// src/environments/environment.ts
export const environment = {
  production: false,
  supabaseUrl: 'YOUR_URL',
  supabaseAnonKey: 'YOUR_ANON_KEY',
};
```

```ts
// example usage
import { createClient } from '@supabase/supabase-js';
import { environment } from '../environments/environment';

export const supabase = createClient(
  environment.supabaseUrl,
  environment.supabaseAnonKey
);
```

Never commit real secrets for production. Use per-environment files or a secrets manager on the server you deploy to.

## Troubleshooting
- Angular CLI requires Node ≥ 20.19
  ```powershell
  nvm install 20.19.0
  nvm use 20.19.0
  node -v
  ```
- Port already in use
  ```powershell
  netstat -ano | findstr ":4200"
  taskkill /PID <PID> /F
  ```
- localhost connection refused
  - Try 127.0.0.1: `ng serve --host 127.0.0.1`
  - Check hosts file has:
    - 127.0.0.1 localhost
    - ::1 localhost
- Clean install
  ```powershell
  rd /s /q node_modules
  del /q package-lock.json
  npm ci
  ```

## Useful links
- Angular docs: https://angular.io/docs
- Angular CLI: https://angular.dev/tools/cli
- Supabase JS: https://supabase.com/docs/reference/javascript

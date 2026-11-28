# AuthAdapter

Sessions use [iron-session](https://github.com/vvo/iron-session): a sealed httpOnly cookie, no database required. The cookie name is `navela_session`. The password is `AUTH_SECRET` when it is at least 32 characters. Otherwise the dev fallback in `src/lib/auth/secret.ts` is used, and a production server refuses to start on it.

Pages never read the user store directly. They call the `AuthAdapter` in `src/lib/auth/store.ts`:

- `findById`
- `verifyCredentials`
- `register`
- `updateProfile`
- `changePassword`
- `requestPasswordReset`
- `resetPassword`

The demo adapter hashes passwords with Node `scrypt` and stores users in `.data/auth-store.json` (gitignored), falling back to memory. The reset flow does not send email. In the demo it shows the link on screen.

`requireUser` in `src/lib/auth/current-user.ts` redirects to `/login` when the session is missing. `src/proxy.ts` does the optimistic redirect.

To replace the demo store, implement the same `AuthAdapter` methods and return `getAuthAdapter()` from that module. Keep screens on the adapter, not on a vendor SDK.

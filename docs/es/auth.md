# AuthAdapter

La sesión usa [iron-session](https://github.com/vvo/iron-session): cookie httpOnly sellada, sin base de datos obligatoria. El nombre de la cookie es `navela_session`. La clave es `AUTH_SECRET` cuando tiene 32 caracteres o más. Si no, vale el fallback de desarrollo en `src/lib/auth/secret.ts`, y un servidor de producción se niega a arrancar con él.

Las pantallas no leen el almacén directo. Llaman al `AuthAdapter` en `src/lib/auth/store.ts`:

- `findById`
- `verifyCredentials`
- `register`
- `updateProfile`
- `changePassword`
- `requestPasswordReset`
- `resetPassword`

El adaptador de demostración hace hash con `scrypt` de Node y guarda los usuarios en `.data/auth-store.json` (fuera de git), y cae a memoria si no puede escribir. El restablecimiento no envía correo. En el demo, el enlace aparece en la pantalla.

`requireUser` en `src/lib/auth/current-user.ts` redirige a `/login` cuando no hay sesión. `src/proxy.ts` hace la redirección optimista.

Para cambiar el almacén, implementa los mismos métodos y devuélvelo en `getAuthAdapter()`. Las pantallas se quedan en el adaptador, no en un SDK de proveedor.

# Recuperación de acceso (C1.3)

Flujo en código:

```
/acceso → "¿Olvidaste tu contraseña?" → /acceso/recuperar
  → supabase.auth.resetPasswordForEmail(email, { redirectTo: <SITE>/auth/confirm })
  → correo de Supabase (plantilla "Reset password")
  → /auth/confirm?token_hash=…&type=recovery   (verifyOtp)
  → /acceso/nueva-contrasena                   (siempre; ignora `next`)
  → updateUser({ password })  (mínimo 12 caracteres)
  → /admin si el correo está en USERS_STAFF_EMAILS, si no /cuenta
```

La recuperación no llama `activate_own_organization_memberships` ni pasa por
`/cuenta/configurar` (eso es solo para invitaciones). La respuesta de
`/acceso/recuperar` es siempre la misma, exista o no la cuenta.

Pruebas: `npx tsx scripts/access-qa.mts`.

## Configuración manual en Supabase (no automatizada)

**Authentication → URL Configuration**

- Site URL: `https://www.users.mx`
- Redirect URLs (exactas, sin comodines):
  - `https://www.users.mx/auth/confirm` ← recuperación (`redirectTo` de `resetPasswordForEmail`)
  - `https://www.users.mx/cuenta/configurar` ← invitaciones del CRM (`generateLink`, `app/crm/actions.ts`)
  - Solo si se prueba en local: `http://localhost:3000/auth/confirm` y `http://localhost:3000/cuenta/configurar`
- `NEXT_PUBLIC_SITE_URL` en Vercel debe ser `https://www.users.mx`: de ahí sale el
  `redirectTo`. Si no coincide con la lista, Supabase cae a Site URL y el
  enlace del correo queda mal formado.

**Authentication → Emails → SMTP Settings → Enable custom SMTP**

| Campo | Valor |
|---|---|
| Sender email | `acceso@users.mx` |
| Sender name | `USERS` |
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | API key de Resend **dedicada** (ver abajo) |

Resend: crear una API key nueva con permiso **Sending access** restringida al
dominio `users.mx` (no reutilizar la full-access de `RESEND_API_KEY`). El
dominio `users.mx` debe estar verificado en Resend. Pegar la key solo en el
dashboard de Supabase; nunca en código ni en el repo. Con SMTP propio, revisar
también Authentication → Rate Limits (el SMTP integrado de Supabase está muy
limitado).

**Authentication → Emails → Templates → Reset password**

Asunto: `Restablece tu contraseña de USERS`

```html
<h2>Restablece tu contraseña</h2>
<p>Recibimos una solicitud para restablecer la contraseña de tu cuenta de USERS.</p>
<p><a href="{{ .RedirectTo }}?token_hash={{ .TokenHash }}&type=recovery">Crear nueva contraseña</a></p>
<p>Si no la solicitaste, ignora este correo; tu contraseña no cambiará.</p>
<p>¿Dudas? soporte@users.mx</p>
```

`{{ .RedirectTo }}` resuelve a `https://www.users.mx/auth/confirm` (el
`redirectTo` del código, sin query), así que el enlace final es
`https://www.users.mx/auth/confirm?token_hash=…&type=recovery`, que es lo que
espera `app/auth/confirm/route.ts`.

Las invitaciones iniciadas desde `/crm` no usan estas plantillas (las envía
Resend desde `USERS_CRM_FROM`).

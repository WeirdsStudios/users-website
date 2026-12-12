# USERS · Operación diaria

| Área | Ruta | Flujo |
| --- | --- | --- |
| Bandeja | `/admin/bandeja` | Lee conversaciones y adjuntos de Resend. Vincula una empresa, asigna responsable, fija seguimiento y convierte el correo en tarea, oportunidad o solicitud. En las solicitudes se publica únicamente el resumen capturado para el portal. |
| Empresas | `/admin/empresas` | La ficha reúne correos vinculados, acuerdos, proyectos, cotizaciones, facturas y expedientes asociados. |
| Agenda | `/admin/agenda` | Agrupa vencidos, hoy y próximos compromisos. Cada usuario elige el periodo, las categorías y el resumen matutino en Avisos. |
| Cliente | `/cuenta` | El cliente consulta su hito, aprueba entregables o solicita cambios. USERS puede reenviar el entregable a revisión con un enlace actualizado. |
| Widget Hoy | Pantalla de inicio | Muestra tareas pendientes y la categoría y fecha del siguiente compromiso. Al tocar el widget se abre Agenda. |

## Activación y validación

1. Confirmar y aplicar las migraciones pendientes de expedientes, avisos y operación diaria en el entorno. La última es `20261212112413_users_daily_operations.sql`.
2. Configurar `RESEND_INBOX_API_KEY`, `USERS_INBOX_ADDRESSES` y `RESEND_INBOX_WEBHOOK_SECRET`. Suscribir `email.received` en `/api/workspace/resend`. Configurar el remitente verificado `USERS_INBOX_REPLY_FROM` y `RESEND_API_KEY` para enviar respuestas. Probar la recepción, el adjunto, el envío y la vuelta al mismo hilo.
3. Configurar `CRON_SECRET` y activar el resumen desde Agenda. Se programa a las 08:00 de Ciudad de México. La hora efectiva depende del plan de Vercel. Las entregas que requieren revisión y el soporte urgente pueden activar push. El resumen y el correo entrante normal quedan en Avisos.
4. Validar personal y dos organizaciones distintas. Confirmar que los importes, los documentos y los datos bancarios requieren acceso. Cualquier cambio de cuenta requiere documento actualizado y confirmación por un canal que el cliente ya conoce.
5. Probar en ambos sistemas móviles la entrega de push en la web instalada, el cierre y reapertura al día siguiente, la revocación y el cierre de sesión independiente por dispositivo.

## App nativa y widget

- iOS 17 o posterior. Abrir `mobile/ios/UsersAgencia.xcodeproj`, asignar el equipo Apple Developer a la app y la extensión, y registrar el App Group `group.mx.users.agencia`. Distribuir el piloto con TestFlight.
- Android 8 o posterior. Ejecutar `mobile/android/build-debug.sh` con Android SDK 35, Build Tools 36.1.0 y JDK 11 o posterior. El APK de depuración usa una clave local. La distribución requiere firmar una versión de lanzamiento.
- Los dos widgets requieren `/api/workspace/widget` activo en `www.users.mx`. Iniciar sesión desde la app nativa y añadir Hoy en USERS en la pantalla de inicio. El widget se actualiza al abrir el panel. La captura local caduca después de 24 horas y omite nombres de clientes, asuntos e importes.

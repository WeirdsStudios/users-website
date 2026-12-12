# USERS Agencia y Mi USERS

## Entregas

| Área | Flujo actual | Siguiente entrega |
| --- | --- | --- |
| Operación interna | Hoy reúne tareas asignadas, proyectos, seguimientos, cobranza y soporte del CRM. Permite completar una tarea y saltar al registro. | Ficha única por cliente con historial comercial, correos, decisiones, documentos, rentabilidad y responsable. Agenda semanal y seguimiento programado. |
| Bandeja | Recibidos de Resend con remitente, asunto, lectura, paginación y respuesta desde el correo del dispositivo. | Conversaciones, adjuntos, respuesta desde USERS, asignación, posponer, estados y convertir un mensaje en tarea, lead o incidencia. |
| Cliente | Siguiente hito, entregables, facturas, accesos y solicitudes por organización. La operación del negocio abre desde su propia sección. | Aprobación de entregables con comentarios, cronograma, expediente verificable, solicitudes de cambio, renovaciones y entrega final. |
| App | Acceso instalable y navegación de una mano. Avisos internos y push por correo entrante, entregables listos o en revisión y soporte. | Resumen configurable de mañana, silencio por horario, preferencias por tipo de evento y administración de dispositivos. |
| Widgets | Acceso directo en pantalla de inicio y distintivo cuando el sistema lo admita. | Widget nativo de «Hoy» con tareas pendientes y acceso directo. Widget cliente con el siguiente hito publicado. |

## Activación

- Aplicar la migración `20261212053247_users_workspace_notifications.sql` en la base del entorno antes de activar avisos. El rol de servidor requiere acceso a las tablas y mantiene las vistas por personal autorizado o membresía activa.
- Configurar `RESEND_INBOX_API_KEY` con permiso Full access de Resend para listar y consultar recibidos. Usar una clave dedicada en el servidor y conservar la clave de la integración saliente por separado. Configurar `USERS_INBOX_ADDRESSES` con las direcciones de entrada autorizadas separadas por comas. Validar la recepción con un dominio de entrada ya verificado o un reenvío.
- Configurar `RESEND_INBOX_WEBHOOK_SECRET` para el webhook `/api/workspace/resend` y suscribir el evento `email.received`. Confirmar que dos entregas del mismo evento crean un solo aviso.
- Generar un par VAPID P-256 distinto por entorno. Configurar `USERS_VAPID_PUBLIC_KEY` como la clave pública sin comprimir y `USERS_VAPID_PRIVATE_KEY` como el escalar JWK `d`. Ambos valores usan base64url. La rotación requiere volver a suscribir los dispositivos.
- Probar desde las versiones instaladas en iOS y Android. Verificar apertura de una notificación con la app cerrada, acceso después de reabrir y renovar un token, revocación, cierre de sesión de un solo dispositivo y entrada con dos organizaciones distintas.
- Mantener los permisos de producción y los secretos fuera del código. Las notificaciones de teléfono usan un texto genérico. Los asuntos, documentos y detalles se consultan después de iniciar sesión.

## Criterios de piloto

- Abrir **Hoy** y completar una tarea en menos de 30 segundos desde el teléfono.
- Confirmar que un correo real llega a **Bandeja** y que el toque abre **Avisos** dentro de la app.
- Comprobar que el cliente pueda encontrar su siguiente hito, abrir un entregable y crear una solicitud.
- Verificar que otro cliente sin membresía activa reciba una respuesta de acceso denegado y que sus avisos excluyan los de la organización.
- Probar sesión de inicio, cierre de app, reapertura al día siguiente y cierre de sesión independiente en dos dispositivos.
- Integrar el flujo de expedientes verificables al hacerse disponible su rama en producción.

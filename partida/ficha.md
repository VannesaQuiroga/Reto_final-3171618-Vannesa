# Ficha de misión — Empresa de seguridad privada

| Dato | Valor |
|---|---|
| Dominio | Empresa de seguridad privada |
| Identificador (slug) | `empresa-de-seguridad` |
| Base de datos | `empresa_de_seguridad` |
| Usuario dueño de la base | `empresa_de_seguridad_app` |
| Contraseña de la base | está en `compose.yaml` (misión 6: sácala de ahí) |
| Tu app a través del proxy | http://empresa-de-seguridad.localhost:8517 |
| Marcador web | http://marcador.localhost:8517 |
| Registro de imágenes | `localhost:9517` |
| Rol de respaldo (misión 6) | `respaldo_empresa_de_seguridad` |
| Repositorio restic (misión 6) | `respaldos/restic` (contraseña: `RESTIC_PASSWORD` en `.env`) |
| Rotación de logs (misión 8) | `max-size: 5m`, `max-file: 5` |
| Incidente del runbook (misión 8) | el proxy devuelve 502 Bad Gateway |

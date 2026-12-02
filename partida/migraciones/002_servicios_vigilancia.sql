-- Servicios ficticios para la operación de una empresa de seguridad privada.

CREATE TABLE servicios_vigilancia (
    id              SERIAL PRIMARY KEY,
    codigo_servicio VARCHAR(20)  NOT NULL UNIQUE,
    tipo_servicio   VARCHAR(60)  NOT NULL,
    nivel_riesgo    VARCHAR(20)  NOT NULL,
    fecha_inicio    DATE         NOT NULL,
    estado          VARCHAR(20)  NOT NULL
);

INSERT INTO servicios_vigilancia
    (codigo_servicio, tipo_servicio, nivel_riesgo, fecha_inicio, estado)
VALUES
    ('SEG-FIC-001', 'Vigilancia de edificio ficticio Boreal', 'medio', '2026-01-10', 'activo'),
    ('SEG-FIC-002', 'Control de acceso de complejo Nébula', 'bajo', '2026-02-01', 'activo'),
    ('SEG-FIC-003', 'Ronda perimetral de recinto Prisma', 'alto', '2026-03-15', 'activo'),
    ('SEG-FIC-004', 'Monitoreo de parque ficticio Ámbar', 'medio', '2026-04-20', 'programado'),
    ('SEG-FIC-005', 'Protección de centro logístico Delta', 'alto', '2026-05-05', 'programado');

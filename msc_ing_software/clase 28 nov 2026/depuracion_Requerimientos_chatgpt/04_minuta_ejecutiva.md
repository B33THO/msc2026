# Minuta ejecutiva del sistema de gestión para ópticas

## Datos del levantamiento

| Dato | Valor | Origen |
|---|---|---|
| Proyecto | Sistema de gestión para ópticas | `01_analisis_inicial.md`, título y §1 |
| Institución o nombre de la óptica piloto | No indicado | `01_analisis_inicial.md`, §3 |
| Participantes, roles en el levantamiento, fecha y duración | No indicado | Fuentes documentales disponibles |

## Justificación

- La operación usa hojas de cálculo y WhatsApp. El análisis reporta problemas de seguridad, disponibilidad e integridad de los datos y describe acceso de empleados a todo el Excel de su óptica. `01_analisis_inicial.md`, §§1–3.
- Los pagos parciales se controlan con presupuestos, notas y recibos impresos. El inventario se repone al advertir huecos en el anaquel. `01_analisis_inicial.md`, §§2, 7.1 y 8.

## Objetivos del sistema

1. Gestionar la atención desde la cita, cuando corresponda, hasta la consulta, el expediente y la receta. `03_flujos_reglas.md`, §§1–5.
2. Registrar ventas, anticipos, abonos, entregas, liquidaciones y operaciones de caja con folios e historial. `03_flujos_reglas.md`, §§6, 9–10 y 12–13.
3. Dar seguimiento a pedidos, garantías, rehechuras, compras, pagos y devoluciones al laboratorio. `03_flujos_reglas.md`, §§7–9 y 14.
4. Controlar productos, precios, costos y existencias por sucursal y lote. `03_flujos_reglas.md`, §§11 y 15.
5. Preparar avisos al paciente para que recepción pueda enviarlos por WhatsApp. `03_flujos_reglas.md`, §16.
6. Proteger los expedientes y los datos de cada óptica con consentimiento, controles de acceso, bitácoras y respaldos. Dar al dueño visibilidad consolidada de sus sucursales. `01_analisis_inicial.md`, §§9.1–9.2 y 11. `03_flujos_reglas.md`, §§3 y 17.
7. Administrar el alta, las suscripciones y el estado de las ópticas desde el panel de la plataforma. `03_flujos_reglas.md`, §18.

## Roles y permisos

| Rol | Responsabilidades y alcance de acceso | Origen |
|---|---|---|
| Dueño | Tiene todos los permisos de su óptica. Su rol es inmodificable y siempre debe haber al menos un dueño. Puede ajustar permisos, crear roles, administrar personal y sucursales, revisar cortes y consultar los datos consolidados o por sucursal. Puede unir pacientes y realizar operaciones reservadas por defecto, como ajustes y conteos o compras, pagos y devoluciones al laboratorio. Para figurar en agenda necesita además un rol de atención de consultas. | `01_analisis_inicial.md`, §3.1. `03_flujos_reglas.md`, §§2–3, 12.6, 17 y 18.1. |
| Optometrista | Por defecto, ve la agenda, consulta y edita datos personales, crea y corrige consultas y crea recetas. Puede ver y subir archivos del expediente y ver ventas, cuentas por cobrar, pedidos e inventario. Los demás permisos se rigen por la configuración de la óptica. | `01_analisis_inicial.md`, §3.1. `03_flujos_reglas.md`, §§4–5 y 17.2. |
| Recepción | Por defecto, gestiona agenda, ve y edita datos personales, ve e imprime recetas, crea, cobra y cancela ventas, cambia precios, aplica descuentos, gestiona devoluciones del paciente y pedidos, abre y corta caja, ve inventario, vende y traspasa, y envía avisos. Carece de acceso a consultas y archivos del expediente con los permisos por defecto. | `01_analisis_inicial.md`, §3.1. `03_flujos_reglas.md`, §§1 y 17.2. |
| Administrador del sistema | Gestiona ópticas, planes, cobros, estados y activación o recuperación del acceso del dueño desde el panel de plataforma. Carece de acceso a los datos de las ópticas y a las contraseñas de los usuarios. | `01_analisis_inicial.md`, §§3.1 y 9.1. `03_flujos_reglas.md`, §§17.1 y 18. |
| Paciente y responsable | El paciente recibe atención, puede comprar, abonar y decidir si recibe avisos. Acepta el aviso de privacidad o lo revoca. Si es menor, su responsable acepta el aviso. El responsable también puede ser el contacto para el cobro, que queda a nombre del paciente. Acceso al sistema no indicado. | `03_flujos_reglas.md`, §§3, 9–10 y 16.4. |
| Laboratorio | Fabrica y monta lentes, provee armazones y accesorios, y emite ticket o factura. Puede aceptar devoluciones con nota de crédito o reposición. Acceso al sistema no indicado. | `01_analisis_inicial.md`, §5. `03_flujos_reglas.md`, §§7–8 y 14.5. |
| Contador | Emite el CFDI a partir del ticket y es la persona con quien se debe confirmar la tasa de IVA por tipo de producto o servicio. Acceso al sistema no indicado. | `01_analisis_inicial.md`, §§7.2 y 10.1. `03_flujos_reglas.md`, §§11.6 y 19, punto 4. |

## Alcance documentado

- Los flujos de la v1 describen la operación clínica y comercial, el laboratorio, el inventario, los avisos manuales por WhatsApp y un panel mínimo de plataforma. La facturación integrada, el módulo completo de gastos, el envío automático de avisos y los límites de los planes se dejan para después. `01_analisis_inicial.md`, §§7.2 y 13. `03_flujos_reglas.md`, §§1–18, en particular §§12.3, 16.1 y 18.3.
- El análisis inicial contempla además reportes, importación desde Excel, personalización visual y exportación al dejar el servicio. Su detalle y su alcance en la v1 requieren confirmación donde la fuente no los concreta. `01_analisis_inicial.md`, §§9.4–9.6 y 12–13. `03_flujos_reglas.md`, introducción y §18.
- El alcance de la v1 y el ejemplo de historia clínica se citan como referencias documentales pendientes de verificación. `01_analisis_inicial.md`, §§4 y 13. `03_flujos_reglas.md`, introducción y §17.4.

## Documentos relacionados

- [Matriz de requerimientos](05_matriz_requerimientos.md)
- [Catálogo de brechas](06_catalogo_brechas.md)

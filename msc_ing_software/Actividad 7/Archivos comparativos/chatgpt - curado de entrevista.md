# Curado de la entrevista — Optibyte (versión B)

**Proyecto:** Optibyte · **Actividad:** 7 · **Versión:** B, v0.1 · **Fecha:** 01/12/2026 · **Estado:** pendiente de validación humana.

**Nota de conservación:** este archivo recoge el curado independiente realizado en ChatGPT antes de la auditoría comparativa con Claude. Se ha trasladado a Markdown; no incorpora las correcciones de la auditoría ni la versión consolidada C.

**Insumos:** `01_entrevista_reconstruida.md`, `03-Procedimiento de Curación de Entrevistas de Requerimientos.docx` y `04-Prompt para curar requerimientos.docx`.

## Metodología y controles

Se aplican las cinco fases del procedimiento del profesor: ingesta y desruidización; inclusión, exclusión y filtrado; clasificación taxonómica y EARS; estructuración modular; y registro de brechas. Se conservan los turnos originales y se distingue la operación actual, las necesidades, los requerimientos derivados, las propuestas del analista y los supuestos pendientes.

| Fuente | Procedencia | Tratamiento |
|---|---|---|
| R | Notas originales | Evidencia documental referenciada. |
| A | Análisis inicial | Información reconstruida; distinguir decisiones del analista. |
| G | Guía de entrevista | Preguntas y supuestos, no respuestas confirmadas. |
| F | Documento de flujos | Evidencia documental referenciada. |
| M | Memoria del analista | Información recordada, pendiente de ratificación. |

No se verificaron directamente los documentos originales R, A, G y F.

## 0. Datos de la entrevista

| Dato | Información |
|---|---|
| Proyecto | Sistema de gestión para ópticas. |
| Organización | Óptica piloto. |
| Nombre del sistema | Optibyte, según el contexto del proyecto. |
| Analista | Alberto. |
| Interesados | Dueño, optometrista y personal de la óptica. |
| Sesiones | 3 |
| Turnos identificados | 68 |
| Primera sesión | 04/09/2026 |
| Segunda sesión | Entre el 04/09 y el 27/09 de 2026. Fecha exacta no indicada. |
| Tercera sesión | 08/10/2026, 21:00 |
| Duración | No indicada. |
| Tipo de evidencia | Reconstrucción documental y respuestas recordadas. |
| Validación del interesado | Pendiente. |

Existe una inconsistencia en el registro de participantes: la cronología general indica que los asistentes de la tercera sesión no quedaron registrados, mientras que su sección específica identifica al dueño-optometrista como asistente. Se conserva como brecha documental.

## 1. Transcripción curada por módulos

Se organiza la entrevista en nueve módulos operativos. Los identificadores originales se conservan. En los fragmentos de la primera sesión no se inventan preguntas del analista: la fuente contiene notas narrativas, no un diálogo registrado.

### M01 — Contexto, organización y alcance

| Turno | Intervención curada |
|---|---|
| T01 | Interesado: la operación se realiza mediante hojas de cálculo y WhatsApp. Se identifican problemas de seguridad, disponibilidad e integridad de los datos, así como procesos manuales susceptibles de optimización. |
| T02 | Interesado: la óptica ofrece examen de refracción, diagnóstico y venta de lentes, micas y accesorios. |
| T03 | Interesado: la óptica piloto cuenta con un dueño administrador y dos secretarias. |
| T04 | Interesado: la administración utiliza un archivo Excel por sucursal y un tercer archivo que concentra la información de ambas. |
| T07 | Interesado: las funciones principales son la atención a pacientes y el registro de entregas, cobros y ventas. |
| T19 | Interesado: se necesita un sistema que conecte los módulos operativos y permita implementar procesos que actualmente no se gestionan adecuadamente, como el inventario. |
| T20 | Interesado: se contempla ofrecer el sistema a otras ópticas mediante una renta mensual. |
| T23 | Analista: ¿los pacientes y las ventas se comparten entre sucursales? Interesado: actualmente los pacientes y las finanzas se mantienen separados, con un archivo general que los concentra. |
| T59 | Analista: ¿cada sucursal maneja sus propios pacientes? Interesado: sí, en la óptica piloto. |

**Decisiones pendientes:** alcance comercial del modelo SaaS, separación o intercambio de información entre sucursales, infraestructura y migración.

La configuración del intercambio de pacientes entre sucursales es una propuesta del analista, no una decisión aprobada por el interesado.

### M02 — Pacientes y citas

| Turno | Intervención curada |
|---|---|
| T06 | Interesado: la atención comienza con preguntas generales, continúa con el registro del cliente, el examen y la venta. |
| T11 | Interesado: del paciente se registra nombre, teléfono, correo, fecha de nacimiento, sexo y dirección. La dirección es opcional. |
| T46 | Analista: ¿se registra el sexo y la dirección? Interesado: sí; la dirección es opcional. |
| T58 | Analista: ¿se atienden pacientes sin cita? Interesado: sí. |

**Decisiones pendientes:** atención de menores, datos del tutor, numeración de expedientes, migración de pacientes y reglas de gestión de duplicados.

### M03 — Consulta clínica y expediente

| Turno | Intervención curada |
|---|---|
| T09 | Interesado: el expediente debe registrar fecha, síntomas, enfermedades, antecedentes heredofamiliares, graduación, observaciones y análisis preliminar. |
| T22 | Analista: ¿quién realiza el examen de refracción? Interesado: el optometrista realiza la revisión, el diagnóstico y las recetas. |
| T25 | Analista: ¿qué valores se registran por cada ojo? Interesado: el ejemplo de historia clínica incluye graduación anterior, queratometría, retinoscopia, agudeza visual y graduación final. |
| T26 | Interesado: la historia clínica incluye información personal, actividades, hábitos, antecedentes visuales, síntomas, diagnóstico, herencia familiar, anexos oculares, pruebas preliminares y prescripción. En el mismo documento se registra información comercial. |
| T41 | Analista: ¿quién es el optometrista? Interesado: en la óptica piloto, el dueño también desempeña esta función. |
| T45 | Analista: ¿qué campos de la historia clínica deben eliminarse o incorporarse? Interesado: se conservan los campos del ejemplo digitalizado. |

La información de graduación final incluye esfera, cilindro, eje, ADD, altura y DIP. La agudeza visual se registra con y sin corrección, estenopeico y final, por O.D., O.I. y A.O.

**Decisiones pendientes:** corrección de consultas terminadas, separación de los roles de dueño y optometrista, y verificación de todos los campos del formato clínico original.

### M04 — Recetas y prescripciones

| Turno | Intervención curada |
|---|---|
| T10 | Interesado: después de la consulta se emite una receta, se imprime y se envía al laboratorio. |
| T27 | Analista: ¿qué información contiene la receta? Interesado: paciente, fecha, DIP, altura, esfera, cilindro, eje y adición por ojo. Esfera y cilindro son independientes; el eje se registra únicamente cuando existe cilindro. |
| T40 | Analista: ¿qué significa Rx-Paciente? Interesado: corresponde al nombre del paciente, que ya se encuentra en el encabezado, por lo que se omite. |
| T42 | Analista: ¿se generan graduaciones diferentes según el uso de los lentes? Interesado: la pregunta no quedó clara. Los ejemplos mostrados corresponden a recetas para fabricar lentes. |
| T43 | Analista: ¿la receta debe incluir la cédula profesional del optometrista? Interesado: por ahora no. |
| T44 | Analista: ¿la recomendación del lente se imprime en la receta? Interesado: falta confirmarlo. |

**Decisiones pendientes:** recetas múltiples, material del lente, tratamientos, formato impreso y eventual necesidad de incluir la cédula profesional.

### M05 — Productos, inventario y precios

| Turno | Intervención curada |
|---|---|
| T14 | Interesado: el inventario actual se controla mediante cantidades compradas y vendidas, sin distinguir adecuadamente marcas, materiales ni costos de los armazones. |
| T15 | Interesado: el costo de los armazones varía según marca, bisagra, material y color. El tamaño de los componentes no modifica el costo. |
| T28 | Analista: ¿qué atributos afectan el precio de las micas? Interesado: material, tipo y tratamiento. |
| T30 | Analista: ¿con qué frecuencia se revisa el inventario? Interesado: se resurte cuando se detectan espacios vacíos en el anaquel. |
| T47 | Analista: ¿existe una fórmula para calcular el precio de las micas? Interesado: no; el dueño conoce el costo y agrega una cantidad variable según el cliente. |
| T48 | Analista: ¿existen reglas para fijar el precio de los armazones? Interesado: el precio se establece a criterio del dueño y puede variar entre clientes para el mismo producto. |
| T49 | Analista: ¿quién puede aplicar descuentos? Interesado: actualmente el dueño determina el precio según el cliente. |
| T63 | Analista: ¿cada combinación de modelo y color representa un producto distinto? Interesado: sí, considerando también el material. |
| T64 | Analista: ¿quién realiza los ajustes y conteos del inventario? Interesado: actualmente no existe un inventario formal; las necesidades de resurtido se detectan mediante inspección física. |

**Decisiones pendientes:** modelo de precios, descuentos, permisos, variantes de productos, conteos físicos, mermas, traspasos y ventas sin existencias.

La propuesta de conservar costo, precio de venta y descuento es razonable y compatible con el prototipo, pero todavía no representa una política comercial completamente validada.

### M06 — Ventas, cobros, caja y facturación

| Turno | Intervención curada |
|---|---|
| T12 | Interesado: las ventas registran importe total, anticipo, saldo restante, productos y fecha. |
| T13 | Interesado: se aceptan pagos parciales. De cada pago se requiere fecha, monto, paciente y venta correspondiente. |
| T16 | Interesado: la óptica emite facturas a los pacientes. |
| T24 | Analista: ¿se entregan comprobantes de pagos parciales? Interesado: sí, mediante notas y recibos de dinero foliados. |
| T29 | Analista: ¿qué conceptos se cobran por separado? Interesado: armazón, lente y mica. La consulta no se cobra cuando el paciente compra los lentes, pero debe existir la opción de cobrarla. |
| T37 | Analista: ¿cómo se factura actualmente? Interesado: se envía el ticket al contador, quien realiza la facturación. |
| T39 | Analista: ¿cómo se controla el adeudo del paciente? Interesado: mediante el presupuesto de la historia clínica y los comprobantes impresos. |
| T50 | Analista: ¿quién realiza las ventas y existen comisiones? Interesado: el dueño realiza consultas y ventas. Las recepcionistas y el dueño reciben pagos y entregan lentes. Las comisiones no se definieron. |
| T51 | Analista: ¿qué formas de pago se aceptan? Interesado: efectivo, tarjeta y transferencia. |
| T52 | Analista: ¿cómo se realiza el corte de caja? Interesado: el dueño lo realiza una vez al día, comparando el dinero con el registro de Excel. |
| T60 | Analista: ¿se cobra la consulta y se bonifica cuando se compran lentes? Interesado: la consulta no se cobra si el paciente compra los lentes. |
| T62 | Analista: ¿existe una caja por sucursal y se cancelan los recibos únicamente antes del corte? Interesado: existe una caja por sucursal. La cancelación de recibos no quedó confirmada. |

**Decisiones pendientes:** comisiones, anticipos mínimos, saldo a favor, cancelaciones, devoluciones, movimientos adicionales de efectivo y cambios a ventas.

No se considera confirmado el fondo inicial de caja ni la existencia de permisos específicos para modificar recibos.

### M07 — Laboratorios, compras y pedidos

| Turno | Intervención curada |
|---|---|
| T08 | Interesado: el laboratorio actúa como proveedor de micas, armazones y accesorios. |
| T31 | Analista: ¿el laboratorio tiene catálogo de productos? Interesado: no. |
| T32 | Analista: ¿se puede comprar a crédito? Interesado: sí. |
| T33 | Analista: ¿qué documentos entrega el laboratorio? Interesado: ticket o factura. |
| T34 | Analista: ¿cómo se recibe la mercancía? Interesado: se cuentan los productos y se comparan con el ticket o factura. |
| T35 | Analista: ¿qué sucede cuando existe una anomalía? Interesado: el producto se devuelve al proveedor. |
| T36 | Analista: ¿con qué frecuencia cambian los costos? Interesado: aproximadamente cada seis a ocho meses, con variaciones pequeñas. |
| T38 | Analista: ¿qué datos se registran del laboratorio? Interesado: nombre y dirección. |
| T53 | Analista: ¿se aceptan armazones proporcionados por el paciente? Interesado: sí. No quedó definida la responsabilidad por daños. |
| T54 | Analista: ¿con cuántos laboratorios trabajan y cuáles son los plazos de crédito? Interesado: actualmente trabajan con uno. Los plazos no quedaron definidos. |
| T55 | Analista: ¿cómo se envía un pedido? Interesado: los datos necesarios se escriben en un block de recetas que se envía al laboratorio. |

**Decisiones pendientes:** plazos de crédito, notas de crédito, garantías, adaptación de lentes, envío físico de armazones y administración de múltiples laboratorios.

### M08 — Entregas y comunicación

| Turno | Intervención curada |
|---|---|
| T17 | Interesado: las entregas se realizan principalmente en la sucursal, aunque también pueden efectuarse en un punto de encuentro o en el domicilio del paciente. Cuando llega el producto, se revisa el paquete y se notifica al paciente. |
| T18 | Interesado: se requiere un listado de los productos entregados por el laboratorio para evitar la revisión física antes de notificar al paciente. |
| T57 | Analista: ¿qué mensajes se envían por WhatsApp? Interesado: avisos de lentes listos y recordatorios de citas y pagos pendientes. |
| T65 | Analista: ¿los avisos se envían mediante un clic, sin automatización? Interesado: sí. |

**Decisiones pendientes:** periodicidad de recordatorios, identificación del pedido, comprobantes de entrega, productos no recogidos y entrega con saldo pendiente.

### M09 — Seguridad, gobernanza y aceptación

| Turno | Intervención curada |
|---|---|
| T05 | Interesado: las secretarias pueden crear registros y consultar datos en el archivo Excel de su sucursal. Actualmente tienen acceso total a dicho archivo. |
| T56 | Analista: ¿disponen de aviso de privacidad? Interesado: actualmente no cuentan con uno. |
| T61 | Analista: ¿recepción puede consultar el expediente clínico? Interesado: recepción no debe tener acceso al expediente clínico. |
| T66 | Validación recordada del prototipo: se recorrió el alta de pacientes y el aviso de posibles duplicados. Se reportó aprobación sin cambios. |
| T67 | Validación recordada del prototipo: se recorrieron los precios, descuentos con motivo y anticipos. Se reportó aprobación sin cambios. |
| T68 | Validación recordada del prototipo: se recorrieron los abonos, recibos foliados y corte de caja. Se reportó aprobación sin cambios. |

Los recorridos de receta, pedido y recepción requieren una nueva revisión. Cita, consulta y entrega no fueron recorridos.

**Decisiones pendientes:** aviso de privacidad, consentimiento, permisos detallados, auditoría, seguridad, retención de información y criterios de aceptación.

## 2. Minuta ejecutiva

### 2.1 Objetivos del sistema

1. Centralizar y conectar los procesos operativos de la óptica.
2. Mejorar la gestión de pacientes y expedientes clínicos.
3. Facilitar la emisión de recetas y pedidos al laboratorio.
4. Controlar las ventas, anticipos, pagos parciales y saldos pendientes.
5. Mejorar el registro de productos, inventarios y costos.
6. Gestionar compras, recepción de mercancía y devoluciones a proveedores.
7. Facilitar los cortes de caja y la preparación de información para facturación.
8. Gestionar entregas y comunicaciones con pacientes.
9. Mejorar la seguridad, disponibilidad e integridad de los datos.
10. Evaluar la comercialización del sistema para otras ópticas mediante renta mensual.

### 2.2 Roles y permisos

| Rol | Responsabilidades y alcance de acceso |
|---|---|
| Dueño administrador | Administra la óptica, establece precios, realiza ventas, cobros, entregas y cortes de caja. |
| Optometrista | Realiza consultas, revisiones, diagnósticos y recetas. En la piloto también es el dueño. |
| Secretaria / recepcionista | Registra pacientes, recibe pagos y entrega productos. No debe consultar expedientes clínicos. |
| Paciente | Recibe servicios, realiza pagos y recibe productos, recetas o comprobantes. No se confirmó acceso directo al sistema. |
| Laboratorio | Proporciona productos, recibe pedidos, entrega mercancía y recibe devoluciones. No se confirmó acceso directo al sistema. |
| Contador | Recibe tickets y realiza la facturación. Su acceso al sistema no está definido. |
| Analista | Levanta requerimientos, propone soluciones y documenta las decisiones pendientes. No constituye necesariamente un rol operativo del software. |

**Observación:** las responsabilidades actuales de las personas no equivalen automáticamente a permisos definitivos de la aplicación.

## 3. Matriz de requerimientos

Esta matriz constituye una nueva derivación de los turnos de la entrevista. Los requerimientos son candidatos para validación, no una especificación aprobada.

### 3.1 Requerimientos de usuario (RU)

| ID | Título | Enunciado | Módulo | Turnos | Brecha |
|---|---|---|---|---|---|
| RU-01 | Centralización | El dueño necesita integrar los procesos de la óptica para reducir la dependencia de archivos separados. | M01 | T01,T04,T19 | CLAR-01 |
| RU-02 | Sucursales | El dueño necesita consultar la información de sus sucursales para administrar su operación. | M01 | T04,T23,T59 | CLAR-02 |
| RU-03 | Comercialización | El dueño necesita evaluar la oferta del sistema a otras ópticas mediante renta mensual. | M01 | T20 | CLAR-01 |
| RU-04 | Registro de pacientes | El personal necesita registrar pacientes para identificarlos durante su atención. | M02 | T06,T11,T46 | CLAR-03 |
| RU-05 | Duplicados | El personal necesita identificar posibles registros duplicados para evitar repetir pacientes. | M02 | T66 | CLAR-05 |
| RU-06 | Atención sin cita | El personal necesita atender pacientes sin cita previa para mantener el flujo de atención. | M02 | T58 | CLAR-06 |
| RU-07 | Expediente clínico | El optometrista necesita registrar la información clínica para documentar la atención del paciente. | M03 | T09,T25,T26,T45 | CLAR-07 |
| RU-08 | Exámenes | El optometrista necesita registrar los resultados de las pruebas visuales para documentar la revisión y el diagnóstico. | M03 | T22,T25 | CLAR-07 |
| RU-09 | Recetas | El optometrista necesita emitir recetas para comunicar la prescripción al laboratorio. | M04 | T10,T27,T40 | CLAR-09,10 |
| RU-10 | Inventario | El dueño necesita controlar las existencias para conocer los productos disponibles y las necesidades de resurtido. | M05 | T14,T19,T30,T64 | CLAR-14 |
| RU-11 | Identificación de productos | El dueño necesita distinguir las variantes de armazones y micas para administrar sus costos y precios. | M05 | T14,T15,T28,T63 | CLAR-12 |
| RU-12 | Precios | El dueño necesita determinar los precios de venta para conservar la flexibilidad comercial. | M05 | T47,T48,T49,T67 | CLAR-15 |
| RU-13 | Ventas | El dueño necesita registrar las ventas para controlar los productos vendidos y los importes correspondientes. | M06 | T12,T29,T50 | CLAR-19 |
| RU-14 | Cobros | El personal autorizado necesita registrar los pagos para controlar los adeudos de los pacientes. | M06 | T13,T24,T39,T51 | CLAR-21 |
| RU-15 | Caja | El dueño necesita realizar cortes de caja para conciliar los cobros con el dinero recibido. | M06 | T52,T62,T68 | CLAR-25 |
| RU-16 | Facturación | El contador necesita recibir información de las ventas para realizar la facturación solicitada. | M06 | T16,T37 | CLAR-27 |
| RU-17 | Proveedores | El dueño necesita registrar los laboratorios para identificar a sus proveedores. | M07 | T08,T38,T54 | CLAR-28 |
| RU-18 | Compras | El dueño necesita registrar las compras al laboratorio para controlar las operaciones de contado y crédito. | M07 | T32,T33 | CLAR-29 |
| RU-19 | Recepción | El personal necesita comprobar la mercancía recibida para detectar diferencias respecto al ticket o factura. | M07 | T34,T35 | CLAR-30 |
| RU-20 | Pedidos | El optometrista necesita comunicar los datos del pedido al laboratorio para solicitar la fabricación de lentes. | M07 | T10,T53,T55 | CLAR-32 |
| RU-21 | Entregas | El personal necesita identificar los pedidos disponibles y registrar su entrega para atender al paciente. | M08 | T07,T17,T18 | CLAR-35 |
| RU-22 | Comunicación | El personal necesita enviar avisos a los pacientes para informarles sobre lentes listos, citas y pagos. | M08 | T57,T65 | CLAR-36 |
| RU-23 | Seguridad | El dueño necesita proteger la información de la óptica para mejorar su seguridad, disponibilidad e integridad. | M09 | T01,T05 | CLAR-38,39,40 |
| RU-24 | Privacidad clínica | El optometrista necesita restringir el acceso a los expedientes para proteger la información clínica. | M09 | T09,T61 | CLAR-37,38 |

### 3.2 Requerimientos funcionales del sistema (RS-RF)

Los siguientes enunciados aplican los patrones EARS ubicuo, por evento y opcional, según corresponda.

| ID | Título | Enunciado | Módulo | Turnos | Brecha |
|---|---|---|---|---|---|
| RS-RF-01 | Sucursales | El sistema debe identificar las sucursales de la óptica. | M01 | T04,T23 | — |
| RS-RF-02 | Consolidación | El sistema debe permitir consultar información consolidada de las sucursales. | M01 | T04 | CLAR-02 |
| RS-RF-03 | Separación | El sistema debe mantener separados los registros de pacientes y finanzas de cada sucursal de la piloto. | M01 | T23,T59 | CLAR-02 |
| RS-RF-04 | Pacientes | El sistema debe permitir registrar pacientes. | M02 | T06,T11 | — |
| RS-RF-05 | Datos personales | El sistema debe registrar nombre, teléfono, correo, fecha de nacimiento y sexo del paciente. | M02 | T11,T46 | CLAR-03 |
| RS-RF-06 | Dirección | El sistema debe permitir registrar opcionalmente la dirección del paciente. | M02 | T11,T46 | — |
| RS-RF-07 | Duplicados | CUANDO se identifique un posible paciente duplicado, el sistema debe mostrar un aviso. | M02 | T66 | CLAR-05 |
| RS-RF-08 | Atención directa | El sistema debe permitir registrar la atención de pacientes sin cita previa. | M02 | T58 | CLAR-06 |
| RS-RF-09 | Expediente | El sistema debe mantener un expediente asociado al paciente. | M03 | T09 | CLAR-07 |
| RS-RF-10 | Consultas | El sistema debe permitir al optometrista registrar consultas. | M03 | T09,T22 | CLAR-08 |
| RS-RF-11 | Datos clínicos | El sistema debe registrar fecha, síntomas, enfermedades, antecedentes heredofamiliares, observaciones y análisis preliminar. | M03 | T09 | — |
| RS-RF-12 | Hábitos y antecedentes | El sistema debe registrar la información complementaria, hábitos y antecedentes visuales del paciente. | M03 | T26 | CLAR-07 |
| RS-RF-13 | Evaluación ocular | El sistema debe registrar los anexos oculares y pruebas preliminares indicados en la historia clínica. | M03 | T26 | CLAR-07 |
| RS-RF-14 | Graduación anterior | El sistema debe permitir registrar la graduación anterior del paciente. | M03 | T25 | — |
| RS-RF-15 | Queratometría | El sistema debe permitir registrar los resultados de queratometría. | M03 | T25 | — |
| RS-RF-16 | Retinoscopia | El sistema debe permitir registrar los resultados de retinoscopia. | M03 | T25 | — |
| RS-RF-17 | Agudeza visual | El sistema debe registrar las mediciones indicadas para O.D., O.I. y A.O., con y sin corrección, estenopeico y final. | M03 | T25 | — |
| RS-RF-18 | Graduación final | El sistema debe registrar esfera, cilindro, eje, ADD, altura y DIP de la graduación final. | M03 | T25 | — |
| RS-RF-19 | Diagnóstico | El sistema debe permitir registrar el diagnóstico del optometrista. | M03 | T22,T26 | — |
| RS-RF-20 | Emisión de receta | El sistema debe permitir emitir e imprimir recetas para el laboratorio. | M04 | T10,T22 | CLAR-09 |
| RS-RF-21 | Encabezado | El sistema debe incluir el nombre del paciente y la fecha en la receta. | M04 | T27,T40 | — |
| RS-RF-22 | Prescripción | El sistema debe incluir DIP, altura, esfera, cilindro, eje y adición según el formato de receta. | M04 | T27 | CLAR-09 |
| RS-RF-23 | Eje | DONDE exista cilindro, el sistema debe permitir registrar el eje correspondiente; en caso contrario, debe omitirlo. | M04 | T27 | — |
| RS-RF-24 | Independencia | El sistema debe permitir registrar independientemente los valores de esfera y cilindro. | M04 | T27 | — |
| RS-RF-25 | Rx-Paciente | El sistema debe omitir el campo redundante Rx-Paciente cuando el nombre figure en el encabezado. | M04 | T40 | — |
| RS-RF-26 | Catálogo | El sistema debe permitir registrar armazones, micas y accesorios. | M05 | T02,T08,T14 | CLAR-12 |
| RS-RF-27 | Armazones | El sistema debe distinguir los armazones mediante modelo, marca, material, color y atributos relevantes. | M05 | T15,T63 | CLAR-12 |
| RS-RF-28 | Micas | El sistema debe permitir identificar material, tipo y tratamiento de las micas. | M05 | T28 | CLAR-13 |
| RS-RF-29 | Existencias | El sistema debe permitir consultar las cantidades de productos disponibles. | M05 | T14,T19,T30 | CLAR-14 |
| RS-RF-30 | Compras de inventario | El sistema debe registrar las cantidades de productos adquiridos para su control de existencias. | M05 | T14 | CLAR-14 |
| RS-RF-31 | Ventas de inventario | El sistema debe registrar las cantidades de productos vendidos para su control de existencias. | M05 | T14 | CLAR-14 |
| RS-RF-32 | Costos | El sistema debe permitir registrar los costos de los productos. | M05 | T14,T15,T47 | CLAR-15 |
| RS-RF-33 | Precios | El sistema debe permitir establecer el precio de venta de un producto. | M05 | T47,T48 | CLAR-15 |
| RS-RF-34 | Precio negociado | El sistema debe permitir representar precios de venta negociados con los pacientes. | M05 | T47,T48,T49 | CLAR-15 |
| RS-RF-35 | Descuento | CUANDO se aplique un descuento en una venta, el sistema debe permitir registrar su motivo. | M05 | T67 | CLAR-15 |
| RS-RF-36 | Registro de venta | El sistema debe permitir registrar ventas asociadas al paciente. | M06 | T12,T13,T39 | — |
| RS-RF-37 | Datos de venta | El sistema debe registrar fecha, productos, importe total, anticipo y saldo restante. | M06 | T12 | — |
| RS-RF-38 | Conceptos de cobro | El sistema debe permitir registrar por separado los conceptos de armazón, lente y mica. | M06 | T29 | CLAR-13 |
| RS-RF-39 | Cobro de consulta | El sistema debe permitir incluir el cobro de la consulta. | M06 | T29 | CLAR-18 |
| RS-RF-40 | Consulta con compra | DONDE el paciente compre lentes conforme a la política de la piloto, el sistema debe permitir no cobrar la consulta. | M06 | T29,T60 | CLAR-18 |
| RS-RF-41 | Anticipos | El sistema debe permitir registrar anticipos aplicados a una venta. | M06 | T12,T67 | CLAR-22 |
| RS-RF-42 | Abonos | El sistema debe permitir registrar pagos parciales. | M06 | T13,T68 | CLAR-21 |
| RS-RF-43 | Datos de pago | El sistema debe registrar fecha, monto, paciente y venta correspondiente a cada pago. | M06 | T13 | CLAR-21 |
| RS-RF-44 | Saldo pendiente | CUANDO se registre un pago aplicado a una venta, el sistema debe reflejar el saldo pendiente correspondiente. | M06 | T12,T13,T39 | CLAR-21 |
| RS-RF-45 | Recibos | CUANDO se registre un abono, el sistema debe permitir emitir un recibo foliado. | M06 | T24,T68 | CLAR-26 |
| RS-RF-46 | Formas de pago | El sistema debe permitir registrar efectivo, tarjeta y transferencia como formas de pago. | M06 | T51 | CLAR-23 |
| RS-RF-47 | Cajas | El sistema debe identificar una caja por sucursal para la operación de la óptica piloto. | M06 | T62 | CLAR-25 |
| RS-RF-48 | Corte diario | El sistema debe permitir realizar un corte de caja diario. | M06 | T52,T68 | CLAR-25 |
| RS-RF-49 | Conciliación | CUANDO se realice el corte de caja, el sistema debe presentar los registros de cobro para compararlos con el dinero recibido. | M06 | T52 | CLAR-25 |
| RS-RF-50 | Facturación | El sistema debe permitir disponer de la información del ticket que se proporciona al contador. | M06 | T37 | CLAR-27 |
| RS-RF-51 | Laboratorios | El sistema debe permitir registrar los datos del laboratorio. | M07 | T08,T38 | CLAR-28 |
| RS-RF-52 | Datos del laboratorio | El sistema debe registrar nombre y dirección del laboratorio. | M07 | T38 | — |
| RS-RF-53 | Compras | El sistema debe permitir registrar compras al laboratorio. | M07 | T32,T33,T34 | CLAR-29 |
| RS-RF-54 | Compras a crédito | El sistema debe permitir identificar las compras realizadas a crédito. | M07 | T32 | CLAR-29 |
| RS-RF-55 | Comprobante de compra | El sistema debe permitir asociar el ticket o factura correspondiente a una compra. | M07 | T33,T34 | CLAR-29 |
| RS-RF-56 | Recepción | El sistema debe permitir registrar las cantidades de mercancía recibida. | M07 | T34 | CLAR-30 |
| RS-RF-57 | Comparación | CUANDO se reciba mercancía, el sistema debe permitir comparar las cantidades recibidas con el comprobante del proveedor. | M07 | T34 | CLAR-30 |
| RS-RF-58 | Devoluciones | CUANDO se detecte una anomalía en un producto recibido, el sistema debe permitir registrar su devolución al proveedor. | M07 | T35 | CLAR-31 |
| RS-RF-59 | Pedidos | El sistema debe permitir preparar los datos del pedido que se envía al laboratorio. | M07 | T55 | CLAR-32 |
| RS-RF-60 | Armazón del paciente | El sistema debe permitir identificar los pedidos que utilizan un armazón proporcionado por el paciente. | M07 | T53 | CLAR-33 |
| RS-RF-61 | Pedidos recibidos | El sistema debe mostrar un listado de los productos que el laboratorio ha entregado. | M08 | T18 | CLAR-34 |
| RS-RF-62 | Entregas | El sistema debe permitir registrar las entregas de productos al paciente. | M08 | T07,T17 | CLAR-35 |
| RS-RF-63 | Lugar de entrega | El sistema debe permitir identificar si la entrega se realiza en sucursal, domicilio o punto de encuentro. | M08 | T17 | CLAR-35 |
| RS-RF-64 | Aviso de lentes listos | El sistema debe permitir preparar un aviso de lentes listos para el paciente. | M08 | T57,T65 | CLAR-36 |
| RS-RF-65 | Recordatorio de cita | El sistema debe permitir preparar recordatorios de citas. | M08 | T57,T65 | CLAR-06,36 |
| RS-RF-66 | Recordatorio de pago | El sistema debe permitir preparar recordatorios de pagos pendientes. | M08 | T57,T65 | CLAR-36 |
| RS-RF-67 | WhatsApp | El sistema debe permitir iniciar manualmente el envío de los avisos mediante WhatsApp. | M08 | T65 | CLAR-36 |
| RS-RF-68 | Restricción clínica | El sistema debe impedir al personal de recepción consultar el expediente clínico. | M09 | T61 | CLAR-38 |

### 3.3 Requerimientos no funcionales del sistema (RS-RNF)

| ID | Título | Enunciado | Módulo | Turnos | Brecha |
|---|---|---|---|---|---|
| RS-RNF-01 | Confidencialidad clínica | El sistema debe restringir el acceso a información clínica del paciente, impidiendo su consulta por el personal de recepción durante la operación. | M09 | T61 | CLAR-38 |
| RS-RNF-02 | Seguridad | El sistema debe proteger la información de la óptica contra accesos no autorizados. Los controles específicos quedan pendientes de definición. | M09 | T01,T05 | CLAR-38 |
| RS-RNF-03 | Disponibilidad | El sistema debe proporcionar disponibilidad adecuada de los registros durante la operación de la óptica. El objetivo cuantitativo no está definido. | M09 | T01 | CLAR-39 |
| RS-RNF-04 | Integridad | El sistema debe preservar la integridad de los datos durante su almacenamiento y modificación. Los mecanismos y criterios de comprobación quedan pendientes. | M09 | T01 | CLAR-40 |

**Observación técnica:** RS-RF-68 y RS-RNF-01 tienen una relación deliberada. El primero describe el comportamiento del control de acceso y el segundo la restricción de confidencialidad que debe satisfacer. En la comparación posterior evaluaremos si conviene mantener ambos o vincularlos mediante una política de seguridad común.

No se agregaron métricas de rendimiento, disponibilidad, retención ni seguridad que no estén determinadas en la entrevista.

Las referencias a NOM-004-SSA3-2012 y LFPDPPP, así como las propuestas de auditoría, autenticación de dos factores y arquitectura multiempresa, se conservan como antecedentes del analista. No se presentan como obligaciones verificadas ni como declaraciones del cliente.

## 4. Catálogo de brechas

Todos los registros de esta sección tienen el estado **NEEDS CLARIFICATION**. Cuando la entrevista no presenta alternativas explícitas, se indica que no están definidas. No se generan respuestas por el interesado.

| Código | Ambigüedad | Opciones planteadas | Impacto | Pregunta de seguimiento |
|---|---|---|---|---|
| CLAR-01 | Alcance SaaS | Renta mensual; detalles no definidos. | Arquitectura y alcance comercial. | ¿Qué características requiere la comercialización a otras ópticas? |
| CLAR-02 | Pacientes entre sucursales | Separados en la piloto; intercambio configurable propuesto por el analista. | Modelo de datos y permisos. | ¿Se permitirá compartir pacientes entre sucursales? |
| CLAR-03 | Menores y datos personales | Tutor y obligatoriedad de campos sin definir. | Registro y consentimiento. | ¿Atienden menores y qué información personal es obligatoria? |
| CLAR-04 | Migración y expedientes | Conservar números existentes; datos por definir. | Importación de información. | ¿Cuántos pacientes existen y qué datos deben migrarse? |
| CLAR-05 | Duplicados | Aviso aprobado según memoria; fusión por el dueño como supuesto. | Integridad de expedientes. | ¿Cómo se identifica y quién puede fusionar pacientes duplicados? |
| CLAR-06 | Citas y atención | Atención con cita o sin cita. | Agenda y flujo operativo. | ¿Cómo se gestionan las citas y qué datos se requieren al agendar? |
| CLAR-07 | Historia clínica | Conservar formato de ejemplo. | Modelo clínico y validaciones. | ¿Podemos verificar y aprobar todos los campos del formato original? |
| CLAR-08 | Corrección clínica | Optometrista responsable y dueño, propuesta del analista. | Integridad clínica y autorización. | ¿Quién puede corregir una consulta terminada y bajo qué condiciones? |
| CLAR-09 | Formato de receta | Recomendación impresa o interna; cédula no requerida por ahora. | Diseño y contenido del documento. | ¿Qué datos, material, tratamientos y datos profesionales debe incluir la receta definitiva? |
| CLAR-10 | Recetas múltiples | Una receta o una por cada par de lentes. | Cardinalidad y pedidos. | ¿Cómo se prescriben lentes de lejos, lectura o sol graduados? |
| CLAR-11 | Lentes de contacto | Venta actual o futura, sin confirmar. | Alcance del catálogo. | ¿Venden o planean vender lentes de contacto? |
| CLAR-12 | Variantes de producto | Modelo, color y material; otros atributos de costo. | Identificación de inventario. | ¿Qué atributos distinguen un producto y cómo se identifica físicamente? |
| CLAR-13 | Precio y existencia de micas | Material, tipo, tratamiento y posible efecto de graduación. | Precios y existencias. | ¿La graduación modifica el precio? ¿Las micas se almacenan o se piden? |
| CLAR-14 | Inventario formal | Inspección física actual; nuevo proceso pendiente. | Existencias y movimientos. | ¿Cómo se controlarán mermas, conteos, ajustes y traspasos? |
| CLAR-15 | Política de precios | Precio negociado; costo, precio de lista y descuento como propuesta. | Margen comercial y permisos. | ¿Cómo se definirán los precios y quién podrá modificarlos o aplicar descuentos? |
| CLAR-16 | Precios por sucursal | Iguales o diferentes. | Catálogo comercial. | ¿Cada sucursal manejará sus propios precios? |
| CLAR-17 | Venta sin existencias | Venta por pedido o restricción de existencias. | Control de inventario. | ¿Se permite vender productos que no están disponibles? |
| CLAR-18 | Cobro de consulta | Cobro independiente o bonificación al comprar lentes. | Reglas comerciales. | ¿Cómo se aplicará el cobro en exámenes sin compra, revisiones y recetas externas? |
| CLAR-19 | Presupuesto firmado | Existencia y conservación no confirmadas. | Evidencia de aceptación comercial. | ¿El paciente firma el presupuesto y quién lo conserva? |
| CLAR-20 | Comisiones | No definidas. | Liquidación y reportes. | ¿Se pagan comisiones y cómo se calculan? |
| CLAR-21 | Aplicación de pagos | Pago asociado a una venta; varias ventas sin definir. | Saldos y conciliación. | ¿Un pago puede cubrir varias ventas y se registra quién lo recibe? |
| CLAR-22 | Anticipo mínimo | Cualquier anticipo o importe mínimo. | Autorización del pedido. | ¿Qué anticipo se exige antes de enviar un pedido al laboratorio? |
| CLAR-23 | Saldo a favor | No confirmado. | Modelo financiero. | ¿Se aceptan anticipos o devoluciones aplicables a compras futuras? |
| CLAR-24 | Movimientos de efectivo | Retiros, gastos menores, pagos al laboratorio. | Exactitud de caja. | ¿Qué movimientos adicionales deben registrarse? |
| CLAR-25 | Reglas de caja | Una caja por sucursal y corte diario; fondo inicial sin confirmar. | Apertura, cierre y conciliación. | ¿Cómo se abre la caja, qué se compara y cómo se manejan diferencias? |
| CLAR-26 | Cancelación de recibos | Antes del corte como supuesto; permisos sin definir. | Historial financiero. | ¿Cuándo y quién puede cancelar un recibo? |
| CLAR-27 | Facturación | Facturación por el contador; criterios y datos pendientes. | Intercambio de información fiscal. | ¿Qué datos necesita el contador y cómo se tratan ventas facturadas y cancelaciones? |
| CLAR-28 | Múltiples laboratorios | Uno actualmente; múltiples como propuesta del analista. | Alcance de proveedores. | ¿Se requiere administrar varios laboratorios? |
| CLAR-29 | Crédito y compras | Compras de contado o crédito; plazos pendientes. | Cuentas por pagar. | ¿Cuáles son los plazos, comprobantes y reglas de liquidación? |
| CLAR-30 | Recepción de mercancía | Comparación con ticket o factura. | Control de mercancía recibida. | ¿Quién recibe y cómo se manejan cantidades incorrectas? |
| CLAR-31 | Notas de crédito | Aplicación a compra específica o saldo general. | Devoluciones y cuentas por pagar. | ¿El laboratorio emite notas de crédito y cómo las aplica? |
| CLAR-32 | Pedido al laboratorio | Receta en papel y posible envío de armazones. | Contenido del pedido e inventario. | ¿Qué datos se incluyen y quién proporciona el armazón? |
| CLAR-33 | Armazón del paciente | Se acepta; responsabilidad por daño sin definir. | Garantías y responsabilidad. | ¿Quién responde si se rompe durante el montaje? |
| CLAR-34 | Identificación de pedidos | Procedimiento no definido. | Asociación entre pedido y paciente. | ¿Cómo se identifica el pedido de cada paciente al recibirlo? |
| CLAR-35 | Entregas | Sucursal, domicilio o punto de encuentro; saldo pendiente no resuelto. | Cierre de ventas. | ¿Quién autoriza la entrega con saldo, cómo se acredita y qué pasa si no se recoge? |
| CLAR-36 | Avisos | Lentes listos, citas y pagos; envío manual. | Comunicación y seguimiento. | ¿Qué textos y periodicidad tendrán los recordatorios? |
| CLAR-37 | Privacidad | Aceptación mediante papel o pantalla. | Tratamiento de datos personales. | ¿Quién elaborará el aviso y cómo se registrará su aceptación? |
| CLAR-38 | Permisos y seguridad | Restricción clínica confirmada según memoria; otros controles pendientes. | Autorización y confidencialidad. | ¿Qué permisos tendrá cada rol y qué controles de acceso y auditoría se requieren? |
| CLAR-39 | Disponibilidad e infraestructura | No definidas. | Arquitectura y continuidad operativa. | ¿Qué horario, disponibilidad, volumen y recuperación necesita el sistema? |
| CLAR-40 | Integridad y retención | Bitácora y conservación como propuestas del analista. | Persistencia y trazabilidad. | ¿Qué controles, periodos de conservación y pruebas de integridad se requieren? |
| CLAR-41 | Cambios y devoluciones de ventas | Cancelar partida y agregar otra como supuesto; otras opciones pendientes. | Inventario y finanzas. | ¿Cómo se modifican las ventas y quién registra las devoluciones? |
| CLAR-42 | Garantías y adaptación | Cobertura, plazo y cobro de diferencias pendientes. | Reprocesos y costos. | ¿Qué ocurre si el lente es defectuoso o el paciente no se adapta? |
| CLAR-43 | Tasas de IVA | No definidas. | Información fiscal. | ¿Qué tasa aplica a cada concepto? |
| CLAR-44 | Reportes contables | Ventas, cobros y compras como alternativas. | Reportes y exportación. | ¿Qué reportes necesita el contador y en qué formato? |
| CLAR-45 | Validación del prototipo | Algunos recorridos aprobados según memoria; otros pendientes. | Aceptación del sistema. | ¿Puede el interesado revisar nuevamente los recorridos y confirmar los criterios de aceptación? |
| CLAR-46 | Evidencia de entrevistas | Participantes y respuestas reconstruidos parcialmente. | Confiabilidad documental. | ¿Quién asistió a cada sesión y puede ratificar los fragmentos reconstruidos? |
| CLAR-47 | Reportes operativos | No definidos. | Consultas y toma de decisiones. | ¿Qué reportes necesita el dueño y con qué periodicidad? |
| CLAR-48 | Documentos de referencia | Excel, recetas, expedientes, notas y recibos. | Fidelidad a formatos y campos. | ¿Podemos obtener y revisar ejemplos actualizados, sin datos personales reales innecesarios? |

El catálogo integra las preguntas pendientes de la segunda y tercera sesión, las consultas al contador y las contradicciones de la reconstrucción.

## 5. Registro de exclusiones

Los siguientes elementos se excluyen del corpus de declaraciones operativas del cliente, pero se conservan como contexto o evidencia auxiliar.

| Elemento | Motivo | Tratamiento |
|---|---|---|
| T21 | Acuerdo para proporcionar documentos. No constituye una funcionalidad. | Conservado en CLAR-48. |
| Fórmulas interrogativas repetitivas | No aportan información adicional a la respuesta. | Simplificadas sin cambiar el sentido. |
| Stack tecnológico | Decisión del analista. | Reservado para especificación técnica. |
| React, Vite, Cloudflare, Supabase y Stripe | Selecciones tecnológicas ajenas a las declaraciones del cliente. | No incorporadas como requerimientos del cliente. |
| RLS y 2FA obligatorio | Propuestas técnicas no confirmadas. | Pendientes de evaluación de seguridad. |
| Modo claro y oscuro | No consta como necesidad expresada por el interesado. | Reservado como posible requerimiento de producto. |
| Folios generados automáticamente | El interesado requiere recibos foliados; el mecanismo de generación es una decisión adicional. | Pendiente de especificación. |
| Propuestas legales y de retención | Referencias del analista no verificadas directamente. | Registradas como antecedentes y brechas. |

No se descartan las preguntas sin respuesta: se conservan en el catálogo de brechas.

## 6. Autoverificación

| Criterio | Resultado |
|---|---|
| Se conserva la terminología de la óptica. | Sí |
| Se evita inventar intervenciones del cliente. | Sí |
| Se conservan los identificadores originales. | Sí |
| Se distinguen las decisiones del analista. | Sí |
| Cada requerimiento posee un identificador. | Sí |
| Los requerimientos poseen referencias a turnos. | Sí |
| Los RS-RNF tienen restricciones o brechas asociadas. | Sí |
| Los módulos representan dominios operativos. | Sí |
| Se registran las decisiones abiertas identificadas. | Sí |
| Se verificaron directamente los documentos R, A, G y F. | No |
| Se realizó una auditoría independiente de la matriz generada. | No |
| El interesado validó la nueva curación. | No |

La cobertura numérica de los turnos está completa, considerando T21 en el registro de exclusiones. Aún falta verificar exhaustivamente la cobertura semántica de cada fragmento y los enlaces entre requerimientos, brechas y módulos.

---

## Resultados preliminares de la nueva curación

| Indicador | Resultado |
|---|---:|
| Sesiones analizadas | 3 |
| Turnos rastreados | 68/68 |
| Módulos operativos | 9 |
| Requerimientos de usuario | 24 |
| Requerimientos funcionales del sistema | 68 |
| Requerimientos no funcionales del sistema | 4 |
| **Total de requerimientos candidatos** | **96** |
| Brechas identificadas | 48 |

### Comparación estadística preliminar con la matriz inicial

Esta tabla reproduce la comparación realizada al finalizar la curación B, contra las cifras de la matriz inicial reportadas por Codex, no contra el documento de Claude recibido posteriormente.

| Indicador | Anterior | Nueva | Diferencia |
|---|---:|---:|---:|
| RU | 24 | 24 | 0 |
| RS-RF | 71 | 68 | −3 |
| RS-RNF | 13 | 4 | −9 |
| **Total de requerimientos** | **108** | **96** | **−12** |
| Brechas | 42 | 48 | +6 |

Esta diferencia no demuestra que una versión sea mejor que la otra. El análisis independiente fue parcial en el sentido experimental: no se consultó la matriz anterior, pero sí se conocían previamente sus estadísticas.

### Aplicación de la AI Software Factory

| Técnica | Aplicación |
|---|---|
| Context Engineering | Selección controlada de tres archivos de entrada. |
| Prompt Engineering | Rol especializado, reglas inviolables y contrato de salida. |
| Spec-Driven Development | Transformación de necesidades en especificaciones. |
| Grounding | Referencias a los turnos originales. |
| Prevención de alucinaciones | Identificación explícita de incertidumbres. |
| Trazabilidad | Identificadores T, RU, RS-RF, RS-RNF y CLAR. |
| Evaluación de agentes | Generación alternativa para comparación posterior. |
| Human-in-the-loop | Validación pendiente del analista y del cliente. |

**Punto de control original:** versión B generada sin consultar el código de Optibyte ni modificar los archivos originales. El siguiente paso propuesto fue la auditoría comparativa, requerimiento por requerimiento. No se generó un nuevo backlog ni se modificó Azure Boards.

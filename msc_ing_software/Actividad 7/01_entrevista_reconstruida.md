# Entrevista reconstruida — Óptica piloto

> **Qué es este documento.** Una reconstrucción de las sesiones de levantamiento a partir de las **notas del analista**, no una transcripción literal. El procedimiento de curación acepta como insumo “transcripción **o notas** de la entrevista” (§2), así que éste es el insumo para la Fase 1.
>
> **Regla de la reconstrucción:** cada turno cita su fuente. No se agregó ningún hecho que no esté escrito en ellas. Las preguntas de la sesión 2 son las que el analista preparó; las respuestas se tomaron del análisis inicial, y la asociación pregunta ↔ respuesta la hizo el analista.

## Fuentes

| Clave | Documento | Fecha | Qué contiene |
|-------|-----------|-------|--------------|
| **R** | `Requerimientos.docx` | 04/09/2026 | Notas de la **sesión 1** y la lista de aclaraciones para la sesión 2 |
| **A** | `01_analisis_inicial.md` | 27/09/2026 (primer commit) | Lo que se sabía tras la sesión 2, mezclado con decisiones del analista |
| **G** | `Guia_de_entrevista_Optica_piloto.md` | 08/10/2026 | Guion de la **sesión 3**: 16 pendientes y 13 supuestos por confirmar. Columnas de respuesta vacías |
| **F** | `03_flujos_reglas.md` §19 | 16/10/2026 | Sólo registra resuelto el pendiente 1 (Rx-Paciente) |

## Cronología

```
04 sep   Sesión 1 ── notas (R)
         │  el analista prepara ~90 preguntas de aclaración (R, "Aclaraciones")
  ?      Sesión 2 ── respuestas reflejadas en el análisis inicial (A, 27 sep)
30 sep   Alcance, flujos y reglas, modelo de datos, prototipo
08 oct   Guía de la sesión 3 (G) ── 16 pendientes + 13 supuestos + prueba del prototipo
16 oct   Se resuelve Rx-Paciente (F) ── el resto sigue abierto
```

**Participantes.** Sesión 1: el analista (Alberto) y personal de la óptica; R menciona al “dueño administrador” y dos secretarias, sin precisar quién asistió. Sesiones 2 y 3: no registrado. **Duración** de las sesiones 1 y 2: no registrada.

---

## Sesión 1 — 04/09/2026 (notas)

Las notas son narrativas: no tienen preguntas del analista. Se numeran como fragmentos del interesado.

| Turno | Fragmento | Fuente |
|-------|-----------|--------|
| T01 | Hoy todo el proceso se hace con hojas de cálculo y WhatsApp. Se detectaron problemas de seguridad, disponibilidad e integridad de los datos, y procesos manuales que se pueden optimizar. | R, Introducción |
| T02 | La óptica atiende pacientes con estos servicios: examen de refracción, diagnóstico, venta de lentes, venta de micas y venta de accesorios. | R, Escenario 1 |
| T03 | La óptica piloto tiene 3 personas: el dueño administrador y 2 secretarias. | R |
| T04 | La administración se basa en tres archivos de Excel: uno por cada una de las dos sucursales y un tercero que concentra los otros dos. | R |
| T05 | Las secretarias manipulan el archivo de su sucursal: crean registros y ven los datos. Tienen acceso total al archivo. | R |
| T06 | La atención al cliente sigue este orden: preguntas generales, registro del cliente, examen y venta. | R |
| T07 | Funciones del negocio: atención a pacientes, entregas y su registro, cobros y su registro, ventas y su registro. | R |
| T08 | Un laboratorio funciona como proveedor: surte micas, armazones y accesorios. | R |
| T09 | Lo central es el control de pacientes y sus expedientes, donde se registra: fecha del registro, síntomas, enfermedades, enfermedades heredofamiliares, graduación, observaciones y análisis preliminar. | R |
| T10 | Después de la consulta se emite una receta, que se imprime y se envía al laboratorio. Contiene: fecha, paciente, graduación y material del lente. | R |
| T11 | Del paciente interesa: nombre, teléfono, correo, fecha de nacimiento, sexo y dirección (opcional). | R |
| T12 | Al registrar una venta en el Excel se guarda: cantidad total, anticipo, restante, productos y fecha. | R |
| T13 | Además del anticipo, se aceptan pagos parciales. De cada pago se debe conocer: fecha, monto, paciente y venta a la que se aplica. | R |
| T14 | El inventario es muy básico: no distingue marcas ni materiales, lo que repercute en el costo. Los armazones se surten en el laboratorio, se les asigna un precio y sólo se revisa la cantidad comprada menos la vendida, que debe coincidir con las ventas del archivo. No hay distinción entre un armazón de 100 y uno de 200; se confía en que la secretaria registra lo que debe. | R |
| T15 | Lo que hace variar el costo del armazón: marca, tipo de bisagra, material y color. Los distintos tamaños de los componentes no modifican el costo. | R |
| T16 | La óptica emite facturas a sus pacientes; falta definir cómo se hace hoy. | R |
| T17 | Las entregas se hacen principalmente en la sucursal. Cuando llega el producto se revisan los paquetes y se notifica al paciente. A veces se entrega en un punto de encuentro o en el domicilio del paciente. | R |
| T18 | Se necesita un listado de lo que el laboratorio ya entregó, para no revisar físicamente antes de notificar al paciente. | R |
| T19 | Se quiere un sistema que conecte todos los módulos e implemente los que hoy no se usan bien, como el inventario. | R, Ideas preliminares |
| T20 | Además de resolver los problemas de la óptica, la idea es ofrecer la solución a más ópticas mediante una renta mensual. | R, Ideas preliminares |
| T21 | Para la siguiente sesión, la óptica proporcionará muestras de: los Excel actuales, una receta, un expediente, una nota de venta y un recibo de dinero. | R, Siguiente sesión |

### Observaciones del analista registradas en la sesión 1

No son dichos del cliente; se conservan como contexto de la curación.

- “Tienen acceso total al archivo” y “se confía en que la secretaria hace bien su trabajo” son **requisitos de control disfrazados**: bitácora de auditoría y autorización de movimientos. (R §5.1)
- Marco legal que aplica aunque el cliente no lo pida: **NOM-004-SSA3-2012** (conservar el expediente al menos 5 años, identificar al responsable de cada nota, no borrar información clínica) y **LFPDPPP** (datos de salud sensibles: aviso de privacidad y consentimiento expreso por escrito). (R §5.2)
- Recomendación: catálogo base precargado y editable por cada óptica. (R §4.2)

---

## Sesión 2 — fecha no registrada (entre el 04 y el 27 de septiembre)

Preguntas: las aclaraciones preparadas en R. Respuestas: lo que A afirma sobre la operación de la óptica. Sólo se listan las preguntas que tienen respuesta en A; el resto aparece al final como “sin respuesta registrada”.

| Turno | Analista | Óptica | Fuente |
|-------|----------|--------|--------|
| T22 | ¿Hay optometrista? ¿Quién realiza el examen de refracción? | Sí: el optometrista hace la revisión, el diagnóstico y las recetas. | R §5.1 → A §3.1 |
| T23 | ¿Un paciente se puede atender en cualquier sucursal? ¿La venta queda ligada a su sucursal? | La óptica piloto mantiene separados los pacientes y las finanzas de cada sucursal, con un archivo general que las concentra. A la sucursal principal le llaman “óptica matriz”. | R Venta → A §§3, 3.2 |
| T24 | ¿Se entrega algún comprobante del pago parcial? | Sí: notas y recibos de dinero foliados. | R Pagos → A §2 |
| T25 | ¿Qué valores se anotan por cada ojo? ¿Se registra la agudeza visual antes y después de la corrección? | Se entregó una historia clínica de ejemplo. Incluye: graduación anterior, queratometría, retinoscopia, agudeza visual (con y sin corrección, estenopeico y final, por O.D., O.I. y A.O.) y graduación final (esfera, cilindro, eje, ADD, altura y DIP). | R Graduaciones → A §4.3 |
| T26 | ¿Qué más contiene el expediente? | Datos personales e información complementaria (mascotas, deporte, actividades, pasatiempo, horas frente a pantallas, hábito de lectura); antecedentes visuales; síntomas; diagnóstico de salud; herencia familiar; anexos oculares; pruebas preliminares; prescripción del lente. En la misma hoja se anotan armazón, presupuesto (total, anticipo, saldo), fecha de entrega y firma del paciente. | A §§4.1–4.3 |
| T27 | ¿Qué datos lleva la receta? | Nombre del paciente, fecha, DIP, altura y una tabla por ojo con esfera, cilindro, eje y adición. Esfera y cilindro son independientes; el eje sólo se anota si hay cilindro. También aparece “Rx-Paciente”. | R → A §6 |
| T28 | ¿Hay atributos en las micas que cambien su precio? | Material, tipo y tratamiento. | R Micas → A §7 |
| T29 | ¿Qué se cobra por separado? | Armazón, lente y mica. La consulta no se cobra si el paciente compra el lente, pero debe quedar la opción de cobrarla. | R Reglas comerciales → A §7 |
| T30 | ¿Con qué frecuencia se revisa el inventario? | No hay control: cuando se ve un espacio vacío en el anaquel, se resurte. | R Inventario → A §8 |
| T31 | ¿El laboratorio tiene catálogo de productos? | No. | R Cuenta con el laboratorio → A §5 |
| T32 | ¿Hay cuentas por pagar con el laboratorio o todo es de contado? | Se puede comprar a crédito. | R → A §5 |
| T33 | Al adquirir mercancía, ¿se emite factura o algún documento? | El laboratorio entrega ticket o factura; si se requiere, puede facturar a la óptica. | R Costos → A §5 |
| T34 | ¿Cómo es la recepción de la mercancía del laboratorio? | Se cuenta el producto contra el ticket o la factura que entrega el laboratorio. | R Recepción → A §5 |
| T35 | ¿Puede haber error en la entrega? ¿Qué se hace? | Si un producto presenta alguna anomalía, se devuelve al proveedor. | R Recepción → A §5 |
| T36 | ¿Cada cuánto cambian los costos? | Los costos del laboratorio cambian cada 6 a 8 meses, con variaciones muy pequeñas. | R Costos → A §5 |
| T37 | ¿Cuál es el proceso actual de facturación? | Cuando un cliente requiere factura, se envía el ticket al contador y él se encarga. | R Facturación → A §7.2 |
| T38 | ¿Qué datos del laboratorio se guardan? | Nombre y dirección. | A §5 |
| T39 | ¿Cómo se controla hoy lo que debe cada paciente? | Con el presupuesto anotado en la historia clínica y con notas y recibos impresos. | R Pagos → A §7.1 |

### Preguntas de la sesión 2 sin respuesta registrada

Siguen abiertas; van directo al catálogo de brechas:

- Formas de pago aceptadas (A §10.1 da “efectivo, tarjeta, transferencia” sólo **como ejemplo**, y G vuelve a preguntarlo).
- ¿Un solo pago puede cubrir varias ventas? ¿Se registra quién recibe el pago?
- ¿Se atienden menores de edad? ¿Se guardan datos del tutor?
- Identificación física del armazón (etiqueta, código); accesorios y su precio.
- ¿La graduación cambia el costo de la mica? ¿Hay inventario de micas o siempre se piden? (Pasa a G #13.)
- Mermas, conteo físico y traspasos actuales.
- Cómo se identifica de qué paciente es cada pedido; quién recibe.
- Cómo se notifica hoy al paciente; si firma de recibido; qué pasa si no recoge.
- Criterios de facturación y cancelación de ventas facturadas.
- Reprocesos, garantías y descuentos (pasan a G #16 y bloque 2).
- Corte de caja y reportes deseados.
- Casos atípicos: examen sin compra, sólo revisión, receta externa.
- Todo el bloque SaaS (R §4), infraestructura (R §5.3), volumen (R §5.4) y migración (R §5.5).

---

## Sesión 3 — 08/10/2026, 21:00

**Asistente:** el dueño, que en la óptica piloto también es el optometrista. Recepción y contador no asistieron. **Duración:** no registrada.

Las respuestas no se anotaron en la guía el día de la reunión. Las da el analista **de memoria** el 30/11/2026, salvo el turno T40, que quedó registrado en F. Fuente **M** = respuesta recordada por el analista (30/11/2026).

### Bloque 1 · Consulta y receta

| Turno | Analista | Óptica | Fuente |
|-------|----------|--------|--------|
| T40 | En la receta aparece Rx-Paciente. ¿Qué significa? ¿Se sigue usando? | Es el nombre del paciente, que ya está en el encabezado; se omite. | G #1 → F §19.1 (16/10) |
| T41 | ¿Quién es el optometrista de la óptica? | El dueño es el optometrista. | M |
| T42 | En una consulta, ¿se da una graduación distinta para lejos, cerca y sol? | No se planteó: la pregunta no quedó clara en la reunión. En los ejemplos que mostró la óptica sólo se vio la receta que se hace al mandar a fabricar unos lentes. | M |
| T43 | ¿La receta debe llevar la cédula profesional del optometrista? | Por ahora no. | M |
| T44 | ¿La recomendación del lente se imprime en la receta para el laboratorio o es sólo interna? | Falta confirmarlo. | M |
| T45 | ¿Qué campos de la historia clínica ya no usan o faltan? | Los campos de la historia clínica de ejemplo (digitalizada) se quedan como están. | M |
| T46 | ¿Se captura el sexo y la dirección del paciente? | Sí se captura el sexo. La dirección también, pero es opcional. | M |

**Notas del analista sobre este bloque**

- **T41 · Dueño y optometrista.** En la piloto son la misma persona, pero en otras ópticas pueden ser personas distintas. El sistema no debe suponer que coinciden.
- **Corrección de consultas terminadas.** No se preguntó porque no aplicaba: el dueño y el optometrista son la misma persona. **Decisión del analista:** pueden corregir tanto el optometrista que hizo la consulta como el dueño. Se presentará a la óptica para que la confirme.
- **T42 · Graduación por uso.** Hay que replantear la pregunta para la siguiente entrevista. Propuesta: *“Cuando un paciente necesita lentes para ver de lejos y también para leer (o lentes de sol graduados), ¿le hace una sola receta o una para cada par? ¿Le muestro dos recetas de ejemplo para que me diga cuál se parece a lo que hace?”*

### Bloque 2 · Precios

| Turno | Analista | Óptica | Fuente |
|-------|----------|--------|--------|
| T47 | ¿El precio de la mica se arma con un precio base por material y tipo de visión, más cada tratamiento? | No sigue una fórmula. El dueño conoce el costo y le sube una cantidad que varía según el cliente. | M |
| T48 | ¿Cada armazón tiene su propio precio o hay reglas por marca, material, bisagra o color? | Lo fija a criterio, sin un proceso sistemático. Puede darle a una persona un precio y a otra uno distinto por el mismo producto. El dueño está dispuesto a cambiar ciertos procesos. | M |
| T49 | ¿Quién puede dar descuentos y hasta cuánto? | En la piloto, el dueño pone el precio según el cliente. | M |
| — | ¿Una graduación alta o un cilindro grande cuesta más? | No se respondió → próxima entrevista. | G #13 |
| — | ¿Venden lentes de contacto o planean hacerlo? | No se respondió → próxima entrevista. | G #15 |
| — | ¿Cada sucursal tiene precios distintos? | No se respondió → próxima entrevista. | G, bloque 2 |

**Notas del analista sobre este bloque**

- **Decisión del analista (T47–T48):** registrar el **costo** de cada elemento, asignar un **precio de venta** y permitir **descuentos**. Así el sistema conserva el margen real aunque el precio final se negocie con cada cliente.
- **No queda claro al 100 %.** El modelo de precios de la piloto es informal. El sistema debe ser **flexible**: servir a ópticas más organizadas (precios fijos o por reglas) sin obligar a la piloto a dejar de negociar. Se registra como brecha.
- **Decisión del analista (T49):** dar descuentos y cambiar precios son **permisos configurables**. El dueño puede autorizar a un empleado si lo desea.

### Bloque 3 · Venta y cobro

| Turno | Analista | Óptica | Fuente |
|-------|----------|--------|--------|
| T50 | ¿Necesitan saber quién hizo cada venta? ¿Pagan comisiones? | En la piloto, el dueño (que es el optometrista) hace las consultas y las ventas. Las recepcionistas reciben el dinero y entregan los lentes; el dueño también lo hace. Lo de las comisiones no se respondió. | M |
| T51 | ¿Qué formas de pago aceptan hoy? | Efectivo, tarjeta y transferencia. | M |
| T52 | ¿Cuántas veces al día cortan caja y quién lo hace? | Una vez al día. Lo hace el dueño: cuenta el dinero y lo compara con lo registrado en el Excel. | M |
| — | ¿El paciente firma un presupuesto antes de la venta? ¿Qué dice y quién lo guarda? | No se respondió → próxima entrevista. | G #8 |
| — | ¿Qué movimientos de efectivo hacen además de cobrar (retiros del dueño, gastos menores, pagos al laboratorio)? | No se respondió → próxima entrevista. | G, bloque 3 |

**Notas del analista sobre este bloque**

- **T50 · Funciones distintas en una venta.** Vender, cobrar y entregar son tres acciones que pueden hacer personas distintas: en la piloto, el dueño vende y las recepcionistas o el dueño cobran y entregan. Conviene registrar quién hace cada acción, aunque la piloto no pague comisiones.
- **T51 · Formas de pago.** Coinciden con las tres previstas en la guía. El saldo a favor no se mencionó; sigue siendo un supuesto.
- **T52 · Corte de caja.** Hoy se hace contra un Excel, así que el sistema reemplaza ese registro. Un solo corte diario, hecho por el dueño.

### Bloque 4 · Laboratorio

| Turno | Analista | Óptica | Fuente |
|-------|----------|--------|--------|
| T53 | ¿Aceptan hacer lentes en un armazón que trae el paciente? ¿Qué pasa si se rompe al montar? | Sí aceptan. Qué pasa si se rompe no se preguntó. | M |
| T54 | ¿Trabajan con más de un laboratorio? ¿Cuántos días de crédito les dan? | Por el momento trabajan con uno solo. Los días de crédito no se respondieron. | M |
| T55 | ¿Cómo envían hoy el pedido al laboratorio? | Anotan los datos necesarios en un block de recetas y eso es lo que envían. | M |
| — | Cuando el laboratorio acepta una devolución, ¿emite nota de crédito? ¿A una compra específica o al saldo general? ¿Vale para lentes defectuosos? | No se respondió → próxima entrevista. | G #7 |
| — | ¿Qué garantía dan al paciente (plazo y qué cubre)? ¿El laboratorio la cubre o la cobra? | No se respondió → próxima entrevista. | G #16 |
| — | Si el paciente no se adapta (por ejemplo, al progresivo), ¿qué hacen? ¿Se cobra la diferencia? | No se respondió → próxima entrevista. | G, bloque 4 |

**Notas del analista sobre este bloque**

- **Decisión del analista (T54):** aunque la piloto trabaja hoy con un solo laboratorio, el sistema debe administrar **uno o más laboratorios**.
- **T53 · Armazón del paciente.** El pedido al laboratorio debe poder llevar un armazón que no es de la óptica (sin inventario ni costo). Falta definir la responsabilidad si se rompe.
- **T55 · Pedido en papel.** El block de recetas es el formato actual del pedido. Conviene pedir una hoja de ejemplo para que lo que imprima el sistema contenga los mismos datos. No se sabe si junto con la hoja envían armazones físicos de su inventario.

### Bloque 5 · Pacientes y privacidad

| Turno | Analista | Óptica | Fuente |
|-------|----------|--------|--------|
| T56 | ¿Tienen aviso de privacidad? ¿Cómo lo firma hoy el paciente? | Actualmente no tienen aviso de privacidad. | M |
| T57 | ¿Qué mensajes envían hoy por WhatsApp y en qué momento? | Avisan cuando los lentes están listos y mandan recordatorios de citas y de pagos pendientes. | M |
| — | ¿Ya numeran sus expedientes? ¿Quieren conservar esos números al pasar al sistema? | Pendiente → próxima entrevista. | G #10 |
| — | ¿Cuántos pacientes tienen en Excel, por sucursal? ¿Qué datos quieren pasar al sistema? | Pendiente → próxima entrevista. | G, bloque 5 |
| — | ¿Cada cuánto recomiendan revisión? ¿A los cuántos días de saldo pendiente avisan? | Pendiente → próxima entrevista. | G, bloque 5 |

**Notas del analista sobre este bloque**

- **T56 · Sin aviso de privacidad.** Es una brecha: la óptica guarda datos de salud (datos sensibles) y hoy no recaba consentimiento. La guía supone que sin consentimiento registrado no se abre una consulta; hay que acordar con la óptica cómo se obtendrá ese consentimiento y quién redacta el aviso.
- **T57 · Avisos.** Hay tres tipos de mensaje: lentes listos, recordatorio de cita y recordatorio de pago pendiente. Son la base de las plantillas. Falta saber los plazos de los recordatorios (pregunta pendiente).

### Supuestos por confirmar

| Turno | Supuesto que se leyó | Óptica | Fuente |
|-------|----------------------|--------|--------|
| T58 | Se atiende a pacientes que llegan sin cita. | Sí. | M |
| T59 | Cada sucursal maneja sus propios pacientes; no se comparten. | Sí, en la piloto. | M |
| T60 | La consulta tiene costo y se bonifica si el paciente compra lentes. | En la piloto, la consulta no se cobra si el paciente compra los lentes. | M |
| T61 | Recepción no ve el expediente clínico. | Correcto. | M |
| T62 | Una caja por sucursal, con fondo inicial; un recibo sólo se cancela antes del corte. | Sí, una caja por sucursal. Lo de cancelar el recibo no se confirmó. | M |
| T63 | Cada modelo + color de armazón es un producto distinto. | Sí, pero también influye el material. | M |
| T64 | Los ajustes y conteos de inventario sólo los hace el dueño o a quien se los asigne. | Hoy no llevan inventario como tal: con una inspección física se dan cuenta de qué falta. | M |
| T65 | Los avisos se envían por WhatsApp con un clic, no en automático. | Sí. | M |
| — | No hay anticipo mínimo; el pedido se envía con cualquier anticipo. | Pendiente → próxima entrevista. | G |
| — | Se pueden entregar lentes con saldo pendiente, registrando quién autorizó. | Pendiente → próxima entrevista. | G |
| — | No se vende sin existencia, salvo el inventario actual identificado con etiquetas. | Pendiente → próxima entrevista. | G |
| — | Para cambiar una venta se cancela la partida y se agrega otra. | Pendiente → próxima entrevista. | G |
| — | Recepción registra devoluciones; sólo el dueño une pacientes duplicados. | Pendiente → próxima entrevista. | G |

**Notas del analista sobre los supuestos**

- **Decisión del analista (T59):** compartir pacientes entre sucursales de la misma óptica será **configurable**. La piloto no lo necesita, pero otras ópticas sí: un paciente registrado en una sucursal podrá atenderse en otra.
- **Decisión del analista (T60):** el cobro de la consulta y su bonificación al comprar lentes son **configurables por óptica**. La piloto bonifica el total de la consulta cuando el paciente compra los lentes.
- **T62 · Cancelación de recibos.** El analista debe definir la regla (¿sólo antes del corte?, ¿con quién autoriza?) y luego validarla con la óptica.
- **T63 · Armazones.** La variante de producto depende de modelo, color y material. El analista pedirá varios ejemplos concretos de armazones para definir la regla.
- **T64 · Inventario.** Es una brecha: el control de inventario sería un proceso nuevo para la piloto, no la digitalización de uno existente. Los supuestos de existencias (vender sin existencia, ajustes, conteos) deben revisarse con eso en mente.
- **Cambios a una venta (supuesto pendiente).** Aparte de lo que diga la óptica, el analista debe definir cómo se modifica una venta dentro de la aplicación.

### Recorrido del prototipo

| Turno | Paso del prototipo | Resultado | Fuente |
|-------|--------------------|-----------|--------|
| T66 | **Paciente:** alta completa y aviso de posible duplicado | Se recorrió; la óptica lo aprobó sin cambios. | M |
| T67 | **Venta:** precios, descuento con motivo y anticipo | Se recorrió; la óptica lo aprobó sin cambios. | M |
| T68 | **Liquidación:** abono con recibo foliado y corte de caja | Se recorrió; la óptica lo aprobó sin cambios. | M |
| — | **Receta:** formato impreso para el laboratorio | Se vio; hay que revisarlo otra vez con el cliente. | M |
| — | **Pedido:** elegir laboratorio, notas y envío | Se vio; hay que revisarlo otra vez con el cliente. | M |
| — | **Recepción del pedido:** costo del ticket y aviso de "lentes listos" | Se vio; hay que revisarlo otra vez con el cliente. | M |
| — | **Cita:** agendar con optometrista y sucursal; paciente nuevo sólo con nombre y teléfono | No se recorrió. | M |
| — | **Consulta:** historia clínica y graduación final | No se recorrió. | M |
| — | **Entrega:** entrega con saldo y quién la autoriza | No se recorrió. | M |

**Notas del analista sobre el prototipo**

- **T67 vs. T47–T49.** La venta del prototipo se aprobó con "descuento con motivo", lo que es compatible con el esquema costo + precio de venta + descuento que se propondrá (pregunta #6).
- **Receta, pedido y recepción** dependen de preguntas abiertas (#2, #17 y la hoja del block de recetas). Conviene llevar esas respuestas antes de volver a revisarlos.

### Preguntas para el contador

No se han consultado. Se resuelven por llamada o correo, fuera de la entrevista con la óptica.

| # | Pregunta | Estado | Fuente |
|---|----------|--------|--------|
| C1 | ¿Qué tasa de IVA aplica a cada concepto: armazones, micas, tratamientos, accesorios, consulta y reparaciones? | Pendiente | G #4 |
| C2 | ¿Qué datos necesita del ticket para facturar? | Pendiente | G |
| C3 | ¿Qué reporte le sirve cada mes (ventas, cobros, compras) y en qué formato? | Pendiente | G |

---

## Preguntas para la próxima entrevista

Se acumulan aquí conforme avanza la captura de la sesión 3.

| # | Pregunta | Origen |
|---|----------|--------|
| 1 | Cuando un paciente necesita lentes para lejos y también para leer (o lentes de sol graduados), ¿le hace una sola receta o una para cada par? Llevar dos recetas de ejemplo para que elija. | T42, G #2 replanteada |
| 2 | ¿La recomendación del lente (tipo de visión, material, tratamientos) se imprime en la receta para el laboratorio? | T44, G #11 |
| 3 | ¿Una graduación alta o un cilindro grande hacen que la mica cueste más? ¿Desde qué valores? | G #13 |
| 4 | ¿Venden lentes de contacto o planean hacerlo? | G #15 |
| 5 | ¿Cada sucursal tiene precios distintos o son iguales? | G, bloque 2 |
| 6 | Proponer el esquema “costo + precio de venta + descuento con motivo” y validar si le funciona. ¿Le gustaría tener precios de lista fijos y negociar sólo con descuento? | T47–T49 |
| 7 | Confirmar que tanto el optometrista que hizo una consulta como el dueño puedan corregirla. | Nota del bloque 1 |
| 8 | ¿El paciente firma un presupuesto antes de la venta? ¿Qué dice y quién lo guarda? Pedir una nota y un recibo actuales. | G #8 |
| 9 | ¿Pagan comisiones a quien vende? ¿Cómo se calculan? | T50, G #14 |
| 10 | Además de cobrar, ¿qué movimientos de efectivo hacen: retiros del dueño, gastos menores, pagos al laboratorio? | G, bloque 3 |
| 11 | ¿Aceptan saldo a favor del paciente (anticipos o devoluciones que quedan para otra compra)? | T51 |
| 12 | Si el armazón que trae el paciente se rompe al montar los lentes, ¿quién responde? ¿Se le avisa antes o firma algo? | T53, G #6 |
| 13 | Cuando el laboratorio acepta una devolución, ¿emite nota de crédito? ¿La aplica a una compra específica o al saldo general? ¿Vale también para lentes defectuosos? Pedir un ticket o factura reciente del laboratorio. | G #7 |
| 14 | ¿Qué garantía dan al paciente (plazo y qué cubre)? ¿El laboratorio la cubre o la cobra? | G #16 |
| 15 | Si el paciente no se adapta (por ejemplo, al progresivo), ¿qué hacen? ¿Se cobra la diferencia? | G, bloque 4 |
| 16 | ¿Cuántos días de crédito les da el laboratorio? | T54 |
| 17 | Al mandar el pedido, ¿envían al laboratorio armazones físicos de su inventario o el laboratorio los pone? Pedir una hoja del block de recetas como ejemplo. | T55 |
| 18 | ¿Ya numeran sus expedientes? ¿Quieren conservar esos números al pasar al sistema? | G #10 |
| 19 | ¿Cuántos pacientes tienen en Excel en cada sucursal? ¿Qué datos quieren pasar al sistema? | G, bloque 5 |
| 20 | ¿Cada cuánto recomiendan revisión? ¿A los cuántos días de saldo pendiente avisan? | G, bloque 5 |
| 21 | Como hoy no tienen aviso de privacidad: ¿quién lo redactará y cómo prefieren que el paciente lo acepte (firma en papel o en pantalla)? | T56, G #12 |
| 22 | ¿Hay un anticipo mínimo para mandar el pedido al laboratorio, o se envía con cualquier anticipo? | Supuesto |
| 23 | ¿Se entregan lentes con saldo pendiente? ¿Quién lo autoriza? | Supuesto |
| 24 | ¿Venden armazones que no tienen en existencia (por pedido)? | Supuesto, T64 |
| 25 | Cuando el paciente cambia algo de una venta ya hecha (otro armazón, otro tratamiento), ¿qué hacen hoy? | Supuesto |
| 26 | ¿Quién registra las devoluciones? ¿Quién puede unir pacientes duplicados? | Supuesto |
| 27 | Pedir varios ejemplos de armazones (modelo, color, material y precio) para definir qué es un producto distinto. | T63 |
| 28 | Volver a revisar en el prototipo la receta impresa, el pedido al laboratorio y la recepción del pedido. | Prototipo |
| 29 | Recorrer en el prototipo los pasos que faltaron: cita, consulta y entrega. | Prototipo |
| 30 | Pedir los datos de contacto del contador (para C1–C3). | G, cierre |

---

### Pendientes de la sesión 3 todavía sin respuesta

| Turno | Pregunta | Respuesta | Fuente |
|-------|----------|-----------|--------|
| — | Captura de la sesión 3 terminada (T40–T68) | Lo que quedó sin respuesta está en "Preguntas para la próxima entrevista" (#1–#30) y en "Preguntas para el contador" (C1–C3) | G |

---

## Contradicciones y cambios entre sesiones

La curación debe registrar estos puntos como brechas, no resolverlos en silencio:

| Tema | Sesión 1 (R) | Después (A / F) | Tratamiento |
|------|--------------|-----------------|-------------|
| Personal | 3 personas: dueño y 2 secretarias | Aparece el rol de optometrista | **Resuelto (T41):** el dueño es el optometrista |
| Datos del paciente | Incluye sexo y dirección | A §4.1 no los menciona | **Resuelto (T46):** sexo sí; dirección opcional. Falta agregarlos a A §4.1 |
| Receta | Incluye material del lente | A §6 lo deja fuera; G #11 pregunta si la recomendación se imprime | Ya está en G #11 |
| Sucursales | Dos sucursales con un archivo cada una | “Una sucursal” además de la matriz | Coinciden (dos locales); conviene redactarlo sin ambigüedad |

## Lo que **no** es entrevista

Están en A y F, pero son **decisiones del analista**, no dichos del cliente. Van a la matriz como requerimientos no funcionales o decisiones de diseño, con fuente “analista”, no con un turno:

- Stack (React + Vite, Cloudflare, Supabase, Stripe), multiempresa con RLS, 2FA obligatorio, activación por correo. (A §9)
- Expediente que nunca se borra, con bitácora y anulación. (A §4.3, apoyado en la NOM-004)
- Folios de recibo generados por el sistema, módulo de importación desde Excel, modo claro y oscuro. (A §§9–10)
- Los 13 “supuestos que decidimos” de G: son hipótesis por confirmar.

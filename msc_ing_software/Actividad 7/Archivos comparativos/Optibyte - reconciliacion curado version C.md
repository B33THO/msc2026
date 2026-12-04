# Optibyte — Curación reconciliada (versión C)

**Actividad 7 | Borrador C v0.1 | Pendiente de validación humana**

## Metodología y alcance

Reconciliación de Claude (A) y ChatGPT (B) contra `01_entrevista_reconstruida.md`, aplicando el procedimiento y prompt del profesor. Se conservan los 12 módulos y los identificadores de A como base; las nuevas filas se agregan al final. Los identificadores B se mantienen solamente en la tabla de correspondencias. No se modifica el backlog. La entrevista es reconstruida, no literal; las fuentes R/A/G/F son referencias no inspeccionadas directamente y M es memoria del analista. Ningún requerimiento está validado para implementación. Las decisiones técnicas y obligaciones normativas son candidatas, no acuerdos ni verificación jurídica.

## 0. Datos de la entrevista

Óptica piloto (Optibyte, nombre contextual); dos sucursales, dueño administrador y dos secretarias. Analista: Alberto. S1: 04/09/2026; S2: entre 04 y 27/09/2026, fecha exacta no indicada; S3: 08/10/2026, 21:00. Duraciones no indicadas. Asistencia S1 y S2 no precisada; S3 identifica al dueño-optometrista, sin recepción ni contador, pero contradice la cronología general. Ratificación pendiente (CLAR-49).

## 1. Transcripción curada por módulos

Se preservan los detalles de los fragmentos de la fuente reconstruida; no se inventan preguntas para S1. Las categorías son operativas (Req), dolor, contexto (Ctx) o ambigüedad. Req identifica material susceptible de derivación, no aprobación.

### M1 · Contexto y diagnóstico de la óptica

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T01 | — | Hoy todo el proceso se hace con hojas de cálculo y WhatsApp. Se detectaron problemas de seguridad, disponibilidad e integridad de los datos, y procesos manuales que se pueden optimizar. | R, Introducción | Dolor |
| T02 | — | La óptica atiende pacientes con estos servicios: examen de refracción, diagnóstico, venta de lentes, venta de micas y venta de accesorios. | R, Escenario 1 | Req |
| T03 | — | La óptica piloto tiene 3 personas: el dueño administrador y 2 secretarias. | R | Ctx |
| T04 | — | La administración se basa en tres archivos de Excel: uno por cada una de las dos sucursales y un tercero que concentra los otros dos. | R | Dolor |
| T06 | — | La atención al cliente sigue este orden: preguntas generales, registro del cliente, examen y venta. | R | Req |
| T07 | — | Funciones del negocio: atención a pacientes, entregas y su registro, cobros y su registro, ventas y su registro. | R | Req |
| T19 | — | Se quiere un sistema que conecte todos los módulos e implemente los que hoy no se usan bien, como el inventario. | R, Ideas preliminares | Req |
| T21 | — | Para la siguiente sesión, la óptica proporcionará muestras de: los Excel actuales, una receta, un expediente, una nota de venta y un recibo de dinero. | R, Siguiente sesión | Ctx |
| T23 | ¿Un paciente se puede atender en cualquier sucursal? ¿La venta queda ligada a su sucursal? | La óptica piloto mantiene separados los pacientes y las finanzas de cada sucursal, con un archivo general que las concentra. A la sucursal principal le llaman “óptica matriz”. | R Venta → A §§3, 3.2 | Req |


### M2 · Pacientes y privacidad

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T11 | — | Del paciente interesa: nombre, teléfono, correo, fecha de nacimiento, sexo y dirección (opcional). | R | Req |
| T46 | ¿Se captura el sexo y la dirección del paciente? | Sí se captura el sexo. La dirección también, pero es opcional. | M | Req |
| T56 | ¿Tienen aviso de privacidad? ¿Cómo lo firma hoy el paciente? | Actualmente no tienen aviso de privacidad. | M | Dolor / Ambig |
| T59 | Cada sucursal maneja sus propios pacientes; no se comparten. | Sí, en la piloto. | M | Req |


### M3 · Agenda y consulta

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T09 | — | Lo central es el control de pacientes y sus expedientes, donde se registra: fecha del registro, síntomas, enfermedades, enfermedades heredofamiliares, graduación, observaciones y análisis preliminar. | R | Req |
| T22 | ¿Hay optometrista? ¿Quién realiza el examen de refracción? | Sí: el optometrista hace la revisión, el diagnóstico y las recetas. | R §5.1 → A §3.1 | Req |
| T25 | ¿Qué valores se anotan por cada ojo? ¿Se registra la agudeza visual antes y después de la corrección? | Se entregó una historia clínica de ejemplo. Incluye: graduación anterior, queratometría, retinoscopia, agudeza visual (con y sin corrección, estenopeico y final, por O.D., O.I. y A.O.) y graduación final (esfera, cilindro, eje, ADD, altura y DIP). | R Graduaciones → A §4.3 | Req |
| T26 | ¿Qué más contiene el expediente? | Datos personales e información complementaria (mascotas, deporte, actividades, pasatiempo, horas frente a pantallas, hábito de lectura); antecedentes visuales; síntomas; diagnóstico de salud; herencia familiar; anexos oculares; pruebas preliminares; prescripción del lente. En la misma hoja se anotan armazón, presupuesto (total, anticipo, saldo), fecha de entrega y firma del paciente. | A §§4.1–4.3 | Req |
| T41 | ¿Quién es el optometrista de la óptica? | El dueño es el optometrista. | M | Ctx |
| T45 | ¿Qué campos de la historia clínica ya no usan o faltan? | Los campos de la historia clínica de ejemplo (digitalizada) se quedan como están. | M | Req |
| T58 | Se atiende a pacientes que llegan sin cita. | Sí. | M | Req |
| T61 | Recepción no ve el expediente clínico. | Correcto. | M | Req |


### M4 · Receta

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T10 | — | Después de la consulta se emite una receta, que se imprime y se envía al laboratorio. Contiene: fecha, paciente, graduación y material del lente. | R | Req |
| T27 | ¿Qué datos lleva la receta? | Nombre del paciente, fecha, DIP, altura y una tabla por ojo con esfera, cilindro, eje y adición. Esfera y cilindro son independientes; el eje sólo se anota si hay cilindro. También aparece “Rx-Paciente”. | R → A §6 | Req |
| T40 | En la receta aparece Rx-Paciente. ¿Qué significa? ¿Se sigue usando? | Es el nombre del paciente, que ya está en el encabezado; se omite. | G #1 → F §19.1 (16/10) | Req |
| T42 | En una consulta, ¿se da una graduación distinta para lejos, cerca y sol? | No se planteó: la pregunta no quedó clara en la reunión. En los ejemplos que mostró la óptica sólo se vio la receta que se hace al mandar a fabricar unos lentes. | M | Ambig |
| T43 | ¿La receta debe llevar la cédula profesional del optometrista? | Por ahora no. | M | Req |
| T44 | ¿La recomendación del lente se imprime en la receta para el laboratorio o es sólo interna? | Falta confirmarlo. | M | Ambig |


### M5 · Catálogo y precios

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T15 | — | Lo que hace variar el costo del armazón: marca, tipo de bisagra, material y color. Los distintos tamaños de los componentes no modifican el costo. | R | Req |
| T28 | ¿Hay atributos en las micas que cambien su precio? | Material, tipo y tratamiento. | R Micas → A §7 | Req |
| T29 | ¿Qué se cobra por separado? | Armazón, lente y mica. La consulta no se cobra si el paciente compra el lente, pero debe quedar la opción de cobrarla. | R Reglas comerciales → A §7 | Req |
| T36 | ¿Cada cuánto cambian los costos? | Los costos del laboratorio cambian cada 6 a 8 meses, con variaciones muy pequeñas. | R Costos → A §5 | Req |
| T47 | ¿El precio de la mica se arma con un precio base por material y tipo de visión, más cada tratamiento? | No sigue una fórmula. El dueño conoce el costo y le sube una cantidad que varía según el cliente. | M | Ambig |
| T48 | ¿Cada armazón tiene su propio precio o hay reglas por marca, material, bisagra o color? | Lo fija a criterio, sin un proceso sistemático. Puede darle a una persona un precio y a otra uno distinto por el mismo producto. El dueño está dispuesto a cambiar ciertos procesos. | M | Ambig |
| T49 | ¿Quién puede dar descuentos y hasta cuánto? | En la piloto, el dueño pone el precio según el cliente. | M | Req |
| T60 | La consulta tiene costo y se bonifica si el paciente compra lentes. | En la piloto, la consulta no se cobra si el paciente compra los lentes. | M | Req |
| T63 | Cada modelo + color de armazón es un producto distinto. | Sí, pero también influye el material. | M | Req / Ambig |


### M6 · Venta, cobro y caja

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T12 | — | Al registrar una venta en el Excel se guarda: cantidad total, anticipo, restante, productos y fecha. | R | Req |
| T13 | — | Además del anticipo, se aceptan pagos parciales. De cada pago se debe conocer: fecha, monto, paciente y venta a la que se aplica. | R | Req |
| T24 | ¿Se entrega algún comprobante del pago parcial? | Sí: notas y recibos de dinero foliados. | R Pagos → A §2 | Req |
| T39 | ¿Cómo se controla hoy lo que debe cada paciente? | Con el presupuesto anotado en la historia clínica y con notas y recibos impresos. | R Pagos → A §7.1 | Dolor |
| T50 | ¿Necesitan saber quién hizo cada venta? ¿Pagan comisiones? | En la piloto, el dueño (que es el optometrista) hace las consultas y las ventas. Las recepcionistas reciben el dinero y entregan los lentes; el dueño también lo hace. Lo de las comisiones no se respondió. | M | Req / Ambig |
| T51 | ¿Qué formas de pago aceptan hoy? | Efectivo, tarjeta y transferencia. | M | Req |
| T52 | ¿Cuántas veces al día cortan caja y quién lo hace? | Una vez al día. Lo hace el dueño: cuenta el dinero y lo compara con lo registrado en el Excel. | M | Req |
| T62 | Una caja por sucursal, con fondo inicial; un recibo sólo se cancela antes del corte. | Sí, una caja por sucursal. Lo de cancelar el recibo no se confirmó. | M | Req / Ambig |


### M7 · Laboratorio: pedidos y compras

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T08 | — | Un laboratorio funciona como proveedor: surte micas, armazones y accesorios. | R | Req |
| T31 | ¿El laboratorio tiene catálogo de productos? | No. | R Cuenta con el laboratorio → A §5 | Ctx |
| T32 | ¿Hay cuentas por pagar con el laboratorio o todo es de contado? | Se puede comprar a crédito. | R → A §5 | Req |
| T33 | Al adquirir mercancía, ¿se emite factura o algún documento? | El laboratorio entrega ticket o factura; si se requiere, puede facturar a la óptica. | R Costos → A §5 | Req |
| T34 | ¿Cómo es la recepción de la mercancía del laboratorio? | Se cuenta el producto contra el ticket o la factura que entrega el laboratorio. | R Recepción → A §5 | Req |
| T35 | ¿Puede haber error en la entrega? ¿Qué se hace? | Si un producto presenta alguna anomalía, se devuelve al proveedor. | R Recepción → A §5 | Req |
| T38 | ¿Qué datos del laboratorio se guardan? | Nombre y dirección. | A §5 | Req |
| T53 | ¿Aceptan hacer lentes en un armazón que trae el paciente? ¿Qué pasa si se rompe al montar? | Sí aceptan. Qué pasa si se rompe no se preguntó. | M | Req / Ambig |
| T54 | ¿Trabajan con más de un laboratorio? ¿Cuántos días de crédito les dan? | Por el momento trabajan con uno solo. Los días de crédito no se respondieron. | M | Req / Ambig |
| T55 | ¿Cómo envían hoy el pedido al laboratorio? | Anotan los datos necesarios en un block de recetas y eso es lo que envían. | M | Req |


### M8 · Entrega y avisos al paciente

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T17 | — | Las entregas se hacen principalmente en la sucursal. Cuando llega el producto se revisan los paquetes y se notifica al paciente. A veces se entrega en un punto de encuentro o en el domicilio del paciente. | R | Req |
| T18 | — | Se necesita un listado de lo que el laboratorio ya entregó, para no revisar físicamente antes de notificar al paciente. | R | Dolor / Req |
| T57 | ¿Qué mensajes envían hoy por WhatsApp y en qué momento? | Avisan cuando los lentes están listos y mandan recordatorios de citas y de pagos pendientes. | M | Req |
| T65 | Los avisos se envían por WhatsApp con un clic, no en automático. | Sí. | M | Req |


### M9 · Inventario

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T14 | — | El inventario es muy básico: no distingue marcas ni materiales, lo que repercute en el costo. Los armazones se surten en el laboratorio, se les asigna un precio y sólo se revisa la cantidad comprada menos la vendida, que debe coincidir con las ventas del archivo. No hay distinción entre un armazón de 100 y uno de 200; se confía en que la secretaria registra lo que debe. | R | Dolor |
| T30 | ¿Con qué frecuencia se revisa el inventario? | No hay control: cuando se ve un espacio vacío en el anaquel, se resurte. | R Inventario → A §8 | Dolor |
| T64 | Los ajustes y conteos de inventario sólo los hace el dueño o a quien se los asigne. | Hoy no llevan inventario como tal: con una inspección física se dan cuenta de qué falta. | M | Dolor / Ambig |


### M10 · Facturación y contabilidad

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T16 | — | La óptica emite facturas a sus pacientes; falta definir cómo se hace hoy. | R | Ambig |
| T37 | ¿Cuál es el proceso actual de facturación? | Cuando un cliente requiere factura, se envía el ticket al contador y él se encarga. | R Facturación → A §7.2 | Req |


### M11 · Seguridad, gobernanza y plataforma

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T05 | — | Las secretarias manipulan el archivo de su sucursal: crean registros y ven los datos. Tienen acceso total al archivo. | R | Dolor |
| T20 | — | Además de resolver los problemas de la óptica, la idea es ofrecer la solución a más ópticas mediante una renta mensual. | R, Ideas preliminares | Req |


### M12 · Criterios de aceptación y piloto

| Turno | Pregunta / paso | Respuesta / nota | Fuente referenciada | Categoría |
|---|---|---|---|---|
| T66 | **Paciente:** alta completa y aviso de posible duplicado | Se recorrió; la óptica lo aprobó sin cambios. | M | Req |
| T67 | **Venta:** precios, descuento con motivo y anticipo | Se recorrió; la óptica lo aprobó sin cambios. | M | Req |
| T68 | **Liquidación:** abono con recibo foliado y corte de caja | Se recorrió; la óptica lo aprobó sin cambios. | M | Req |


### Material complementario sin turno numerado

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

Los elementos de diseño anteriores se conservan como contexto, no se ratifican. Los recorridos de receta, pedido y recepción requieren revisión; cita, consulta y entrega no fueron recorridos (M).


## 2. Minuta ejecutiva

### Justificación

La óptica opera con tres archivos de Excel y WhatsApp (T01, T04). Las secretarias tienen acceso total a los archivos (T05), el inventario no distingue productos ni se controla (T14, T30), lo que debe cada paciente se sigue en papel (T39) y la caja se cuadra contra Excel (T52). Hay riesgos de seguridad, disponibilidad e integridad de los datos (T01), y la óptica guarda datos de salud sin aviso de privacidad (T56).

### Objetivos del sistema

1. **Expediente clínico confiable:** registrar pacientes, consultas y recetas con acceso restringido y sin pérdida de información (T09, T22–T27, T61).
2. **Venta y cobranza trazables:** ventas con anticipo y abonos con recibo foliado, saldos visibles y corte de caja diario (T12, T13, T24, T52).
3. **Seguimiento del pedido al laboratorio:** saber qué se envió, qué llegó y avisar al paciente sin revisar físicamente (T10, T18, T55, T57).
4. **Control de inventario:** existencias por sucursal y producto, un proceso que hoy no existe (T14, T19, T30, T64).
5. **Control de accesos:** cada persona hace sólo lo que su rol permite, y queda registro (T05, T61, observaciones R §5.1).
6. **Servicio para varias ópticas:** ofrecer la solución por renta mensual (T20).

| Rol | Responsabilidades observadas / alcance pendiente |
|---|---|
| Dueño administrador | Administra, fija precios, vende, cobra, entrega y corta caja (T03,T49,T50,T52). Otros permisos por validar. |
| Optometrista | Revisa, diagnostica y emite recetas (T22,T41). Corrección de consultas pendiente. |
| Secretarias / recepción | Crean registros, cobran y entregan (T05,T50); no consultan expediente clínico (T61). Venta, agenda y descuentos requieren autorización explícita. |
| Contador | Recibe ticket y factura (T37); acceso al sistema no indicado. |
| Paciente | Recibe atención, paga y recibe productos; acceso directo no indicado. |
| Laboratorio | Proveedor de productos y destinatario de pedidos; acceso directo no indicado. |
| Analista | Propone y documenta; no es rol operativo confirmado. |

El rol administrador de plataforma es una propuesta derivada de T20, no un participante ni permiso confirmado. El alcance de primera versión queda pendiente de aprobación; no se adopta automáticamente el alcance de A.


## 3. Matriz de requerimientos

Todos son candidatos: incluso los respaldados por turnos requieren validación. La columna fuente distingue referencias documentales y memoria; no certifica los documentos originales. La relación RU→RF es explícita. Los RNF normativos y de arquitectura se mantienen como candidatos sujetos a verificación.

### 3.1 RU

| ID | Título | Enunciado | Módulo | Origen | Brechas | Fuente | Estado |
|---|---|---|---|---|---|---|---|
| RU-01 | Registro de pacientes | Recepción necesita registrar e identificar a cada paciente sin duplicarlo, para ligarle consultas, ventas y cobros. | M2 | T11, T23, T46, T59, T66 | CLAR-18, CLAR-19, CLAR-26, CLAR-32, CLAR-43, CLAR-45, CLAR-56 | A/R, M, R | Derivado; pendiente de ratificación |
| RU-02 | Consentimiento | El dueño necesita definir y documentar el tratamiento de datos de salud para proteger la privacidad. | M2 | T56; Obs. LFPDPPP | CLAR-21, CLAR-47 | Analista, M | Propuesto; pendiente |
| RU-03 | Agenda | El personal autorizado necesita gestionar citas y atender pacientes sin cita para organizar la atención. | M3 | T57,T58; prototipo no recorrido | CLAR-20, CLAR-40, CLAR-47 | G/M (no confirmado), M | Propuesto; pendiente |
| RU-04 | Expediente clínico | El optometrista necesita registrar la historia clínica de cada consulta, para conservar el historial del paciente. | M3 | T09, T22, T25, T26, T45, T61 | CLAR-07, CLAR-37, CLAR-41, CLAR-48 | A/R, M, R | Derivado; pendiente de ratificación |
| RU-05 | Receta | El optometrista necesita emitir e imprimir la receta desde la graduación final, para enviarla al laboratorio. | M4 | T10, T27, T40, T43, T44 | CLAR-01, CLAR-02 | A/R, F/G, M, R | Derivado; pendiente de ratificación |
| RU-06 | Catálogo y precios | El dueño necesita administrar productos con su costo y precio de venta, para cotizar y conocer su margen. | M5 | T15,T28,T29,T36,T47–T49,T63; DA-03 | CLAR-03, CLAR-04, CLAR-05, CLAR-06, CLAR-27, CLAR-39, CLAR-61 | A/R, Analista, M, R | Propuesto; pendiente |
| RU-07 | Venta | El dueño necesita registrar ventas con anticipo para conocer productos vendidos e importes pendientes. | M6 | T12,T29,T50,T60,T67 | CLAR-08, CLAR-09, CLAR-22, CLAR-25, CLAR-47, CLAR-58 | A/R, M, R | Derivado; pendiente de ratificación |
| RU-08 | Cobranza | Recepción necesita registrar abonos con recibo foliado y consultar saldos, para dejar de llevar la cuenta en papel. | M6 | T13, T24, T39, T51, T68 | CLAR-11, CLAR-28, CLAR-33 | A/R, M, R | Derivado; pendiente de ratificación |
| RU-09 | Caja | El dueño necesita una caja por sucursal y un corte diario, para dejar de cuadrar contra Excel. | M6 | T52, T62, T68 | CLAR-10, CLAR-28 | M | Derivado; pendiente de ratificación |
| RU-10 | Pedido al laboratorio | El personal autorizado necesita preparar y seguir los pedidos al laboratorio para saber qué está por llegar. | M7 | T08,T10,T53,T55 | CLAR-12, CLAR-17, CLAR-40, CLAR-47, CLAR-57 | M, R | Derivado; pendiente de ratificación |
| RU-11 | Compras y deuda con laboratorios | El dueño necesita registrar compras, recepciones, devoluciones y pagos a laboratorios, para controlar lo que debe. | M7 | T32–T35, T38, T54 | CLAR-13, CLAR-16 | A/R, M | Derivado; pendiente de ratificación |
| RU-12 | Entrega | Recepción necesita saber qué pedidos llegaron y registrar la entrega, para avisar al paciente sin revisar físicamente. | M8 | T17, T18 | CLAR-14, CLAR-15, CLAR-23, CLAR-34 | R | Derivado; pendiente de ratificación |
| RU-13 | Avisos | Recepción necesita enviar avisos por WhatsApp desde el sistema, para comunicar lentes listos, citas y pagos pendientes. | M8 | T57, T65 | CLAR-20 | M | Derivado; pendiente de ratificación |
| RU-14 | Inventario | El dueño necesita conocer la existencia de cada producto por sucursal, para controlar un inventario que hoy no existe. | M9 | T14, T19, T30, T64 | CLAR-24, CLAR-38, CLAR-42 | A/R, M, R | Derivado; pendiente de ratificación |
| RU-15 | Facturación | El dueño necesita entregar al contador los datos de cada venta que requiere factura, para que él la emita. | M10 | T16, T37 | CLAR-29, CLAR-30 | A/R, R | Derivado; pendiente de ratificación |
| RU-16 | Información consolidada | El dueño necesita ver ventas, cobros y saldos por sucursal y en conjunto, para sustituir el Excel concentrador. | M1 | T04, T23 | CLAR-50 | A/R, R | Derivado; pendiente de ratificación |
| RU-17 | Accesos | El dueño necesita asignar roles y permisos a su personal, para que cada quien haga sólo lo que le corresponde y quede registro. | M11 | T03, T05, T49, T61 | CLAR-47, CLAR-54, CLAR-60 | M, R | Derivado; pendiente de ratificación |
| RU-18 | Servicio para varias ópticas | El responsable del producto necesita definir un servicio de renta mensual para otras ópticas. | M11 | T20; rol de plataforma propuesto | CLAR-36, CLAR-60 | R | Derivado; pendiente de ratificación |
| RU-19 | Migración | El dueño necesita pasar sus pacientes del Excel al sistema, para no recapturarlos. | M1 | T04,T21; DA-14 | CLAR-18, CLAR-19, CLAR-60 | Analista, R | Propuesto; pendiente |
| RU-20 | Integración operativa | El dueño necesita conectar los módulos para reducir la dependencia de archivos y procesos manuales. | M1 | T01,T04,T19 | CLAR-53, CLAR-54, CLAR-55 | R | Derivado; pendiente de ratificación |
| RU-21 | Calidad de información | El dueño necesita proteger la seguridad, disponibilidad e integridad de la información para reducir los problemas actuales. | M11 | T01,T05 | CLAR-47, CLAR-53, CLAR-54 | R | Derivado; pendiente de ratificación |

### 3.2 RS-RF

| ID | RU padre | Enunciado EARS / candidato | Origen | Brechas | Fuente | Estado |
|---|---|---|---|---|---|---|
| RS-RF-01 | RU-01 | El sistema debe registrar pacientes con nombre, teléfono, correo, fecha de nacimiento, sexo y, opcionalmente, dirección. | T11, T46 | CLAR-32 | M, R | Derivado; pendiente de ratificación |
| RS-RF-02 | RU-01 | CUANDO se identifique un posible paciente duplicado, el sistema debe mostrar un aviso; criterio y momento exacto por validar. | T66 | CLAR-43 | M | Derivado; pendiente de ratificación |
| RS-RF-03 | RU-01 | El sistema debe asociar cada paciente a la sucursal donde se registró. | T23, T59 | — | A/R, M | Derivado; pendiente de ratificación |
| RS-RF-04 | RU-01 | DONDE la óptica tenga activado compartir pacientes, el sistema debe permitir atender en cualquier sucursal a un paciente registrado en otra. | DA-06 | CLAR-45, CLAR-60 | Analista | Propuesto; pendiente |
| RS-RF-05 | RU-01 | El sistema debe permitir unir pacientes duplicados sólo a los roles autorizados, conservando todo su historial en el paciente resultante. | Sup. G | CLAR-26, CLAR-43, CLAR-60 | G/M (no confirmado) | Propuesto; pendiente |
| RS-RF-06 | RU-02 | El sistema debe permitir registrar la aceptación del aviso de privacidad; los datos de evidencia se definirán. | T56; propuesta del analista | CLAR-21, CLAR-47, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RF-07 | RU-02 | Propuesta: CUANDO se intente abrir una consulta sin consentimiento registrado, el sistema debe impedirlo e indicar el motivo, si se aprueba esa política. | Sup. G,T56 | CLAR-21, CLAR-60 | G/M (no confirmado), M | Propuesto; pendiente |
| RS-RF-08 | RU-03 | El sistema debe permitir gestionar citas; agendar, reagendar, cancelar y campos específicos son candidatos pendientes de validar. | T57; prototipo no recorrido | CLAR-40, CLAR-47, CLAR-60 | G/M (no confirmado), M | Propuesto; pendiente |
| RS-RF-09 | RU-03 | CUANDO se agende una cita para un paciente nuevo, el sistema debe permitir registrarlo sólo con nombre y teléfono y completar sus datos después. | Prototipo no recorrido; Sup. G | CLAR-40, CLAR-60 | G/M (no confirmado) | Propuesto; pendiente |
| RS-RF-10 | RU-03 | El sistema debe permitir abrir una consulta sin cita previa. | T58 | — | M | Derivado; pendiente de ratificación |
| RS-RF-11 | RU-04 | El sistema debe capturar fecha, síntomas, enfermedades, antecedentes heredofamiliares, graduación, observaciones y análisis preliminar; además, los campos clínicos del ejemplo: mascotas, deporte, actividades, pasatiempo, horas frente a pantallas, hábito de lectura, antecedentes visuales, diagnóstico de salud, anexos oculares, pruebas preliminares y prescripción. Ver detalle RS-RF-65 a 69. Los datos comerciales del formato se validarán por separado. | T09,T25,T26,T45 | CLAR-37, CLAR-48 | A/R, M, R | Derivado; pendiente de ratificación |
| RS-RF-12 | RU-04 | El sistema debe registrar qué optometrista realizó cada consulta. | T22, Obs. NOM-004 | CLAR-47, CLAR-54, CLAR-60 | A/R, Analista | Propuesto; pendiente |
| RS-RF-13 | RU-04 | El sistema debe impedir que recepción vea el expediente clínico. | T61 | — | M | Derivado; pendiente de ratificación |
| RS-RF-14 | RU-04 | Propuesta: CUANDO se corrija una consulta terminada, el sistema debe restringir la corrección al optometrista responsable o dueño, si se aprueba DA-02. Conservación de versiones, motivo y usuario pendientes de especificación. | DA-02,DA-09 | CLAR-07, CLAR-41, CLAR-54, CLAR-60 | Analista | Propuesto; pendiente |
| RS-RF-15 | RU-04 | El sistema debe impedir borrar información clínica; sólo debe permitir anularla con motivo. | DA-09 | CLAR-41, CLAR-54, CLAR-60 | Analista | Propuesto; pendiente |
| RS-RF-16 | RU-05 | El sistema debe permitir generar una receta tras la consulta con paciente, fecha, DIP, altura y, por ojo, esfera, cilindro, eje y adición. Material y recomendación por confirmar. | T10,T27 | CLAR-01, CLAR-02, CLAR-52 | A/R, R | Derivado; pendiente de ratificación |
| RS-RF-17 | RU-05 | DONDE exista cilindro, el sistema debe permitir registrar el eje correspondiente; sin cilindro debe omitirlo. Esfera y cilindro se registran independientemente. Obligatoriedad exacta por validar. | T27 | CLAR-52 | A/R | Derivado; pendiente de ratificación |
| RS-RF-18 | RU-05 | El sistema debe imprimir la receta omitiendo Rx-Paciente cuando el nombre ya figure en el encabezado. La inclusión de cédula se mantiene pendiente de revisión; por ahora no se solicita. | T40,T43 | CLAR-52 | F/G, M | Derivado; pendiente de ratificación |
| RS-RF-19 | RU-06 | El sistema debe administrar un catálogo de armazones, micas, accesorios y servicios (consulta), con un catálogo base precargado y editable. | T02, T29, DA-12 | CLAR-04, CLAR-39, CLAR-60 | A/R, Analista, R | Propuesto; pendiente |
| RS-RF-20 | RU-06 | El sistema debe registrar modelo, color y material como atributos de variante de armazón; marca y bisagra como atributos relevantes de costo. La entrevista indica que el tamaño no modifica el costo, pero no define si identifica otro producto. | T15,T63 | CLAR-27, CLAR-61 | M, R | Derivado; pendiente de ratificación |
| RS-RF-21 | RU-06 | El sistema debe describir cada mica por material, tipo y tratamientos. | T28 | CLAR-03 | A/R | Derivado; pendiente de ratificación |
| RS-RF-22 | RU-06 | El sistema debe registrar para cada producto su costo y su precio de venta. | T36, DA-03 | CLAR-05, CLAR-06, CLAR-60 | A/R, Analista | Propuesto; pendiente |
| RS-RF-23 | RU-06 | Propuesta: CUANDO cambie el costo o precio de un producto, el sistema debe preservar los importes históricos de las ventas registradas. | T36,DA-03; derivación adicional | CLAR-06, CLAR-60 | A/R, Analista | Propuesto; pendiente |
| RS-RF-24 | RU-07 | El sistema debe registrar cada venta con paciente, sucursal, partidas (armazón, lente, mica, accesorio o consulta), fecha, total, anticipo y saldo. | T12, T29 | CLAR-08 | A/R, R | Derivado; pendiente de ratificación |
| RS-RF-25 | RU-07 | DONDE la óptica tenga activada la bonificación de la consulta, CUANDO el paciente compre lentes, el sistema debe descontar la consulta de la venta. | T29, T60, DA-07 | CLAR-58, CLAR-60 | A/R, Analista, M | Propuesto; pendiente |
| RS-RF-26 | RU-07 | CUANDO un usuario con permiso cambie el precio o aplique un descuento, el sistema debe pedir un motivo y conservar el precio de lista. | T48, T49, T67, DA-04 | CLAR-06, CLAR-47, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RF-27 | RU-07 | El sistema debe registrar en cada venta quién la hizo, quién cobró cada pago y quién entregó. | T50, DA-08 | CLAR-09, CLAR-33, CLAR-47, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RF-28 | RU-07 | CUANDO se cambie una partida de una venta ya registrada, el sistema debe conservar la partida original como cancelada, con motivo y usuario. | Sup. G | CLAR-25, CLAR-60 | G/M (no confirmado) | Propuesto; pendiente |
| RS-RF-29 | RU-08 | El sistema debe aceptar pagos en efectivo, tarjeta y transferencia. | T51 | CLAR-11 | M | Derivado; pendiente de ratificación |
| RS-RF-30 | RU-08 | CUANDO se registre un anticipo o abono, el sistema debe aplicarlo a una venta, guardar fecha, monto, forma de pago y paciente, y emitir un recibo foliado. | T13, T24, T68 | CLAR-33 | A/R, M, R | Derivado; pendiente de ratificación |
| RS-RF-31 | RU-08 | El sistema debe generar los folios de recibo consecutivos por sucursal, sin permitir editarlos ni reutilizarlos. | DA-10 | CLAR-28, CLAR-54, CLAR-60 | Analista | Propuesto; pendiente |
| RS-RF-32 | RU-08 | El sistema debe mostrar el saldo pendiente de cada venta y el estado de cuenta de cada paciente. | T39 | — | A/R | Derivado; pendiente de ratificación |
| RS-RF-33 | RU-08 | Propuesta: CUANDO se autorice cancelar un recibo, el sistema debe registrar la cancelación y ajustar sus efectos conforme a la regla que se apruebe. Motivo, usuario y reversión son candidatos. | T62; derivación | CLAR-28, CLAR-54, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RF-34 | RU-09 | El sistema debe identificar una caja por sucursal para la óptica piloto; apertura y fondo inicial por confirmar. | T62 | CLAR-44 | M | Derivado; pendiente de ratificación |
| RS-RF-35 | RU-09 | El sistema debe asociar cada cobro a la caja abierta de su sucursal. | T52, T68 | CLAR-10, CLAR-44, CLAR-60 | M | Derivado; pendiente de ratificación |
| RS-RF-36 | RU-09 | CUANDO se haga el corte, el sistema debe mostrar lo esperado por forma de pago, pedir lo contado y registrar la diferencia con un motivo. | T52, T68, DA-15 | CLAR-10, CLAR-44, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RF-37 | RU-09 | El sistema debe permitir el corte sólo al dueño o a quien él autorice. | T52; propuesta de delegación | CLAR-47, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RF-38 | RU-10 | El sistema debe administrar uno o más laboratorios con nombre y dirección. | T38, T54, DA-05 | CLAR-46, CLAR-60 | A/R, Analista, M | Propuesto; pendiente |
| RS-RF-39 | RU-10 | CUANDO una venta incluya lentes por fabricar, el sistema debe generar un pedido al laboratorio elegido, con la receta, el armazón y notas. | T08, T10, T55 | CLAR-17, CLAR-22, CLAR-40, CLAR-57, CLAR-60 | M, R | Derivado; pendiente de ratificación |
| RS-RF-40 | RU-10 | El sistema debe permitir que el pedido lleve un armazón del paciente, sin afectar inventario ni costo. | T53; nota del analista | CLAR-12, CLAR-17, CLAR-60 | M | Derivado; pendiente de ratificación |
| RS-RF-41 | RU-10 | El sistema debe imprimir el pedido con los mismos datos que hoy se anotan en el block de recetas. | T55 | CLAR-17 | M | Derivado; pendiente de ratificación |
| RS-RF-42 | RU-10 | El sistema debe permitir consultar los pedidos recibidos; los estados adicionales enviado, entregado o devuelto se proponen para validación. | T18; derivación | CLAR-40, CLAR-57, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RF-43 | RU-11 | El sistema debe registrar compras al laboratorio, de contado o a crédito, con el ticket o la factura que las respalda. | T32, T33 | CLAR-16 | A/R | Derivado; pendiente de ratificación |
| RS-RF-44 | RU-11 | CUANDO llegue mercancía, el sistema debe permitir comparar lo recibido con lo indicado en el ticket o la factura y registrar diferencias. | T34 | — | A/R | Derivado; pendiente de ratificación |
| RS-RF-45 | RU-11 | CUANDO un producto llegue con una anomalía, el sistema debe registrar su devolución al laboratorio. | T35 | CLAR-13 | A/R | Derivado; pendiente de ratificación |
| RS-RF-46 | RU-11 | El sistema debe llevar el saldo por pagar a cada laboratorio y registrar los pagos que se le hacen. | T32 | CLAR-16, CLAR-60 | A/R | Derivado; pendiente de ratificación |
| RS-RF-47 | RU-12 | El sistema debe listar los pedidos que el laboratorio ya entregó y que faltan por avisar o entregar. | T18 | — | R | Derivado; pendiente de ratificación |
| RS-RF-48 | RU-12 | CUANDO se marque un pedido como recibido, el sistema debe dejar pendiente el aviso de "lentes listos". | T17, T57 | CLAR-51, CLAR-60 | M, R | Derivado; pendiente de ratificación |
| RS-RF-49 | RU-12 | El sistema debe registrar la entrega con fecha, usuario y lugar: sucursal, punto de encuentro o domicilio. | T17, DA-08 | CLAR-34, CLAR-47, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RF-50 | RU-12 | CUANDO se intente entregar una venta con saldo pendiente, el sistema debe pedir autorización y registrar quién autorizó. | Sup. G | CLAR-23, CLAR-60 | G/M (no confirmado) | Propuesto; pendiente |
| RS-RF-51 | RU-13 | El sistema debe generar avisos de lentes listos, recordatorio de cita y recordatorio de pago pendiente, a partir de plantillas. | T57 | CLAR-20, CLAR-62, CLAR-60 | M | Derivado; pendiente de ratificación |
| RS-RF-52 | RU-13 | CUANDO el usuario inicie un aviso, el sistema debe facilitar el envío manual mediante WhatsApp con un clic, sin envío automático. No debe inferirse envío exitoso por abrir WhatsApp; el mecanismo de confirmación queda pendiente. | T65 | CLAR-51 | M | Derivado; pendiente de ratificación |
| RS-RF-53 | RU-14 | El sistema debe llevar la existencia de cada producto por sucursal. | T14, T19 | CLAR-42, CLAR-60 | R | Derivado; pendiente de ratificación |
| RS-RF-54 | RU-14 | CUANDO se registre una venta o una recepción de compra, el sistema debe restar o sumar la existencia. | T14 | CLAR-24, CLAR-38, CLAR-42, CLAR-60 | R | Derivado; pendiente de ratificación |
| RS-RF-55 | RU-14 | El sistema debe permitir ajustes de inventario con motivo sólo a los roles autorizados. | Sup. G, DA-11 | CLAR-38, CLAR-47, CLAR-60 | Analista, G/M (no confirmado) | Propuesto; pendiente |
| RS-RF-56 | RU-14 | El sistema debe permitir capturar un conteo físico y mostrar las diferencias con la existencia registrada. | T64 | CLAR-38, CLAR-60 | M | Derivado; pendiente de ratificación |
| RS-RF-57 | RU-15 | CUANDO un paciente requiera factura, el sistema debe generar un ticket con los datos que necesita el contador y marcar la venta como "por facturar". | T16, T37 | CLAR-29, CLAR-30, CLAR-59, CLAR-60 | A/R, R | Derivado; pendiente de ratificación |
| RS-RF-58 | RU-16 | El sistema debe mostrar al dueño ventas, cobros y saldos por sucursal y de toda la óptica, en un rango de fechas. | T04, T23 | CLAR-50, CLAR-60 | A/R, R | Derivado; pendiente de ratificación |
| RS-RF-59 | RU-17 | El sistema debe asignar a cada usuario uno o más roles y una o más sucursales. | T03, T41, DA-01 | CLAR-47, CLAR-60 | Analista, M, R | Propuesto; pendiente |
| RS-RF-60 | RU-17 | El sistema debe permitir cada acción sólo si el rol del usuario tiene ese permiso, y permitir al dueño otorgar permisos adicionales. | T05, T49, DA-04 | CLAR-47, CLAR-60 | Analista, M, R | Propuesto; pendiente |
| RS-RF-61 | RU-17 | El sistema debe registrar en bitácora quién crea, modifica, cancela o anula ventas, cobros, movimientos de inventario y expedientes, con fecha y hora. | T05, T14, DA-11 | CLAR-47, CLAR-54, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RF-62 | RU-18 | El sistema debe permitir dar de alta ópticas, cada una con sus sucursales, usuarios y datos. | T20, DA-13 | CLAR-36, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RF-63 | RU-18 | El sistema debe controlar la suscripción mensual de cada óptica. | T20 | CLAR-36, CLAR-60 | R | Derivado; pendiente de ratificación |
| RS-RF-64 | RU-19 | El sistema debe importar pacientes desde Excel, permitiendo relacionar las columnas del archivo con los campos del paciente. | T04, T21, DA-14 | CLAR-18, CLAR-19, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RF-65 | RU-04 | El sistema debe registrar la graduación anterior del paciente. | T25 | CLAR-48 | A/R | Derivado; pendiente de ratificación |
| RS-RF-66 | RU-04 | El sistema debe permitir registrar queratometría. | T25 | CLAR-48 | A/R | Derivado; pendiente de ratificación |
| RS-RF-67 | RU-04 | El sistema debe permitir registrar retinoscopia. | T25 | CLAR-48 | A/R | Derivado; pendiente de ratificación |
| RS-RF-68 | RU-04 | El sistema debe registrar agudeza visual con y sin corrección, estenopeico y final, por O.D., O.I. y A.O. | T25 | CLAR-48 | A/R | Derivado; pendiente de ratificación |
| RS-RF-69 | RU-04 | El sistema debe registrar graduación final: esfera, cilindro, eje, ADD, altura y DIP. | T25 | CLAR-48 | A/R | Derivado; pendiente de ratificación |
| RS-RF-70 | RU-06 | El sistema debe permitir registrar el precio negociado de una venta; política de lista y descuento pendiente. | T47,T48,T49,T67 | CLAR-06 | M | Derivado; pendiente de ratificación |
| RS-RF-71 | RU-20 | El sistema debe integrar los registros de pacientes, consulta, venta, cobro y entrega, de acuerdo con las relaciones que se validen. | T07,T19 | CLAR-60 | R | Derivado; pendiente de ratificación |
| RS-RF-72 | RU-07 | El sistema debe permitir cobrar la consulta cuando corresponda, incluso sin compra de lentes; reglas de casos atípicos por definir. | T29,T60 | CLAR-37, CLAR-58 | A/R, M | Derivado; pendiente de ratificación |
| RS-RF-73 | RU-09 | El sistema debe permitir realizar un corte de caja diario para la piloto. | T52,T68 | CLAR-44 | M | Derivado; pendiente de ratificación |
| RS-RF-74 | RU-01 | El sistema debe permitir registrar opcionalmente la dirección del paciente. | T11,T46 | CLAR-56 | M, R | Derivado; pendiente de ratificación |

### 3.3 RS-RNF

| ID | Enunciado | Categoría | Origen | Brechas | Fuente | Estado |
|---|---|---|---|---|---|---|
| RS-RNF-01 | El sistema debe impedir el acceso de recepción al expediente clínico; política para otros roles, registro de accesos y obligaciones legales por verificar. | Privacidad | T61; Obs. LFPDPPP | CLAR-21, CLAR-47, CLAR-54, CLAR-60 | Analista, M | Propuesto; pendiente |
| RS-RNF-02 | Candidato normativo: conservar expedientes conforme al plazo legal aplicable; las notas citan cinco años y no borrado. Verificar vigencia, alcance y condiciones antes de aprobar. | Retención | Obs. NOM-004,DA-09 | CLAR-41, CLAR-54, CLAR-60 | Analista | Propuesto; pendiente |
| RS-RNF-03 | El sistema debe cumplir con el aislamiento total de datos entre ópticas: ningún usuario ve datos de una óptica a la que no pertenece. | Seguridad | T20, DA-13 | CLAR-36, CLAR-47, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RNF-04 | El sistema debe cumplir con autenticación de doble factor para todos los usuarios de las ópticas. | Seguridad | T01, DA-13 | CLAR-47, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RNF-05 | El sistema debe cumplir con la integridad de folios y bitácora: ningún usuario, ni siquiera el dueño, puede editar un folio emitido ni un registro de bitácora. | Integridad | T01, DA-10, DA-11 | CLAR-54, CLAR-60 | Analista, R | Propuesto; pendiente |
| RS-RNF-06 | El sistema debe satisfacer el objetivo de disponibilidad durante la operación de las sucursales; métrica y recuperación por definir. | Disponibilidad | T01,T04 | CLAR-35, CLAR-53 | R | Derivado; pendiente de ratificación |
| RS-RNF-07 | El sistema debe cumplir con un tiempo de respuesta y un volumen de datos por definir. **Incompleto:** falta la métrica. | Rendimiento | Sesión 2 sin respuesta; volumen y rendimiento | CLAR-35 | Contexto / pregunta pendiente | Propuesto; pendiente |
| RS-RNF-08 | El sistema debe cumplir con importar el volumen actual de pacientes de la piloto en un tiempo por definir. **Incompleto:** falta la métrica. | Migración | T04 | CLAR-19, CLAR-35 | R | Derivado; pendiente de ratificación |
| RS-RNF-09 | El sistema debe proteger la información contra accesos no autorizados durante la operación; controles y pruebas por definir. | Seguridad | T01,T05 | CLAR-47, CLAR-54 | R | Derivado; pendiente de ratificación |
| RS-RNF-10 | El sistema debe preservar la integridad de los datos al almacenarlos y modificarlos; criterios de comprobación pendientes. | Integridad | T01 | CLAR-54 | R | Derivado; pendiente de ratificación |
| RS-RNF-11 | Candidato: el sistema debe funcionar en los dispositivos y navegadores que se acuerden; matriz de compatibilidad pendiente. | Compatibilidad | Sesión 2; propuesta | CLAR-55, CLAR-60 | Analista | Propuesto; pendiente |


## 4. Catálogo de brechas

Todas NEEDS CLARIFICATION. Las alternativas son hipótesis para discusión, no necesariamente propuestas textuales del cliente. Se preserva la numeración A y se agregan brechas faltantes; varias preguntas B se distribuyen entre las existentes.

| Código | Ambigüedad | Opciones / estado | Impacto | Pregunta | Origen |
|---|---|---|---|---|---|
| CLAR-01 | Una receta o varias por uso (lejos, cerca, sol) | A: una receta por consulta. B: una receta por cada par de lentes. | Cambia la captura de la graduación y cuántos pedidos genera una venta. | ¿Hace una sola receta o una por cada par? (llevar dos ejemplos) — #1 | T42 |
| CLAR-02 | Recomendación del lente en la receta | A: se imprime para el laboratorio. B: es sólo interna. | Cambia el formato impreso de la receta. | ¿La recomendación del lente se imprime en la receta? — #2 | T44 |
| CLAR-03 | Efecto de la graduación en el precio de la mica | A: no influye. B: sube a partir de ciertos valores. | No se puede cotizar la mica de forma consistente. | ¿Desde qué valores cuesta más la mica? — #3 | G #13 |
| CLAR-04 | Lentes de contacto | A: se venden en la v1. B: fuera de alcance. | Cambia catálogo, receta e inventario (caducidad). | ¿Venden o planean vender lentes de contacto? — #4 | G #15 |
| CLAR-05 | Precios por sucursal | A: iguales en ambas. B: distintos por sucursal. | Cambia el modelo del catálogo de precios. | ¿Cada sucursal tiene precios distintos? — #5 | G bloque 2 |
| CLAR-06 | Modelo de precios | A: costo + precio de lista + descuento con motivo (DA-03). B: precio libre por venta. | No se puede acordar una referencia común de descuentos; el margen requiere costo y precio real. | ¿Le funciona tener precio de lista y negociar sólo con descuento? — #6 | T47–T49 |
| CLAR-07 | Quién corrige una consulta terminada | A: el optometrista que la hizo y el dueño (DA-02). B: sólo quien la hizo. | Define permisos sobre el expediente. | Confirmar DA-02 — #7 | Nota bloque 1 |
| CLAR-08 | Presupuesto firmado antes de la venta | A: presupuesto aparte firmado. B: la venta impresa sirve de presupuesto. C: no se firma. | Cambia los documentos de la venta. | ¿El paciente firma un presupuesto? ¿Qué dice? — #8 | G #8 |
| CLAR-09 | Comisiones | A: no hay comisiones. B: hay, con fórmula por definir. | Define si se calcula un reporte de comisiones. | ¿Pagan comisiones? ¿Cómo se calculan? — #9 | T50 |
| CLAR-10 | Movimientos de caja distintos al cobro | Retiros del dueño, gastos menores, pagos al laboratorio: no indicado. | El corte no cuadraría si hay salidas de efectivo sin registrar. | ¿Qué otros movimientos de efectivo hacen? — #10 | G bloque 3 |
| CLAR-11 | Saldo a favor del paciente | A: se acepta. B: no se acepta. | Cambia la aplicación de pagos y devoluciones. | ¿Aceptan saldo a favor? — #11 | T51 |
| CLAR-12 | Armazón del paciente que se rompe al montar | No indicado. | No se sabe si se pide una firma de deslinde al recibir el armazón. | ¿Quién responde si se rompe? ¿Firma algo el paciente? — #12 | T53 |
| CLAR-13 | Notas de crédito del laboratorio | A: a una compra específica. B: al saldo general. | El saldo por pagar al laboratorio puede quedar mal. | ¿Cómo emite y aplica el laboratorio las notas de crédito? — #13 | G #7 |
| CLAR-14 | Garantía al paciente | Plazo y cobertura no indicados; el laboratorio puede cubrirla o cobrarla. | No se sabe cuándo procede una garantía ni quién paga. | ¿Qué garantía dan y quién la cubre? — #14 | G #16 |
| CLAR-15 | Paciente que no se adapta al lente | A: rehacer sin costo. B: cobrar la diferencia. | Define si hay pedidos de rehechura y cómo se cobran. | ¿Qué hacen si el paciente no se adapta? — #15 | G bloque 4 |
| CLAR-16 | Días de crédito del laboratorio | No indicado. | No se pueden calcular vencimientos de la deuda. | ¿Cuántos días de crédito les dan? — #16 | T54 |
| CLAR-17 | Contenido físico y formato del pedido | A: se envían armazones del inventario. B: el laboratorio los pone. | Cambia el movimiento de inventario y el formato impreso. | ¿Envían armazones con el pedido? Pedir una hoja del block — #17 | T55 |
| CLAR-18 | Numeración previa de expedientes | A: conservar los números existentes. B: el sistema asigna nuevos. | Afecta la identificación de pacientes al migrar. | ¿Ya numeran sus expedientes? — #18 | G #10 |
| CLAR-19 | Volumen y datos a migrar | No indicado. | No se puede dimensionar la importación (RS-RNF-08). | ¿Cuántos pacientes tienen y qué datos pasarán? — #19 | G bloque 5 |
| CLAR-20 | Plazos de recordatorios | Revisión periódica y saldo vencido: plazos no indicados. | No se puede definir la programación de recordatorios, incluso manuales. | ¿Cada cuánto recomiendan revisión? ¿A cuántos días avisan del saldo? — #20 | G bloque 5, T57 |
| CLAR-21 | Aviso de privacidad y forma de aceptarlo | A: firma en papel. B: aceptación en pantalla. Redacción: no indicado. | No se puede definir el flujo de consentimiento ni evaluar el eventual bloqueo de consulta. | ¿Quién redacta el aviso y cómo lo acepta el paciente? — #21 | T56 |
| CLAR-22 | Anticipo mínimo para enviar el pedido | A: cualquier anticipo. B: un mínimo. | Define si el pedido se bloquea por falta de anticipo. | ¿Hay anticipo mínimo? — #22 | Sup. G |
| CLAR-23 | Entrega con saldo pendiente | A: se permite con autorización. B: no se permite. | Define la validación al entregar. | ¿Entregan con saldo? ¿Quién autoriza? — #23 | Sup. G |
| CLAR-24 | Venta sin existencia | A: se permite (por pedido). B: no se permite. | Define si la existencia puede quedar negativa. | ¿Venden armazones que no tienen? — #24 | Sup. G, T64 |
| CLAR-25 | Cambios a una venta hecha | A: cancelar partida y agregar otra. B: otro procedimiento. | Define cómo se corrige una venta sin perder trazabilidad. | ¿Qué hacen hoy cuando cambian algo de la venta? — #25 | Sup. G |
| CLAR-26 | Devoluciones y unión de duplicados | Quién registra devoluciones y quién une duplicados: no confirmado. | Define permisos. | ¿Quién registra devoluciones? ¿Quién une duplicados? — #26 | Sup. G |
| CLAR-27 | Qué es un armazón distinto | Modelo + color (supuesto) + material (T63); marca y bisagra (T15). | Cambia cómo se dan de alta productos y cómo se cuenta el inventario. | Pedir varios armazones de ejemplo — #27 | T15, T63 |
| CLAR-28 | Cancelación de recibos | A: sólo antes del corte. B: también después, con autorización. | Riesgo de alterar un corte ya cerrado. | El analista propone la regla y la valida con la óptica (agregar a la lista de la próxima entrevista) | T62 |
| CLAR-29 | Tasa de IVA por concepto | No indicado. | El ticket no puede desglosar impuestos. | ¿Qué IVA aplica a cada concepto? — C1 | G #4 |
| CLAR-30 | Datos que necesita el contador para facturar | No indicado. | El ticket puede no servir para facturar. | ¿Qué datos necesita del ticket? — C2 | T16, T37 |
| CLAR-31 | Reportes mensuales para el contador | No indicado. | No se sabe qué reportes construir. | ¿Qué reporte le sirve y en qué formato? — C3 | G |
| CLAR-32 | Menores de edad | A: se guardan datos del tutor. B: no aplica. | El consentimiento de un menor lo da su tutor. | ¿Atienden menores? ¿Registran al tutor? | Sesión 2 sin respuesta |
| CLAR-33 | Un pago para varias ventas | A: un pago se reparte entre ventas. B: un pago por venta. | Cambia la aplicación de abonos. | ¿Un paciente puede pagar varias ventas con un solo pago? | Sesión 2 sin respuesta |
| CLAR-34 | Constancia de entrega y lentes no recogidos | No indicado. | No se sabe si se pide firma de recibido ni qué pasa con lo no recogido. | ¿El paciente firma de recibido? ¿Qué hacen si no recoge? | Sesión 2 sin respuesta |
| CLAR-35 | Volumen de operación y rendimiento esperado | No indicado. | Los RNF de rendimiento y disponibilidad quedan sin métrica. | ¿Cuántas ventas, consultas y usuarios hay al día por sucursal? | Sesión 2 sin respuesta |
| CLAR-36 | Modelo de renta para otras ópticas | Planes, precio y forma de cobro: no indicados. | No se puede definir la suscripción (RS-RF-63). | Decisión del negocio del analista: definir planes antes de construir la plataforma. | T20 |
| CLAR-37 | Casos atípicos de consulta | Examen sin compra, sólo revisión, receta externa: no indicados. | La consulta y la venta pueden no cubrir estos casos. | ¿Qué hacen cuando el paciente trae receta de otro lado o sólo se revisa? | Sesión 2 sin respuesta |
| CLAR-38 | Mermas, conteos y traspasos | No hay proceso actual (T30, T64). | Ajustes y conteos se diseñarían sin práctica previa. | ¿Mueven armazones entre sucursales? ¿Cada cuánto contarían? | T30, T64 |
| CLAR-39 | Accesorios | Identificación y precio no indicados. | El catálogo de accesorios queda incompleto. | ¿Qué accesorios venden y cómo los identifican? | Sesión 2 sin respuesta |
| CLAR-40 | Pasos del prototipo sin validar | Receta, pedido y recepción vistos sin aprobar; cita, consulta y entrega sin recorrer. | Los requerimientos ligados no tienen validación del cliente. | Recorrerlos en la próxima sesión — #28, #29 | Prototipo |
| CLAR-41 | Plazo de resguardo del expediente | La NOM-004 da un mínimo de 5 años; el tratamiento al vencer o si la óptica deja el servicio no está definido. | Define la retención y la salida de datos de una óptica. | ¿Qué pasa con los expedientes si la óptica cancela el servicio? | Obs. NOM-004, T20 |
| CLAR-42 | Inventario de micas | A: se tienen micas en existencia. B: siempre se piden al laboratorio. | Define si las micas llevan existencia. | ¿Tienen micas en existencia o siempre las piden? | Sesión 2 sin respuesta |
| CLAR-43 | Coincidencia de duplicados | Aviso sin algoritmo confirmado | Identificación | ¿Qué campos y umbrales identifican posibles duplicados? | T66 |
| CLAR-44 | Fondo inicial y apertura de caja | Una caja por sucursal; fondo no ratificado | Conciliación | ¿Se usa fondo inicial y quién abre la caja? | T62 |
| CLAR-45 | Intercambio de pacientes | Separados en piloto; configurable propuesto | Permisos y datos | ¿Se permitirá compartir pacientes? | T23,T59,DA-06 |
| CLAR-46 | Varios laboratorios | Uno actual; varios propuestos | Proveedores | ¿Se requiere manejar más de uno? | T54,DA-05 |
| CLAR-47 | Permisos y controles | Acceso clínico restringido; matriz pendiente | Seguridad | ¿Quién puede vender, cobrar, agendar, corregir, autorizar y auditar? | T05,T50,T61 |
| CLAR-48 | Formato clínico y documentos | Muestras referidas, no inspeccionadas | Campos y aceptación | ¿Se pueden ratificar muestras anonimizadas de Excel, receta, expediente, nota y recibo? | T21,T25,T26,T45 |
| CLAR-49 | Asistentes y memoria | Registro inconsistente y respuestas recordadas | Fiabilidad | ¿Quién asistió y qué respuestas ratifica el interesado? | Cronología; S3 M |
| CLAR-50 | Reportes operativos | No definidos | Gestión | ¿Qué reportes y filtros necesita el dueño? | T04,T23; sesión 2 |
| CLAR-51 | Confirmación de envío | Clic manual; confirmación no definida | Avisos perdidos | ¿Cómo se confirma que el mensaje se envió realmente? | T65 |
| CLAR-52 | Receta y cédula | Material en notas iniciales; cédula por ahora no | Formato y cumplimiento | ¿Qué datos definitivos debe incluir la receta y qué exige la normativa aplicable? | T10,T27,T43,T44 |
| CLAR-53 | Disponibilidad y recuperación | Objetivo y horario no indicados | Continuidad | ¿Qué disponibilidad, horario, recuperación y pérdida de datos son aceptables? | T01 |
| CLAR-54 | Integridad y auditoría | Controles propuestos | Trazabilidad | ¿Qué operaciones y accesos se auditan y cómo se verifica integridad? | T01,T05,T14,DA-10,DA-11 |
| CLAR-55 | Infraestructura y compatibilidad | Web y dispositivos no ratificados | Arquitectura | ¿Qué dispositivos, conexión e infraestructura se necesitan? | Sesión 2; DA-13 |
| CLAR-56 | Datos obligatorios | Dirección opcional; otros campos sin obligatoriedad explícita | Captura | ¿Qué campos son obligatorios? | T11,T46 |
| CLAR-57 | Identificación de pedido y recepción | Sin regla de asociación ni responsable | Seguimiento | ¿Cómo se liga el pedido al paciente, quién recibe y cómo registra diferencias? | T17,T18,T34; sesión 2 |
| CLAR-58 | Cobro de consulta | Piloto no cobra con compra; configuración propuesta | Reglas comerciales | ¿Cómo se configura y aplica la bonificación? | T29,T60,DA-07 |
| CLAR-59 | Criterios fiscales y cancelación | Proceso por contador; cancelación sin definir | Facturación | ¿Cuándo se factura y cómo se cancelan ventas facturadas? | T16,T37; sesión 2 |
| CLAR-60 | Validación de diseños y decisiones | Propuestas no ratificadas | Implementación prematura | ¿Qué propuestas aprueba el responsable y con qué criterios? | DA-01–DA-15 |
| CLAR-61 | Identificación física de armazones | Etiqueta o código no definidos | Inventario | ¿Cómo se etiqueta y qué atributos identifican la variante? | T15,T63; sesión 2 |
| CLAR-62 | Canales y plazos de avisos | WhatsApp manual; otros canales no indicados | Comunicación | ¿Qué textos, canales y periodicidad se necesitan? | T17,T57,T65 |


## 5. Registro de exclusiones y decisiones

Ningún turno numerado se elimina; T21 se mantiene como contexto y CLAR-48. Las propuestas tecnológicas (React, Vite, Cloudflare, Supabase, Stripe, RLS, 2FA, modo claro/oscuro, activación por correo) no se atribuyen al cliente. Las referencias legales no han sido comprobadas. Las decisiones siguientes son propuestas pendientes (CLAR-60), incluso cuando proceden de documentos anteriores.

### Registro de decisiones del analista

| Código | Decisión | Por qué | Origen |
|

## 6. Autoverificación y reconciliación

### Correspondencia orientativa B → C

Relación por capacidad principal, no equivalencia literal. Las filas C pueden cubrir varias B; la correspondencia no constituye verificación semántica exhaustiva.

| ID B | ID C principal |
|---|---|
| RU-01 | RU-20 |
| RU-02 | RU-16 |
| RU-03 | RU-18 |
| RU-04 | RU-01 |
| RU-05 | RU-01 |
| RU-06 | RU-03 |
| RU-07 | RU-04 |
| RU-08 | RU-04 |
| RU-09 | RU-05 |
| RU-10 | RU-14 |
| RU-11 | RU-06 |
| RU-12 | RU-06 |
| RU-13 | RU-07 |
| RU-14 | RU-08 |
| RU-15 | RU-09 |
| RU-16 | RU-15 |
| RU-17 | RU-10 |
| RU-18 | RU-11 |
| RU-19 | RU-11 |
| RU-20 | RU-10 |
| RU-21 | RU-12 |
| RU-22 | RU-13 |
| RU-23 | RU-21 |
| RU-24 | RU-04 |
| RS-RF-01 | RS-RF-03 |
| RS-RF-02 | RS-RF-58 |
| RS-RF-03 | RS-RF-03 |
| RS-RF-04 | RS-RF-01 |
| RS-RF-05 | RS-RF-01 |
| RS-RF-06 | RS-RF-74 |
| RS-RF-07 | RS-RF-02 |
| RS-RF-08 | RS-RF-10 |
| RS-RF-09 | RS-RF-11 |
| RS-RF-10 | RS-RF-11 |
| RS-RF-11 | RS-RF-11 |
| RS-RF-12 | RS-RF-11 |
| RS-RF-13 | RS-RF-11 |
| RS-RF-14 | RS-RF-65 |
| RS-RF-15 | RS-RF-66 |
| RS-RF-16 | RS-RF-67 |
| RS-RF-17 | RS-RF-68 |
| RS-RF-18 | RS-RF-69 |
| RS-RF-19 | RS-RF-11 |
| RS-RF-20 | RS-RF-16 |
| RS-RF-21 | RS-RF-16 |
| RS-RF-22 | RS-RF-16 |
| RS-RF-23 | RS-RF-17 |
| RS-RF-24 | RS-RF-17 |
| RS-RF-25 | RS-RF-18 |
| RS-RF-26 | RS-RF-19 |
| RS-RF-27 | RS-RF-20 |
| RS-RF-28 | RS-RF-21 |
| RS-RF-29 | RS-RF-53 |
| RS-RF-30 | RS-RF-54 |
| RS-RF-31 | RS-RF-54 |
| RS-RF-32 | RS-RF-22 |
| RS-RF-33 | RS-RF-22 |
| RS-RF-34 | RS-RF-70 |
| RS-RF-35 | RS-RF-26 |
| RS-RF-36 | RS-RF-24 |
| RS-RF-37 | RS-RF-24 |
| RS-RF-38 | RS-RF-24 |
| RS-RF-39 | RS-RF-72 |
| RS-RF-40 | RS-RF-25 |
| RS-RF-41 | RS-RF-30 |
| RS-RF-42 | RS-RF-30 |
| RS-RF-43 | RS-RF-30 |
| RS-RF-44 | RS-RF-32 |
| RS-RF-45 | RS-RF-30 |
| RS-RF-46 | RS-RF-29 |
| RS-RF-47 | RS-RF-34 |
| RS-RF-48 | RS-RF-73 |
| RS-RF-49 | RS-RF-36 |
| RS-RF-50 | RS-RF-57 |
| RS-RF-51 | RS-RF-38 |
| RS-RF-52 | RS-RF-38 |
| RS-RF-53 | RS-RF-43 |
| RS-RF-54 | RS-RF-43 |
| RS-RF-55 | RS-RF-43 |
| RS-RF-56 | RS-RF-44 |
| RS-RF-57 | RS-RF-44 |
| RS-RF-58 | RS-RF-45 |
| RS-RF-59 | RS-RF-39 |
| RS-RF-60 | RS-RF-40 |
| RS-RF-61 | RS-RF-47 |
| RS-RF-62 | RS-RF-49 |
| RS-RF-63 | RS-RF-49 |
| RS-RF-64 | RS-RF-51 |
| RS-RF-65 | RS-RF-51 |
| RS-RF-66 | RS-RF-51 |
| RS-RF-67 | RS-RF-52 |
| RS-RF-68 | RS-RF-13 |
| RS-RNF-01 | RS-RNF-01 |
| RS-RNF-02 | RS-RNF-09 |
| RS-RNF-03 | RS-RNF-06 |
| RS-RNF-04 | RS-RNF-10 |


### Correcciones principales

| Hallazgo | Resolución C |
|---|---|
| H01 duplicados | RF-02 elimina algoritmo inventado; CLAR-43. |
| H02 fondo de caja | RF-34 separa hecho y supuesto; CLAR-44. |
| H03 WhatsApp | RF-52 no equipara apertura con envío; CLAR-51. |
| H04 variantes | RF-20 separa costo e identidad; CLAR-27/61. |
| H05 recepción | Minuta y RU-07 restringen atribución de venta; CLAR-47. |
| H06 cédula | RF-18 conserva temporalidad y CLAR-52. |
| H07 responsables | RF-27 conserva DA-08 como propuesta. |
| H08 correcciones | RF-14 distingue autorización y versionado pendiente. |
| T25/T26 detalle | RF-11 y RF-65 a 69 preservan campos y mediciones. |
| RNF | Se distingue disponibilidad de compatibilidad y se añaden brechas de medición. |


### Estadísticas y controles

| Indicador | A (Claude) | B (ChatGPT) | C |
|---|---:|---:|---:|
| RU | 19 | 24 | 21 |
| RS-RF | 64 | 68 | 74 |
| RS-RNF | 8 | 4 | 11 |
| Total | 91 | 96 | 106 |
| Brechas | 42 | 48 | 62 |
| Turnos numerados | 68 | 68 | 68 |

**Verificación determinista:** 68 turnos distintos asignados a módulos; IDs de requerimientos únicos; referencias RU padre y CLAR existentes; turnos referenciados dentro de T01–T68.

**Pendiente:** auditoría semántica exhaustiva de cada relación, validación del interesado, comprobación de documentos R/A/G/F y normativa, criterios de aceptación y métricas, revisión de granularidad y aprobación de DA. La clasificación de fuente y correspondencias se deriva de la entrevista reconstruida; no acredita el origen externo. No se ha generado ni modificado el backlog ni el repositorio.

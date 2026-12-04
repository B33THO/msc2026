# Guía de entrevista — Óptica piloto

Oct 8, 2026 · @Alberto

## Objetivo de la reunión

Resolver las 16 preguntas abiertas y validar el prototipo para empezar la construcción sin dudas de negocio. Lo que se responda aquí actualiza `03_flujos_reglas.md` §19 y el modelo de datos.

| Dato | Detalle |
| --- | --- |
| Duración | 90 minutos (60 de preguntas, 30 del prototipo) |
| Asistentes de la óptica | Dueño, optometrista y una persona de recepción |
| Contador | Por separado; sus preguntas están en su propia sección |
| Materiales | Prototipo del flujo central (HTML o PDF), resumen de avance impreso, esta guía |
| Registro | Anotar la respuesta en la columna **Respuesta** de cada tabla; si queda pendiente, escribir quién la resuelve y para cuándo |

Orden sugerido: empezar con el optometrista (bloque 1), que puede retirarse antes; luego precios, venta, laboratorio y pacientes con el dueño y recepción; cerrar con el prototipo.

## Bloque 1 · Consulta y receta (con el optometrista)

Estas respuestas definen qué se captura en la consulta y qué se imprime en la receta. Tener a la mano una receta real y la historia clínica de ejemplo.

| # | Pregunta | Por qué la hacemos | Respuesta |
| --- | --- | --- | --- |
| 1 | En la receta aparece **Rx-Paciente**. ¿Qué significa? ¿Se sigue usando? | Si no se usa, se quita; si sí, hay que saber dónde capturarlo |  |
| 2 | En una misma consulta, ¿se da una graduación para lejos, otra para cerca y otra para sol? ¿Hay otros usos (computadora, manejo)? | El sistema genera una receta por cada uso |  |
| 9 | ¿La receta debe llevar la **cédula profesional** del optometrista? | Si sí, se pide al dar de alta al optometrista |  |
| 11 | La recomendación del lente (tipo de visión, material, tratamientos), ¿se imprime en la receta para el laboratorio o es sólo interna? | Define el formato impreso de la receta |  |
| — | ¿Qué campos de la historia clínica ya no usan, o cuáles faltan? | Es el momento de ajustar el formulario antes de construirlo |  |
| — | Cuando corrige una consulta ya terminada, ¿quién más debería poder hacerlo? | Hoy sólo el optometrista de la consulta y el dueño |  |

El número de la izquierda es el del pendiente en `03_flujos_reglas.md` §19; "—" es una pregunta nueva.

## Bloque 2 · Precios

La pregunta 13 es la más importante de la reunión: si el precio de la mica depende de la graduación, cambia cómo se calcula la venta. Pedir la lista de precios del laboratorio y la de la óptica.

| # | Pregunta | Por qué la hacemos | Respuesta |
| --- | --- | --- | --- |
| 3 | ¿El precio de la mica se arma con un precio base según material y tipo de visión, más el precio de cada tratamiento? | Es como lo modelamos; si no, hay que cambiarlo |  |
| 13 | ¿Una graduación alta o un cilindro grande cuesta más? ¿Desde qué valores? | Si sí, el precio depende de la receta y se necesita una tabla de rangos |  |
| 5 | ¿Cada armazón tiene su propio precio, o hay reglas por marca, material, bisagra o color? | Con reglas, el precio se calcula; sin ellas, se captura por producto |  |
| 15 | ¿Venden lentes de contacto, o planean hacerlo? | Llevan inventario, caducidad y una graduación distinta |  |
| — | ¿Cada sucursal tiene precios distintos, o son iguales? | El sistema permite precio por sucursal; confirmar si se usará |  |
| — | ¿Quién puede dar descuentos y hasta cuánto? | Hoy cualquier persona de recepción puede cambiar el precio, con motivo |  |

## Bloque 3 · Venta y cobro

Estas respuestas definen qué documentos imprime el sistema y qué se registra en cada venta. Pedir una nota y un recibo actuales.

| # | Pregunta | Por qué la hacemos | Respuesta |
| --- | --- | --- | --- |
| 8 | ¿El paciente firma un presupuesto antes de la venta? ¿Qué dice y quién lo guarda? | Si es un paso aparte, se modela un documento previo a la venta |  |
| 14 | ¿Necesitan saber quién hizo cada venta? ¿Pagan comisiones? ¿Cómo se calculan? | Agregaría un vendedor a la venta y reglas de comisión |  |
| — | ¿Qué formas de pago aceptan hoy? ¿Alguna además de efectivo, tarjeta y transferencia? | Son las tres previstas, más el saldo a favor |  |
| — | ¿Cuántas veces al día cortan caja? ¿Quién lo hace? | Define cuándo se abre y cierra la caja |  |
| — | ¿Qué movimientos de efectivo hacen además de cobrar: retiros del dueño, gastos menores, pagos al laboratorio? | Se activan sólo los que usen |  |

## Bloque 4 · Laboratorio

Estas respuestas cierran cuentas por pagar, garantías y devoluciones. Pedir un ticket o factura reciente del laboratorio y, si existe, una nota de crédito.

| # | Pregunta | Por qué la hacemos | Respuesta |
| --- | --- | --- | --- |
| 6 | ¿Aceptan hacer lentes en un armazón que trae el paciente? ¿Qué pasa si se rompe al montar? | Hoy el pedido sólo contempla armazones de la óptica |  |
| 7 | Cuando el laboratorio acepta una devolución, ¿emite nota de crédito? ¿La aplica a una compra específica o al saldo general? ¿Vale también para lentes defectuosos? | Define cómo baja la deuda con el laboratorio |  |
| 16 | ¿Qué garantía dan al paciente (plazo y qué cubre)? ¿El laboratorio la cubre o la cobra? | Define cuándo se puede hacer un pedido de garantía sin cobro |  |
| — | Si el paciente no se adapta (por ejemplo, al progresivo), ¿qué hacen hoy? ¿Se cobra la diferencia? | Es el caso de "rehechura" que ya contemplamos |  |
| — | ¿Trabajan con más de un laboratorio? ¿Cuántos días de crédito les dan? | Sirve para calcular vencimientos |  |
| — | ¿Cómo envían hoy el pedido al laboratorio (receta impresa, WhatsApp, mensajero)? | Define qué debe imprimir o enviar el sistema |  |

## Bloque 5 · Pacientes y privacidad

Estas respuestas definen cómo se arranca con los pacientes actuales y qué avisos envía el sistema. Pedir el aviso de privacidad vigente, si existe.

| # | Pregunta | Por qué la hacemos | Respuesta |
| --- | --- | --- | --- |
| 10 | ¿Ya numeran sus expedientes? ¿Quieren conservar esos números al pasar al sistema? | El sistema genera folios propios; conservar los anteriores requiere importarlos |  |
| 12 | ¿Tienen aviso de privacidad? ¿Cómo lo firma hoy el paciente: papel o digital? | Sin consentimiento registrado no se puede abrir una consulta |  |
| — | ¿Qué mensajes envían hoy por WhatsApp y en qué momento? | Las plantillas de avisos se arman con esos textos |  |
| — | ¿Cuántos pacientes tienen en Excel, por sucursal? ¿Qué datos quieren pasar al sistema? | Define cómo se cargan los datos actuales |  |
| — | ¿Cada cuánto recomiendan revisión? ¿A los cuántos días de saldo pendiente avisan? | Son los plazos de los recordatorios automáticos |  |

## Supuestos que decidimos y hay que confirmar

Tomamos estas decisiones con base en la primera entrevista; basta un sí o un ajuste para cada una. Leerlas en voz alta con el dueño.

| Supuesto | Referencia | ¿Se confirma? |
| --- | --- | --- |
| Se atiende a pacientes que llegan sin cita | 03 §2 |  |
| Cada sucursal maneja sus propios pacientes; no se comparten | 03 §17.4 |  |
| La consulta tiene costo y se bonifica si el paciente compra lentes | 03 §4 |  |
| No hay anticipo mínimo; el pedido se envía con cualquier anticipo | 03 §6 |  |
| Se pueden entregar lentes con saldo pendiente, registrando quién autorizó | 03 §9 |  |
| Recepción no ve el expediente clínico | 03 §17.2 |  |
| Una caja por sucursal, con fondo inicial; un recibo sólo se cancela antes del corte | 03 §12 |  |
| Cada modelo + color de armazón es un producto distinto | 03 §11.7 |  |
| No se vende sin existencia, salvo el inventario actual identificado con etiquetas | 03 §15.5 |  |
| Ajustes y conteos de inventario sólo los hace el dueño o a quien se los asigne | 03 §17.2 |  |
| Para cambiar una venta se cancela la partida y se agrega otra | 03 §6 |  |
| Recepción registra devoluciones; sólo el dueño une pacientes duplicados | 03 §17.2 |  |
| Los avisos se envían por WhatsApp con un clic, no en automático | 03 §16.1 |  |

## Recorrido del prototipo

Recorrer el flujo central con un caso real reciente de la óptica y marcar cada paso al terminarlo. En cada uno, preguntar: ¿esto es lo que hacen hoy? ¿falta o sobra algo?

- [ ] **Cita:** agendar con optometrista y sucursal; paciente nuevo sólo con nombre y teléfono.
- [ ] **Paciente:** alta completa y aviso de posible duplicado.
- [ ] **Consulta:** captura de la historia clínica y la graduación final.
- [ ] **Receta:** formato impreso para el laboratorio.
- [ ] **Venta:** precios, descuento con motivo y anticipo.
- [ ] **Pedido:** elegir laboratorio, notas y envío.
- [ ] **Recepción del pedido:** captura del costo del ticket y aviso de "lentes listos".
- [ ] **Entrega:** entrega con saldo y quién la autoriza.
- [ ] **Liquidación:** abono con recibo foliado y corte de caja.

Anotar aquí lo que la óptica pida cambiar:

-

## Preguntas para el contador

La facturación queda fuera de la v1, pero el sistema debe guardar el IVA correcto desde el primer día. Puede resolverse por llamada o correo.

| # | Pregunta | Por qué la hacemos | Respuesta |
| --- | --- | --- | --- |
| 4 | ¿Qué tasa de IVA aplica a cada concepto: armazones, micas, tratamientos, accesorios, consulta y reparaciones? | Cada producto guarda su tasa para desglosar el IVA |  |
| — | ¿Qué datos necesita del ticket para facturar? | El ticket debe incluirlos |  |
| — | ¿Qué reporte le sirve cada mes (ventas, cobros, compras)? ¿En qué formato? | Orienta los reportes de la siguiente versión |  |

## Documentos a solicitar y cierre

Salir de la reunión con estos documentos (foto o copia) y con fecha para lo que quede pendiente.

- [ ] Lista de precios del laboratorio (micas, tratamientos, armazones)
- [ ] Lista de precios de la óptica
- [ ] Una receta, una nota de venta y un recibo actuales
- [ ] Un ticket o factura y, si existe, una nota de crédito del laboratorio
- [ ] Aviso de privacidad vigente
- [ ] Textos de los mensajes que hoy envían por WhatsApp
- [ ] Datos de contacto del contador

Al cerrar:

1. Repasar las preguntas sin respuesta y asignar quién las resuelve y para cuándo.
2. Acordar la fecha de la siguiente revisión.
3. Después de la reunión: actualizar `03_flujos_reglas.md` §19, el modelo de datos y el resumen de avance con las respuestas.

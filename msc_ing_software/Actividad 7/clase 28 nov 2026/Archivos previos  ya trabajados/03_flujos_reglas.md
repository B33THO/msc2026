# Flujos y reglas de negocio de la v1

> **Propósito de este documento:** describir cómo funciona cada proceso de la v1 y qué reglas lo gobiernan. Parte del alcance definido en `02_alcance_mvp.md`. Empieza por el flujo central y después cubre el resto de los módulos.

---

## 1. Flujo central

**Cita → paciente → consulta → receta → venta con anticipo → pedido al laboratorio → recepción → entrega → liquidación**

| Paso | Quién lo hace | Resultado |
|------|---------------|-----------|
| 1. Cita (opcional según configuración) | Recepción | Cita agendada con optometrista y sucursal |
| 2. Paciente | Recepción | Paciente identificado o dado de alta |
| 3. Consulta | Optometrista | Registro clínico de la visita |
| 4. Receta | Optometrista | Graduación final lista para el laboratorio |
| 5. Venta | Recepción | Venta registrada con su anticipo |
| 6. Pedido | Recepción | Pedido enviado al laboratorio |
| 7. Recepción del pedido | Recepción | Lentes recibidos y revisados |
| 8. Entrega | Recepción | Lentes entregados al paciente |
| 9. Liquidación | Recepción | Saldo de la venta en cero |

Cada paso se detalla a continuación.

## 2. Cita

**Atención sin cita (configurable por óptica):** cada óptica decide si atiende a pacientes que llegan sin cita.

- **Permitido** (caso de la óptica piloto): el paciente se atiende y su consulta se registra directamente, sin crear una cita. La agenda sirve sólo para las citas programadas.
- **No permitido:** toda consulta debe estar ligada a una cita; si el paciente llega sin cita, primero se le agenda.

**Datos de la cita:** paciente, sucursal, optometrista, fecha y hora.

**Paciente nuevo:** si quien pide la cita nunca ha venido, se registra sólo su nombre y teléfono. Con eso se crea un paciente **provisional**, cuyos demás datos se completan cuando llega a consulta.

**Estados:**

| Estado | Significado |
|--------|-------------|
| Programada | Estado inicial al agendar |
| Confirmada | El paciente confirmó que asistirá |
| Atendida | Se registró la consulta ligada a la cita |
| Cancelada | La cita se canceló antes de la fecha |
| No asistió | Pasó la fecha y el paciente no llegó |

**Reagendar:** mientras la cita está pendiente se puede cambiar su fecha, hora u optometrista; el paciente y la sucursal no cambian. Si estaba confirmada, regresa a programada, porque el paciente confirmó la hora anterior. Una cita cancelada, atendida o marcada como no asistió ya no se modifica: si hace falta, se agenda una nueva.

**A quién se agenda:** a quien tiene un rol que atiende consultas en esa sucursal. El dueño aparece sólo si además tiene ese rol.

## 3. Paciente

**Alta:** se capturan los datos personales descritos en la guía (sección 4.1). Un paciente provisional, creado desde una cita, se completa cuando llega a consulta.

**Duplicados:** al dar de alta un paciente, el sistema muestra los pacientes existentes con el mismo teléfono o un nombre similar. Recepción decide si es el mismo paciente; el sistema avisa, pero no bloquea el alta (por ejemplo, familias que comparten teléfono).

**Unir duplicados:** si se descubre que un paciente quedó registrado dos veces, quien tenga el permiso de **unir pacientes** (por defecto, sólo el dueño) elige el registro que se conserva. Sus consultas, recetas, ventas, recibos, saldo a favor, citas, archivos y avisos pasan a ese registro. El duplicado no se borra: queda marcado como **unido**, ya no aparece en las búsquedas y apunta al registro conservado. La operación queda en la bitácora.

**Archivos:** al expediente se pueden adjuntar archivos: estudios de otros especialistas, fotografías o la historia clínica anterior escaneada. Cada archivo lleva tipo, descripción y, si aplica, la consulta a la que pertenece. Como forman parte del expediente, sólo los ve quien tiene acceso al expediente clínico y nunca se borran; si se subió uno por error, se anula.

**Responsable:** un paciente puede tener un **responsable** opcional, que puede ser otro paciente o sólo un contacto (por ejemplo, el padre de un menor). La venta y el saldo quedan a nombre del paciente; el responsable sirve para saber a quién contactar y cobrar.

**Folio del expediente:** al dar de alta un paciente (no provisional), el sistema le asigna un folio de expediente consecutivo por sucursal, con el prefijo de la sucursal (por ejemplo, `MAT-E-000123`). No se edita ni se reutiliza.

**Consentimiento:** antes de registrar datos clínicos, el paciente (o su responsable, si es menor) debe aceptar el aviso de privacidad. El sistema guarda qué versión del aviso aceptó, cuándo, cómo (firma en papel o aceptación digital) y quién lo registró. Si no hay consentimiento, no se puede abrir una consulta. Si el paciente lo revoca, se registra la revocación; el expediente no se borra (guía, 4.3 y 11).

## 4. Consulta

La consulta es el registro clínico de una visita. Contiene los datos clínicos descritos en la guía (sección 4.3) y la registra el optometrista. Si hubo cita, la cita pasa a **atendida**.

**Cierre y correcciones:** el optometrista marca la consulta como **terminada** al finalizar. Después sólo el optometrista puede corregirla, y cada cambio queda en la bitácora (quién, cuándo y qué cambió). Una consulta nunca se borra; si se capturó por error, se anula.

**Cobro:** la consulta tiene un costo configurable por óptica y genera un cargo. Si el paciente compra lentes, recepción aplica un descuento por el monto de la consulta, de modo que la consulta queda bonificada.

## 5. Receta

**Origen:** la receta se genera a partir de la graduación final de la consulta; no se vuelve a capturar. Si hay que cambiar un valor, se corrige la consulta (con su registro en bitácora) y la receta se actualiza.

**Varias recetas:** una consulta puede generar varias recetas, cada una con su uso (por ejemplo: lejos, cerca, sol). Para ello, la consulta puede registrar una graduación final por cada uso, y cada receta se genera de una de ellas. Cada receta puede ir en un pedido distinto.

**Contenido:** paciente, fecha, uso, DIP, altura y, por ojo (O.D / O.I): esfera, cilindro, eje (obligatorio sólo si hay cilindro) y adición. El dato Rx-Paciente de la receta en papel no se captura: es el nombre del paciente, que ya está en el encabezado.

**Recomendación del lente:** en cada receta el optometrista indica el lente que recomienda: tipo de visión (sencilla, bifocal, progresivo, etc.), material y tratamientos (guía, 4.3). Recepción la usa como punto de partida para armar la venta.

**Optometrista:** la receta muestra el nombre del optometrista que hizo la consulta y, si se confirma que es necesario, su cédula profesional.

**Impresión:** la receta se imprime para enviarla al laboratorio.

## 6. Venta

**Receta:** la receta sólo es obligatoria cuando la venta incluye lentes graduados. Accesorios, armazones solos o lentes de sol sin graduación se venden sin receta.

**Folio:** cada venta lleva un folio consecutivo por sucursal, con prefijo (por ejemplo, `MAT-V-000123`), que sustituye a las notas foliadas en papel. Se genera igual que el de los recibos (12.4).

**Fecha de entrega prometida:** al registrar una venta con pedido al laboratorio, recepción captura la fecha en que se le promete al paciente tener sus lentes (guía, 4.2).

**Anticipo:** no hay un mínimo obligatorio. Recepción captura el monto del anticipo según su criterio, y el pedido al laboratorio puede enviarse con cualquier anticipo.

**Precios:** cada concepto toma el precio del catálogo (sección 11): el de la sucursal si lo tiene, o el general de la óptica. La mica suma su precio base y el de sus tratamientos. Recepción puede cambiar el precio o aplicar descuentos con motivo registrado (11.4).

**Estados:**

| Estado | Significado |
|--------|-------------|
| Abierta | Tiene saldo pendiente |
| Liquidada | El saldo llegó a cero |
| Cancelada | Se canceló; ya no genera saldo |

**Cambios a la venta:** si el paciente cambia de opinión (otro armazón, otro tratamiento), la venta no se edita: la partida que cambia se **cancela** con su motivo y se agrega la nueva. El total y el saldo se recalculan, y ambas partidas quedan en el historial.

- Si la partida cancelada es una mica, un tratamiento o el armazón de un pedido **pendiente**, el pedido se actualiza.
- Si el pedido ya se **envió**, primero hay que cancelarlo (sección 7); la compra al laboratorio, si ya existe, sigue en cuentas por pagar. Después se genera un pedido nuevo con los cambios.
- Un armazón o accesorio cancelado regresa a su lote.
- Si el nuevo total queda por debajo de lo ya pagado, la diferencia se reembolsa o queda como saldo a favor, igual que al cancelar.
- Después de la entrega ya no se cambia la venta; se usa una devolución o una garantía (sección 9).

**Cancelación con anticipo:** si el paciente cancela una venta que ya tiene pagos, recepción elige entre **reembolsar** el dinero o dejarlo como **saldo a favor** del paciente para una compra futura. El reembolso registra su forma de pago: si es en efectivo, sale de la caja como movimiento (12.3); si es por transferencia o a la tarjeta, se registra con su referencia, sin afectar el efectivo de la caja. Si el pedido ya se había enviado, se cancela también; la compra al laboratorio, si ya existe, sigue en cuentas por pagar.

## 7. Pedido al laboratorio

**Creación:** el pedido se genera automáticamente al guardar una venta que incluye mica. Toma la receta y los productos de la venta; recepción lo revisa, elige el laboratorio y lo marca como enviado. Si una venta incluye varias recetas (por ejemplo, lejos y cerca), se genera un pedido por receta.

**Folio:** cada pedido lleva un folio consecutivo por sucursal, con prefijo (por ejemplo, `MAT-P-000045`), para referirse a él con el laboratorio. Opcionalmente se registra la fecha en que el laboratorio promete entregarlo.

**Instrucciones al laboratorio:** el pedido tiene un campo de notas para indicaciones como "urgente", "biselado especial" o "el armazón del paciente va en la bolsa". Se imprimen junto con la receta.

**Tipos de pedido:** además del pedido **normal** que nace de una venta, hay pedidos de **garantía** y de **rehechura** (sección 9). Ambos se ligan al pedido original y no generan una venta nueva.

**Montaje:** el laboratorio monta las micas. Si el paciente eligió un armazón de la óptica, el armazón sale del inventario y viaja con el pedido; regresa ya armado.

**Estados:**

| Estado | Significado |
|--------|-------------|
| Pendiente | Creado con la venta, aún no se envía |
| Enviado | Se entregó al laboratorio |
| Recibido | Llegó a la óptica y se revisó |
| Entregado | Se entregó al paciente |
| Cancelado | Se canceló antes de recibirse |
| Devuelto | Llegó con un defecto y se regresó al laboratorio |

**Trazabilidad:** cada cambio de estado guarda quién lo hizo, cuándo y, si aplica, el motivo (cancelación o devolución).

## 8. Recepción del pedido

**Revisión:** al llegar el pedido, recepción lo compara contra el ticket o la factura del laboratorio y revisa que los lentes estén correctos.

**Registro de la compra:** recepción captura el costo que indica el ticket o la factura. Con ese dato se crea la compra en cuentas por pagar, ligada al pedido y al laboratorio. El pedido pasa a **recibido**.

**Defectos:** si el lente llega con un defecto, el pedido pasa a **devuelto**, con su motivo, y se regresa al laboratorio. Cuando se reenvía, el mismo pedido vuelve a **enviado** y conserva todo su historial, de modo que se ve cuántas veces se regresó.

## 9. Entrega

**Aviso al paciente:** cuando el pedido pasa a **recibido**, se envía al paciente la notificación de "lentes listos".

**Entrega con saldo:** los lentes pueden entregarse aunque la venta tenga saldo pendiente. El sistema avisa que hay saldo y registra quién autorizó la entrega; el saldo sigue en cuentas por cobrar.

Al entregar, el pedido pasa a **entregado**.

**Después de la entrega**, el paciente puede regresar por tres motivos:

| Caso | Ejemplo | Qué hace el sistema |
|------|---------|---------------------|
| **Devolución** | Devuelve un accesorio o un armazón sin graduar | Registra la devolución de esas partidas con su motivo. El producto regresa a su lote si se puede revender; si no, sale con un ajuste (roto) o se devuelve al laboratorio. El monto devuelto reduce el total de la venta; si ya estaba pagado, se reembolsa o queda como saldo a favor. |
| **Garantía** | La mica se despega o el tratamiento sale defectuoso dentro del plazo de garantía | Crea un pedido de **garantía** ligado al original, con la misma receta y sin cobro al paciente. Si el laboratorio lo cubre, no genera compra; si lo cobra, se registra la compra al recibirlo. |
| **Rehechura** | El paciente no se adapta al progresivo o el optometrista corrige la graduación | Crea un pedido de **rehechura** ligado al original, con la receta corregida si cambió. Si hay diferencia de precio, se cobra con una venta nueva. |

Cada devolución, garantía o rehechura guarda quién la registró, cuándo y el motivo. La política de garantía (plazo y qué cubre) está pendiente de confirmar con la óptica.

## 10. Liquidación

**Abonos:** el paciente puede hacer abonos a su venta en cualquier momento. Cada abono genera un recibo con folio del sistema y se aplica a la venta, reduciendo su saldo.

**Abonos en otra sucursal:** si la óptica tiene configurado que sus sucursales comparten pacientes, el paciente puede abonar en cualquiera de ellas; si no, sólo en la sucursal donde compró. En ambos casos, el dinero entra a la caja de la sucursal donde se cobró.

**Cierre:** cuando el saldo llega a cero, la venta pasa a **liquidada**.

## 11. Productos y precios

### 11.1 Tipos de producto

| Tipo | Descripción | ¿Lleva inventario? |
|------|-------------|--------------------|
| Armazón | Monturas de marca, modelo y color | Sí |
| Mica | Lente graduado que fabrica el laboratorio para cada pedido | No (se hace sobre pedido) |
| Tratamiento | Complemento de la mica (antirreflejante, filtro azul, fotocromático, etc.) | No |
| Accesorio | Estuches, líquidos, paños, cordones, etc. | Sí |
| Servicio | Consulta, ajustes, reparaciones | No |

El **catálogo es común a toda la óptica**: cada producto se da de alta una sola vez. Cada sucursal lleva su propia existencia y puede ajustar el precio (11.3).

**Identificación:** el sistema asigna a cada producto un **código interno**. Si el producto trae código de barras, también se registra, para poder escanearlo al vender o al contar inventario.

### 11.2 Precio de la mica

La mica tiene un **precio base** según su material y tipo de visión (sencilla, bifocal, progresivo, etc.). Cada **tratamiento** tiene su propio precio, que se suma al de la mica.

*Por confirmar en entrevista con la óptica.*

### 11.3 Precio por sucursal

Cada producto tiene un **precio general** para toda la óptica. Una sucursal puede sobrescribirlo con su propio precio; si no lo hace, usa el general.

### 11.4 Cambios de precio y descuentos en la venta

En la venta se sugiere el precio del catálogo. Quien tenga el permiso de **cambiar precios** (por defecto, recepción) puede cambiarlo o aplicar un descuento, indicando el motivo; el sistema guarda quién lo hizo, cuándo y por qué. La bonificación de la consulta (sección 4) es un caso de este descuento.

### 11.5 Costos

Cada producto guarda su **costo vigente** (lo que la óptica paga al laboratorio o proveedor). Cuando el costo cambia, se conserva el anterior con su fecha de vigencia, de modo que se puede calcular el margen de cada venta con el costo que tenía en ese momento.

### 11.6 Impuestos

Los precios de venta **incluyen IVA**. El sistema guarda la tasa de IVA de cada producto o servicio para poder desglosarlo cuando se necesite (por ejemplo, al enviar el ticket al contador para facturar).

La tasa aplicable a cada tipo de producto o servicio (por ejemplo, la consulta) debe confirmarse con el contador de la óptica.

### 11.7 Armazones

Cada combinación de **modelo + color** es un producto distinto, con su propio precio y su propia existencia en inventario. Por ejemplo, "Silver Boyen 789 dorado" y "Silver Boyen 789 plateado" son dos productos.

Datos del armazón: marca, modelo, color, material y tipo de bisagra.

> **Apunte:** según la óptica, los elementos que más hacen variar el precio de un armazón son la **marca, el material, la bisagra y el color**. Conviene confirmar en entrevista si el precio se asigna por producto individual o si existen reglas por estos atributos (por ejemplo, "todos los armazones de titanio con bisagra flexible de la marca X cuestan lo mismo").

### 11.8 Catálogos de apoyo

Las **marcas**, los **materiales del armazón**, los **tipos de bisagra**, los **materiales de mica** y los **tipos de visión** se eligen de listas que administra la óptica, no se escriben a mano. Así no aparecen variantes como "Ray-Ban", "RayBan" y "rayban", y los reportes por marca o material cuadran. Un valor que ya no se usa se desactiva; no se borra.

Los **tratamientos** no necesitan lista aparte: son productos de tipo tratamiento (11.1). La recomendación del lente en la receta (sección 5) usa estas mismas listas y productos.

## 12. Caja

### 12.1 Organización

Cada sucursal tiene **una caja**. La caja se **abre** con un fondo inicial y se **corta** al final del turno o del día. Todos los cobros y movimientos de efectivo de la sucursal se registran en esa caja.

### 12.2 Formas de pago

- Efectivo
- Tarjeta (terminal bancaria)
- Transferencia
- **Pago combinado:** un mismo cobro puede dividirse en varias formas de pago (por ejemplo, parte en efectivo y parte con tarjeta).

### 12.3 Movimientos de caja

Además de los cobros, la caja puede registrar estos movimientos:

- Reembolsos a pacientes (por cancelación de venta).
- Pagos al laboratorio en efectivo, ligados a cuentas por pagar.
- Retiros y depósitos (por ejemplo, el dueño retira efectivo o se agrega cambio).
- Gastos menores, registrados como un movimiento con concepto (el módulo de gastos completo queda para después).

**Configurable:** el dueño decide cuáles de estos movimientos están permitidos en su óptica.

### 12.4 Folios

Cada recibo lleva un folio **consecutivo por sucursal, con prefijo** (por ejemplo, `MAT-R-000123` en la matriz y `SUC1-R-000045` en otra sucursal). El folio lo genera el sistema, no se puede editar y nunca se reutiliza.

Las ventas (6), los pedidos (7) y los expedientes (3) usan el mismo mecanismo, cada uno con su propia serie y su letra: `V` venta, `R` recibo, `P` pedido, `E` expediente.

### 12.5 Corrección de cobros

Si un cobro se capturó mal, el recibo se **cancela** y se hace uno nuevo. El folio cancelado se conserva con su motivo y el usuario que lo canceló; no se borra ni se reutiliza. La cancelación sólo se permite **antes del corte** de la caja.

> Esto sustituye la regla de la guía de "eliminar pago si no está aplicado": en la v1 los cobros no se eliminan, se cancelan.

### 12.6 Corte de caja

Quien hace el corte captura el efectivo contado. El sistema lo compara con el efectivo esperado (fondo inicial + cobros en efectivo − salidas) y, si hay **faltante o sobrante**, exige una nota con el motivo. El corte muestra también los totales por tarjeta y transferencia. El dueño puede revisar los cortes y sus diferencias.

## 13. Cuentas por cobrar

### 13.1 Estado de cuenta

Cada paciente tiene un estado de cuenta con:

- **Total global:** suma de los saldos de sus ventas abiertas.
- **Detalle por venta:** total, pagos aplicados y saldo.
- **Pagos:** cada abono con su folio, fecha, forma de pago y a qué venta(s) se aplicó.
- **Saldo a favor**, si existe.

### 13.2 Aplicación de abonos

Si el paciente tiene varias ventas con saldo, el sistema sugiere aplicar el abono a la **venta más antigua**. Recepción puede elegir otra venta o **repartir** el abono entre varias.

### 13.3 Saldo a favor

El saldo a favor (por ejemplo, de una venta cancelada) aparece como una **forma de pago** más al cobrar. Aplicarlo no mueve efectivo de la caja; sólo reduce el saldo a favor y el saldo de la venta.

### 13.4 Correcciones

- **Venta capturada por error:** se **cancela** con motivo y usuario; nunca se borra. Si tenía pagos, se reembolsan o pasan a saldo a favor (sección 6).
- **Cobro capturado por error:** se cancela el recibo (sección 12.5).

> Esto sustituye las reglas de la guía de "eliminar venta" y "eliminar pago": en la v1 nada se elimina, se cancela.

## 14. Laboratorio y cuentas por pagar

### 14.1 Laboratorios

La óptica puede trabajar con uno o varios laboratorios (proveedores). De cada uno se guarda nombre, dirección y **días de crédito**.

### 14.2 Compras

Una compra se origina de dos formas:

- **Pedido de lentes recibido:** al recibir un pedido, se captura el costo del ticket o factura y se crea la compra ligada al pedido (sección 8). Los lentes graduados no entran al inventario.
- **Compra de armazones o accesorios:** se captura **al recibir la mercancía**, con sus partidas (producto, cantidad, costo unitario y, si aplica, fecha de caducidad), tal como vienen en el ticket o factura. En ese momento se crean los lotes (14.3) y la deuda.

Cada compra pertenece a la **sucursal que la recibió**.

**Vencimiento:** la fecha de vencimiento de cada compra se calcula con los días de crédito del laboratorio. El sistema avisa de las compras próximas a vencer y de las vencidas.

**Costo:** el costo capturado en la compra se registra en el historial de costos del producto (11.5).

### 14.3 Lotes

Cada partida de una compra de armazones o accesorios crea un **lote**, que conserva: producto, compra y laboratorio de origen, sucursal, cantidad, costo unitario, fecha de entrada y fecha de caducidad (opcional).

- La existencia de un producto en una sucursal es la suma de sus lotes.
- **Consumo automático:** las ventas, traspasos y ajustes toman del lote más antiguo (**PEPS**, primeras entradas, primeras salidas). Si el producto tiene caducidad, toman primero del lote que caduca antes. El usuario no elige lotes en la operación diaria.
- El usuario sólo ve los lotes al devolver producto al laboratorio y al revisar caducidades.
- El inventario existente al arrancar se captura como un lote de "inventario inicial" por producto, con su costo.

### 14.4 Pagos al laboratorio

- **Deuda por óptica:** el saldo con cada laboratorio es uno solo para toda la óptica, con detalle por sucursal. Se puede pagar desde cualquier sucursal o fuera de caja (por ejemplo, transferencia desde la cuenta del negocio).
- **Pago en efectivo desde caja:** se registra también como movimiento de caja (12.3).
- **Aplicación:** el sistema sugiere aplicar el pago a la compra **más próxima a vencer**; el usuario puede elegir otra o repartir el pago entre varias.

### 14.5 Devoluciones al laboratorio

Al registrar una devolución, el producto sale del inventario, del lote del que proviene.

| Estado | Significado |
|--------|-------------|
| Registrada | Estado inicial; el producto ya salió del inventario |
| Enviada | Se entregó al laboratorio |
| Aceptada | El laboratorio la aceptó, con **nota de crédito** (baja la deuda) o **reposición** (entra un lote nuevo) |
| Rechazada | El laboratorio no la aceptó; el producto regresa al inventario, a su lote original |
| Cancelada | Se canceló antes de enviarse; el producto regresa al inventario |

El saldo con el laboratorio **baja hasta que la devolución es aceptada** con nota de crédito, no al registrarla.

### 14.6 Correcciones

Compras, pagos y devoluciones capturados por error se **cancelan** con motivo y usuario; nunca se borran. Una compra sólo puede cancelarse si no tiene pagos aplicados ni producto ya vendido de sus lotes.

> Esto sustituye las reglas de la guía de "eliminar compra", "eliminar pago" y "eliminar devolución".

## 15. Inventario

Aplica a armazones y accesorios. El inventario se lleva por sucursal y por lote (14.3).

### 15.1 Movimientos

| Movimiento | Efecto |
|------------|--------|
| Compra recibida | Entrada; crea lotes (14.2) |
| Venta | Salida del lote que corresponda (PEPS o caducidad) |
| Traspaso | Salida en la sucursal origen y entrada en la destino (15.2) |
| Ajuste | Entrada o salida manual con motivo (15.3) |
| Devolución al laboratorio | Salida; regresa si es rechazada o cancelada (14.5) |
| Cancelación de venta o de una partida | Regresa el producto al lote del que salió |
| Devolución del paciente | Regresa el producto a su lote si se puede revender (sección 9) |

Todos los movimientos quedan en el **historial**, con usuario, fecha y documento de origen.

### 15.2 Traspasos

1. La sucursal origen registra el traspaso y lo **envía**: el producto sale de su inventario y queda **en tránsito**, con sus lotes y costos.
2. La sucursal destino **confirma lo recibido**: el producto entra a su inventario conservando lote y costo.
3. Si llega incompleto, se registra la diferencia con su motivo.

### 15.3 Ajustes

- Requieren un **motivo** de un catálogo: perdido, roto, robado, inventario inicial, inventario existente, conteo, otro.
- Sólo los roles con **permiso de ajuste** pueden hacerlos (configurable).
- Un ajuste de entrada crea un lote con el costo vigente del catálogo.

### 15.4 Conteo físico

1. Se inicia un conteo en una sucursal (total o de una parte del inventario).
2. Se captura o escanea lo contado.
3. El sistema muestra las diferencias contra la existencia esperada.
4. Al confirmar, genera los ajustes correspondientes con motivo "conteo".

### 15.5 Venta sin existencia e inventario existente

Por regla general, **no se puede vender** un producto sin existencia en el sistema.

La excepción es el **inventario existente**: el producto que la óptica ya tenía antes de implementar el sistema y que no se capturó.

- Ese inventario se identifica físicamente con **etiquetas**.
- La opción **"permitir vender inventario existente"** es configurable por óptica.
- Si está activa y se vende una pieza etiquetada, el sistema internamente:
  1. crea una entrada con motivo "inventario existente", con el costo vigente del catálogo (si el producto no tiene costo registrado, lo pide);
  2. registra la venta y le da salida.
- Si la opción no está activa, primero se hace un ajuste de entrada y luego se vende.

### 15.6 Avisos

- **Existencia mínima:** cada producto puede tener un mínimo por sucursal; el sistema avisa cuando la existencia baja de él.
- **Próximos a caducar:** lotes que caducan en los próximos N días (configurable).
- **Traspasos pendientes de recibir:** traspasos en tránsito que la sucursal destino no ha confirmado.
- **Inventario existente vendido:** resumen de ventas hechas con entrada automática de inventario existente, para revisarlas.

## 16. Notificaciones al paciente

### 16.1 Canal

En la v1, las notificaciones se envían por **WhatsApp con enlace prellenado**: el sistema arma el mensaje y abre WhatsApp con el número del paciente para que recepción lo envíe con un clic. No hay costo por mensaje ni trámite con WhatsApp Business API; el envío automático queda para una versión posterior.

### 16.2 Avisos

El sistema genera los avisos y los muestra en una **lista de pendientes por enviar**. Al enviarlo, recepción lo marca como enviado.

| Aviso | Cuándo se genera |
|-------|------------------|
| Lentes listos | Cuando el pedido pasa a recibido |
| Recordatorio de cita | Un día antes de la cita |
| Recordatorio de revisión | Cuando se cumple el plazo desde la última consulta (configurable, por ejemplo 1 año) |
| Saldo pendiente | Cuando una venta tiene saldo después de N días (configurable) |

### 16.3 Plantillas

Cada aviso tiene una **plantilla** con un texto predeterminado que incluye datos del paciente (nombre, sucursal, saldo, fecha de la cita, etc.). Cada óptica puede editar sus plantillas.

### 16.4 Preferencia del paciente

El paciente puede indicar que no quiere recibir avisos; en ese caso no se generan para él.

## 17. Roles, permisos y sucursales

### 17.1 Roles

El sistema trae **roles predefinidos** con permisos por defecto. El dueño puede ajustar sus permisos y crear roles nuevos. Una persona puede tener varios roles.

- **Dueño:** tiene siempre todos los permisos y no se puede modificar. Puede haber más de un dueño, pero siempre al menos uno.
- **Optometrista** y **Recepción:** editables.
- **Administrador del sistema:** administra la plataforma (ópticas, planes y cobros) desde su propio panel (sección 18). No es un usuario de la óptica y no accede a sus datos.

### 17.2 Permisos por defecto

| Área | Optometrista | Recepción |
|------|--------------|-----------|
| Agenda | Ver | Ver y gestionar |
| Datos personales del paciente | Ver y editar | Ver y editar |
| Expediente clínico (consultas) | Crear y corregir | Sin acceso |
| Recetas | Crear | Ver e imprimir |
| Ventas y cuentas por cobrar | Ver | Crear, cobrar y cancelar |
| Cambiar precios y aplicar descuentos | Sin acceso | Sí |
| Devoluciones del paciente | Sin acceso | Sí |
| Unir pacientes duplicados | Sin acceso | Sin acceso |
| Archivos del expediente | Ver y subir | Sin acceso |
| Catálogos de apoyo (marcas, materiales…) | Sin acceso | Sin acceso |
| Caja | Sin acceso | Abrir, cobrar y cortar |
| Pedidos al laboratorio | Ver | Gestionar |
| Inventario | Ver | Ver, vender y traspasar |
| Ajustes y conteos de inventario | Sin acceso | Sin acceso |
| Compras, pagos y devoluciones al laboratorio | Sin acceso | Sin acceso |
| Notificaciones | Sin acceso | Enviar |
| Configuración de la óptica | Sin acceso | Sin acceso |

Lo que no tiene ninguno de los dos roles por defecto queda en manos del dueño, que puede otorgarlo a quien decida.

### 17.3 Usuarios y sucursales

- Cada usuario se asigna a **una sucursal, a varias o a todas** (incluidas las que se abran después).
- Puede tener un **rol distinto en cada sucursal** (por ejemplo, recepción en la matriz y optometrista en otra).
- Si tiene más de una sucursal, al entrar elige en cuál trabaja.

**Alta de usuarios:** no hay registro abierto. El dueño (o quien tenga el permiso de administrar usuarios) captura el nombre y el correo del empleado, sus sucursales y sus roles. El sistema le envía un **correo de activación**; con ese enlace el empleado define su contraseña y configura el 2FA. Hasta entonces, su acceso queda como **invitado**. Si el enlace caduca, se puede reenviar.

**Baja de usuarios:** un usuario no se borra; se **desactiva** y pierde el acceso de inmediato. Lo que registró sigue a su nombre en el historial y la bitácora.

### 17.4 Datos entre sucursales

- **Pacientes compartidos (configurable por óptica):** si está activo, un paciente puede atenderse y abonar en cualquier sucursal; si no, cada sucursal ve sólo sus pacientes.
- **Operación por sucursal:** ventas, caja, inventario y compras siempre pertenecen a una sucursal. Cada usuario ve las de las sucursales que tiene asignadas.
- **Vista consolidada:** el dueño ve los datos de todas las sucursales juntos y separados por sucursal (objetivo 5 del alcance).

## 18. Administración de la plataforma

Panel mínimo para el **administrador del sistema** (17.1). Está separado de la aplicación de la óptica y no da acceso a los datos de ninguna óptica (pacientes, ventas, inventario, etc.).

### 18.1 Alta de una óptica

El alta se hace **en persona**, como parte de la venta del servicio:

1. El administrador captura los datos del nuevo cliente: nombre comercial, razón social, contacto, la **sucursal matriz** (nombre y prefijo de folios), la **zona horaria** de la óptica y el **plan** contratado. La zona horaria define cuándo empieza y termina el día para el corte de caja, los avisos diarios y los reportes.
2. El sistema crea, en una sola operación, la óptica, su sucursal matriz, la configuración por defecto, los roles predefinidos con sus permisos (17.2), las plantillas de avisos (16.3) y la suscripción.
3. El administrador captura el nombre y el correo del **dueño**. El sistema crea su acceso como dueño y le envía el correo de activación.
4. Ahí mismo, el dueño abre el enlace en su celular, define su contraseña y configura el 2FA. A partir de ese momento, el dueño da de alta a su personal y el resto de sus sucursales (17.3).

El administrador **nunca conoce la contraseña** de los usuarios. Si el dueño pierde el acceso, el administrador puede reenviarle el correo de activación o de recuperación, pero no entrar por él.

### 18.2 Estados de la óptica

| Estado | Significado |
|--------|-------------|
| Activa | Opera normalmente |
| Suspendida | Por falta de pago u otro motivo. Sus usuarios pueden entrar y **consultar** su información, pero no registrar operaciones nuevas |
| Cancelada | Dejó el servicio. Sus usuarios ya no pueden entrar; los datos se conservan durante el plazo de resguardo del expediente (guía, 11) |

Cada cambio de estado lleva un motivo. Una óptica suspendida se puede **reactivar**.

### 18.3 Planes y suscripción

- En la v1 hay un catálogo simple de **planes** (nombre y precio); los límites de cada plan se definen después (guía, 9.3).
- Cada óptica tiene una **suscripción** con su plan, precio, periodicidad y la fecha hasta la que está pagada.
- El administrador **registra a mano los pagos** que recibe (fecha, monto, forma de pago, referencia y periodo que cubren), y con eso se extiende la fecha pagada. Un pago capturado por error se cancela con motivo; nunca se borra.
- El panel muestra las suscripciones **próximas a vencer y vencidas**. La suspensión no es automática: la decide el administrador.

### 18.4 Bitácora de la plataforma

Cada acción del administrador (alta, cambio de estado, cambio de plan, registro o cancelación de pagos, reenvío de correos) queda registrada con quién, cuándo y qué cambió.

### 18.5 Soporte

En la v1 el administrador **no tiene acceso** a los datos de las ópticas, ni siquiera para dar soporte. El soporte se da con el dueño o el usuario frente a la pantalla.

## 19. Pendientes por validar con la óptica

| # | Tema | Sección |
|---|------|---------|
| 1 | ~~Significado y necesidad del dato Rx-Paciente~~ — **Resuelto:** es el nombre del paciente; se omite | 5 |
| 2 | Confirmar que la consulta registra una graduación final por cada uso (lejos, cerca, sol) | 5 |
| 3 | Confirmar el cálculo del precio de la mica: precio base por material y tipo de visión + tratamientos | 11.2 |
| 4 | Confirmar con el contador la tasa de IVA de cada tipo de producto y servicio | 11.6 |
| 5 | Confirmar cómo influyen marca, material, bisagra y color en el precio del armazón | 11.7 |
| 6 | ¿Se aceptan pedidos con un armazón que trae el paciente? | 7 |
| 7 | Notas de crédito del laboratorio: cómo las emite, si se aplican a una compra específica o al saldo general, y si pueden cubrir devoluciones de pedidos de lentes | 14.5 |
| 8 | ¿El paciente firma un **presupuesto** antes de la venta (guía, 4.2)? Si es así, ¿se modela como un documento previo a la venta o basta con imprimir la venta para que la firme? | 6 |
| 9 | ¿La receta debe llevar la **cédula profesional** del optometrista? | 5 |
| 10 | ¿La óptica ya numera sus expedientes? Si es así, ¿se conservan esos números al capturar a los pacientes actuales? | 3 |
| 11 | ¿La **recomendación del lente** se imprime en la receta para el laboratorio o es sólo de uso interno? | 5 |
| 12 | Texto del **aviso de privacidad** y cómo se recaba hoy el consentimiento (firma en papel o digital) | 3 |
| 13 | ¿El **precio de la mica cambia según la graduación** (por ejemplo, graduaciones altas o cilindros grandes cuestan más)? Si es así, el precio depende de la receta y no sólo del material y el tipo de visión | 11.2 |
| 14 | ¿Se registra **quién vendió**? ¿Hay **comisiones** por venta? | 6 |
| 15 | ¿Venden **lentes de contacto**? Llevan inventario, caducidad y una graduación distinta | 11.1 |
| 16 | **Política de garantía**: plazo, qué cubre y cómo se maneja hoy con el laboratorio | 9 |

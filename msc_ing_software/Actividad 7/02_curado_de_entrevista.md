# Curado de la entrevista — Sistema de gestión para ópticas (óptica piloto)

**Versión:** C definitiva (reconciliación + segunda revisión) · **Fecha:** 02/12/2026 · **Analista:** Alberto · **Insumo:** [01_entrevista_reconstruida.md](01_entrevista_reconstruida.md) (turnos T01–T68)

**Versiones reconciliadas:** A = [claude - curado de entrevista.md](Archivos%20comparativos/claude%20-%20curado%20de%20entrevista.md) · B = [chatgpt - curado de entrevista.md](Archivos%20comparativos/chatgpt%20-%20curado%20de%20entrevista.md) · O = [Optibyte - reconciliacion curado version C.md](Archivos%20comparativos/Optibyte%20-%20reconciliacion%20curado%20version%20C.md) (segunda revisión). Esta versión parte de A, que ya tenía backlog y criterios de aceptación, incorpora los hallazgos de B y después los de la segunda revisión O. La [sección 0](#0-registro-de-reconciliación) registra cada diferencia y cómo se resolvió; el análisis completo de la segunda revisión está en [analisis de las dos reconciliaciones.md](Archivos%20comparativos/analisis%20de%20las%20dos%20reconciliaciones.md).

**Procedimiento:** *Procedimiento de Curación de Entrevistas de Requerimientos* (clase del 28/11/2026), cinco fases. Este documento reúne los cuatro productos que pide el procedimiento, más el backlog para Azure Boards:

0. [Registro de reconciliación](#0-registro-de-reconciliación)
1. [Transcripción curada por módulos](#1-transcripción-curada-por-módulos) (incluye el registro de exclusiones)
2. [Minuta ejecutiva](#2-minuta-ejecutiva)
3. [Matriz de requerimientos](#3-matriz-de-requerimientos)
4. [Catálogo de brechas (NEEDS CLARIFICATION)](#4-catálogo-de-brechas)
5. [Backlog para Azure Boards](#5-backlog-para-azure-boards)
6. [Lista de verificación](#6-lista-de-verificación)

## Convenciones

| Marca | Significado |
|-------|-------------|
| **T01…T68** | Turno de la entrevista reconstruida. Es el origen de cada requerimiento. |
| **R / A / G / F / M** | Fuente del turno: notas de la sesión 1 (R), análisis inicial (A), guía de la sesión 3 (G), flujos y reglas (F), respuesta recordada por el analista (M). |
| **DA-xx** | Decisión del analista: algo que la óptica no dijo, pero que el analista propone. Se presenta a la óptica para validarla. |
| **Sup.** | Supuesto de la guía G que la óptica todavía no confirma. Nunca es requerimiento firme: siempre lleva un CLAR. |
| **CLAR-xx** | Brecha marcada NEEDS CLARIFICATION. El requerimiento que la cita no puede construirse completo hasta resolverla. |
| **Estado** | *Derivado:* sale de lo que dijo la óptica (turnos). *Propuesto:* incluye una decisión del analista, un supuesto de la guía o una referencia normativa. Ambos esperan la ratificación de la óptica (CLAR-46). |

**Reglas aplicadas.** Sin turno no hay requerimiento: lo que no dijo la óptica es una DA o va al catálogo de brechas. La curación limpia la forma, nunca el significado. La especificación describe un sistema **por construir**: no presupone ninguna implementación.

---

## 0. Registro de reconciliación

### 0.1 Criterio general

| Tema | Versión A (Claude) | Versión B (ChatGPT) | Resolución en C |
|------|--------------------|---------------------|-----------------|
| Decisiones del analista | Entran a la matriz marcadas como DA | Se dejan fuera como antecedentes | **A.** El insumo indica que las decisiones del analista van a la matriz con fuente "analista" (sección "Lo que no es entrevista"). Se conservan con marca DA y se validan con la óptica. |
| Granularidad de RS-RF | Agrupa por comportamiento verificable | Un requerimiento por dato | **Mixto.** Se conserva A, pero el expediente clínico (RS-RF-11) se parte en requerimientos atómicos como en B. |
| Redacción EARS | Disparador y resultado explícitos | Muchos "el sistema debe permitir registrar X" | **A.** Un requerimiento sin resultado observable no admite criterio de aceptación (procedimiento §5). |
| RU generales | Uno por necesidad operativa | Incluye RU amplios ("centralización", "seguridad", "evaluar la comercialización") | **A.** Los RU de B que no tienen criterio de aceptación propio se cubren con los objetivos de la minuta. |
| Backlog con criterios de aceptación | Sí | No | **A.** Lo pide la Actividad 7. |
| Registro de exclusiones | No | Sí | **B.** Se agrega en la sección 1.13. |
| RNF sin métrica | 2 marcados como incompletos | 4 sin métrica | **A**, con las brechas de B ya cubiertas por CLAR-19 y CLAR-35. |

### 0.2 Correcciones incorporadas desde B

| # | Hallazgo de B | Cambio en C |
|---|---------------|-------------|
| 1 | El fondo inicial de caja no está confirmado: en T62 la óptica sólo confirmó una caja por sucursal. | RS-RF-34 y US-18 ya no lo dan por hecho. Nueva brecha **CLAR-44**. |
| 2 | A inventó el criterio de duplicado (nombre y teléfono o fecha de nacimiento). | RS-RF-02 queda sin criterio fijo. Nueva brecha **CLAR-43**. |
| 3 | Falta la brecha de identificación de pedidos (pregunta de la sesión 2 sin respuesta). | Nueva brecha **CLAR-45**, ligada a RU-10 y RU-12. |
| 4 | Inconsistencia en el insumo: "Sesiones 2 y 3: no registrado" contra "Asistente: el dueño" en la sesión 3. | Se registra en **CLAR-46** y se anota en la minuta. Corregir también en `01_entrevista_reconstruida.md`. |
| 5 | Falta ratificar con la óptica los fragmentos reconstruidos. | **CLAR-46** (antes sólo estaba en la lista de verificación). |
| 6 | Faltan los documentos de muestra ofrecidos en T21. | Nueva brecha **CLAR-47**. |
| 7 | Faltan los reportes que necesita el dueño (A sólo tenía los del contador). | Nueva brecha **CLAR-48**, ligada a RU-16. |
| 8 | No está definido qué datos del paciente son obligatorios. | Nueva brecha **CLAR-49**, ligada a RU-01. |
| 9 | NOM-004 y LFPDPPP son referencias del analista, no obligaciones verificadas. | Nueva decisión **DA-16**. RS-RNF-01 y RS-RNF-02 la citan como origen. |
| 10 | T06 y T07 no se usaban en la matriz. | T06 se agrega al origen de RU-01 y T07 al de RU-12. |
| 11 | El expediente clínico conviene expresarlo en requerimientos atómicos. | RS-RF-11 se divide en RS-RF-11a a RS-RF-11e. |

### 0.3 Lo que B tenía y no se incorpora

| Elemento de B | Motivo |
|---------------|--------|
| RU-01 "Centralización" y RU-23 "Seguridad" | Son objetivos, no necesidades verificables; están en la minuta (objetivos 1–6). |
| RU-03 "Evaluar la comercialización" | Evaluar no es una función del sistema; RU-18 cubre la necesidad. |
| Rol "Analista" y roles sin acceso (paciente, laboratorio) en la tabla de permisos | No son usuarios del sistema. |
| RS-RF-23 de B: "DONDE exista cilindro…" | El patrón DONDE corresponde a una característica opcional; la regla del eje se redacta como ubicua (RS-RF-17). |
| "Comparación estadística con la matriz inicial" y "Aplicación de la AI Software Factory" | Pertenecen al reporte del experimento, no a la especificación. |

### 0.4 Segunda revisión (versión O)

Una segunda pasada sobre esta reconciliación (archivo O) aportó rigor puntual, pero no puede ser la base: no tiene backlog, dejó vacía la tabla de decisiones del analista, repite requerimientos y usa una brecha comodín (CLAR-60) en 54 lugares. Se incorpora lo siguiente:

| # | Hallazgo de O | Cambio en C |
|---|---------------|-------------|
| 1 | Separar lo que dijo la óptica de lo que propone el analista. | Nueva columna **Estado** (Derivado / Propuesto) en las tres tablas de la matriz. |
| 2 | Las normas citadas no son obligaciones verificadas. | RS-RNF-01 y RS-RNF-02 se redactan como *candidatos normativos*. |
| 3 | Disponibilidad y compatibilidad estaban mezcladas. | RS-RNF-06 queda como disponibilidad (CLAR-52); nuevo **RS-RNF-09** compatibilidad (CLAR-55). |
| 4 | Faltaban seguridad e integridad derivadas de T01. | Nuevos **RS-RNF-10** (seguridad, CLAR-56) y **RS-RNF-11** (integridad de operaciones). |
| 5 | Abrir WhatsApp no prueba que el aviso se envió. | RS-RF-52 y US-26 piden confirmación del usuario. Nueva brecha **CLAR-50**. |
| 6 | Datos definitivos de la receta; la cédula es "por ahora no". | RS-RF-18 conserva la temporalidad. Nueva brecha **CLAR-51**. |
| 7 | Lo que distingue un armazón (T63) no es lo mismo que lo que cambia su costo (T15). | RS-RF-20 y US-09 los separan. Nueva brecha **CLAR-53** (identificación física). |
| 8 | Textos y canales de los avisos sin definir. | Nueva brecha **CLAR-54**, ligada a RU-13 y RS-RF-51. |
| 9 | US-01 fijaba nombre y teléfono como obligatorios sin que la óptica lo dijera. | US-01 remite a CLAR-49. |

**No se incorpora de O:** la brecha comodín CLAR-60 (la validación general ya es CLAR-46), los requerimientos duplicados (sus RS-RF-70, 73 y 74 repiten 26, 36 y 01), la copia del material de la entrevista (preguntas pendientes, contradicciones), la mención de tecnologías y su numeración de brechas 43–62, que choca con la de esta versión.

### 0.5 Correspondencia de brechas

Cada brecha de B tiene equivalente en C. Las que no existían en A se agregaron como CLAR-43 a CLAR-49.

| B | C | | B | C | | B | C |
|---|---|---|---|---|---|---|---|
| 01 | 36 | | 17 | 24 | | 33 | 12 |
| 02 | DA-06 | | 18 | DA-07, 37 | | 34 | 45 |
| 03 | 32, 49 | | 19 | 08 | | 35 | 23, 34 |
| 04 | 18, 19 | | 20 | 09 | | 36 | 20 |
| 05 | 26, 43 | | 21 | 33 | | 37 | 21 |
| 06 | 40 | | 22 | 22 | | 38 | DA-11, 26 |
| 07 | 40, 46 | | 23 | 11 | | 39 | 35 |
| 08 | 07 | | 24 | 10 | | 40 | 41, DA-09 |
| 09 | 02 | | 25 | 44 | | 41 | 25, 26 |
| 10 | 01 | | 26 | 28 | | 42 | 14, 15 |
| 11 | 04 | | 27 | 30 | | 43 | 29 |
| 12 | 27, 39 | | 28 | DA-05 | | 44 | 31 |
| 13 | 03, 42 | | 29 | 16 | | 45 | 40 |
| 14 | 38 | | 30 | RS-RF-44 | | 46 | 46 |
| 15 | 06 | | 31 | 13 | | 47 | 48 |
| 16 | 05 | | 32 | 17 | | 48 | 47 |

---

## 1. Transcripción curada por módulos

*Fases 1, 2 y 4.* Cada turno se asigna a un solo módulo y a una categoría de la Fase 2: **Req** (requerimiento operativo), **Dolor** (problema de negocio), **Ambig** (ambigüedad → CLAR) o **Ctx** (contexto). Ningún turno se excluyó: los de contexto contienen datos útiles y se conservan como tales.

### M1 · Contexto y diagnóstico de la óptica

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T01 | — | Hoy todo el proceso se hace con hojas de cálculo y WhatsApp. Hay problemas de seguridad, disponibilidad e integridad de los datos, y procesos manuales que se pueden optimizar. | Dolor |
| T02 | — | La óptica ofrece examen de refracción, diagnóstico, venta de lentes, venta de micas y venta de accesorios. | Req |
| T03 | — | La óptica piloto tiene 3 personas: el dueño administrador y 2 secretarias. | Ctx |
| T04 | — | La administración usa tres archivos de Excel: uno por sucursal y un tercero que concentra los otros dos. | Dolor |
| T06 | — | La atención sigue este orden: preguntas generales, registro del cliente, examen y venta. | Req |
| T07 | — | Funciones del negocio: atención a pacientes, entregas, cobros y ventas, cada una con su registro. | Req |
| T19 | — | Se quiere un sistema que conecte todos los módulos e implemente los que hoy no se usan bien, como el inventario. | Req |
| T21 | — | La óptica proporcionará muestras de los Excel, una receta, un expediente, una nota de venta y un recibo de dinero. | Ctx |
| T23 | ¿Un paciente se puede atender en cualquier sucursal? | La piloto mantiene separados los pacientes y las finanzas de cada sucursal, con un archivo general que las concentra. A la sucursal principal le llaman "óptica matriz". | Req |

### M2 · Pacientes y privacidad

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T11 | — | Del paciente interesa: nombre, teléfono, correo, fecha de nacimiento, sexo y dirección (opcional). | Req |
| T46 | ¿Se captura el sexo y la dirección del paciente? | Sí se captura el sexo. La dirección también, pero es opcional. | Req |
| T56 | ¿Tienen aviso de privacidad? ¿Cómo lo firma hoy el paciente? | Actualmente no tienen aviso de privacidad. | Dolor / Ambig |
| T59 | Cada sucursal maneja sus propios pacientes. ¿Es correcto? | Sí, en la piloto. | Req |

### M3 · Agenda y consulta

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T09 | — | Lo central es el control de pacientes y sus expedientes: fecha del registro, síntomas, enfermedades, enfermedades heredofamiliares, graduación, observaciones y análisis preliminar. | Req |
| T22 | ¿Hay optometrista? ¿Quién realiza el examen? | El optometrista hace la revisión, el diagnóstico y las recetas. | Req |
| T25 | ¿Qué valores se anotan por cada ojo? | Graduación anterior, queratometría, retinoscopia, agudeza visual (sin y con corrección, estenopeico y final, por O.D., O.I. y A.O.) y graduación final (esfera, cilindro, eje, ADD, altura y DIP). | Req |
| T26 | ¿Qué más contiene el expediente? | Datos personales e información complementaria (mascotas, deporte, actividades, pasatiempo, horas frente a pantallas, hábito de lectura), antecedentes visuales, síntomas, diagnóstico de salud, herencia familiar, anexos oculares, pruebas preliminares y prescripción. En la misma hoja se anotan armazón, presupuesto, fecha de entrega y firma del paciente. | Req |
| T41 | ¿Quién es el optometrista? | El dueño es el optometrista. | Ctx |
| T45 | ¿Qué campos de la historia clínica ya no usan o faltan? | Los campos de la historia clínica de ejemplo se quedan como están. | Req |
| T58 | ¿Atienden a pacientes que llegan sin cita? | Sí. | Req |
| T61 | ¿Recepción ve el expediente clínico? | No. | Req |

### M4 · Receta

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T10 | — | Después de la consulta se emite una receta que se imprime y se envía al laboratorio: fecha, paciente, graduación y material del lente. | Req |
| T27 | ¿Qué datos lleva la receta? | Nombre del paciente, fecha, DIP, altura y una tabla por ojo con esfera, cilindro, eje y adición. Esfera y cilindro son independientes; el eje sólo se anota si hay cilindro. | Req |
| T40 | ¿Qué significa "Rx-Paciente"? | Es el nombre del paciente, que ya está en el encabezado; se omite. | Req |
| T42 | ¿Se da una graduación distinta para lejos, cerca y sol? | La pregunta no quedó clara. Sólo se vio la receta que se hace al mandar a fabricar lentes. | Ambig |
| T43 | ¿La receta lleva la cédula profesional? | Por ahora no. | Req |
| T44 | ¿La recomendación del lente se imprime para el laboratorio? | Falta confirmarlo. | Ambig |

### M5 · Catálogo y precios

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T15 | — | El costo del armazón varía por marca, tipo de bisagra, material y color. El tamaño no lo modifica. | Req |
| T28 | ¿Qué atributos cambian el precio de la mica? | Material, tipo y tratamiento. | Req |
| T29 | ¿Qué se cobra por separado? | Armazón, lente y mica. La consulta no se cobra si el paciente compra el lente, pero debe quedar la opción de cobrarla. | Req |
| T36 | ¿Cada cuánto cambian los costos? | Cada 6 a 8 meses, con variaciones muy pequeñas. | Req |
| T47 | ¿El precio de la mica sigue una fórmula? | No. El dueño conoce el costo y le sube una cantidad que varía según el cliente. | Ambig |
| T48 | ¿Cada armazón tiene su propio precio o hay reglas? | Lo fija a criterio; puede dar precios distintos por el mismo producto. Está dispuesto a cambiar ciertos procesos. | Ambig |
| T49 | ¿Quién puede dar descuentos y hasta cuánto? | En la piloto, el dueño pone el precio según el cliente. | Req |
| T60 | La consulta tiene costo y se bonifica si compra lentes. ¿Es correcto? | En la piloto, la consulta no se cobra si el paciente compra los lentes. | Req |
| T63 | Cada modelo + color de armazón es un producto distinto. ¿Es correcto? | Sí, pero también influye el material. | Req / Ambig |

### M6 · Venta, cobro y caja

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T12 | — | De cada venta se guarda: cantidad total, anticipo, restante, productos y fecha. | Req |
| T13 | — | Además del anticipo se aceptan pagos parciales; de cada pago importa fecha, monto, paciente y venta a la que se aplica. | Req |
| T24 | ¿Se entrega comprobante del pago parcial? | Sí: notas y recibos de dinero foliados. | Req |
| T39 | ¿Cómo se controla lo que debe cada paciente? | Con el presupuesto en la historia clínica y con notas y recibos impresos. | Dolor |
| T50 | ¿Necesitan saber quién hizo cada venta? ¿Pagan comisiones? | El dueño consulta y vende; las recepcionistas reciben el dinero y entregan los lentes, y el dueño también. Comisiones: sin respuesta. | Req / Ambig |
| T51 | ¿Qué formas de pago aceptan? | Efectivo, tarjeta y transferencia. | Req |
| T52 | ¿Cuántas veces al día cortan caja y quién lo hace? | Una vez al día. Lo hace el dueño: cuenta el dinero y lo compara con el Excel. | Req |
| T62 | Una caja por sucursal con fondo inicial; un recibo sólo se cancela antes del corte. ¿Es correcto? | Sí, una caja por sucursal. La cancelación de recibos no se confirmó. | Req / Ambig |

### M7 · Laboratorio: pedidos y compras

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T08 | — | Un laboratorio es el proveedor: surte micas, armazones y accesorios. | Req |
| T31 | ¿El laboratorio tiene catálogo de productos? | No. | Ctx |
| T32 | ¿Hay cuentas por pagar con el laboratorio? | Se puede comprar a crédito. | Req |
| T33 | ¿Qué documento emite el laboratorio al vender? | Ticket o factura; si se requiere, factura a la óptica. | Req |
| T34 | ¿Cómo se recibe la mercancía? | Se cuenta el producto contra el ticket o la factura. | Req |
| T35 | ¿Qué se hace si hay un error en la entrega? | Si un producto presenta una anomalía, se devuelve al proveedor. | Req |
| T38 | ¿Qué datos del laboratorio se guardan? | Nombre y dirección. | Req |
| T53 | ¿Aceptan hacer lentes en un armazón del paciente? | Sí. Qué pasa si se rompe no se preguntó. | Req / Ambig |
| T54 | ¿Trabajan con más de un laboratorio? ¿Días de crédito? | Por el momento con uno solo. Días de crédito: sin respuesta. | Req / Ambig |
| T55 | ¿Cómo envían el pedido al laboratorio? | Anotan los datos en un block de recetas y eso envían. | Req |

### M8 · Entrega y avisos al paciente

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T17 | — | Se entrega principalmente en la sucursal: al llegar el producto se revisan los paquetes y se notifica al paciente. A veces se entrega en un punto de encuentro o a domicilio. | Req |
| T18 | — | Se necesita un listado de lo que el laboratorio ya entregó, para no revisar físicamente antes de notificar. | Dolor / Req |
| T57 | ¿Qué mensajes envían por WhatsApp y cuándo? | Lentes listos, recordatorios de citas y recordatorios de pagos pendientes. | Req |
| T65 | Los avisos se envían por WhatsApp con un clic, no en automático. ¿Es correcto? | Sí. | Req |

### M9 · Inventario

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T14 | — | El inventario es muy básico: no distingue marcas ni materiales. Sólo se revisa comprado menos vendido, y se confía en que la secretaria registra lo que debe. | Dolor |
| T30 | ¿Con qué frecuencia se revisa el inventario? | No hay control: cuando se ve un espacio vacío en el anaquel, se resurte. | Dolor |
| T64 | Los ajustes y conteos los hace el dueño o quien él asigne. ¿Es correcto? | Hoy no llevan inventario: con una inspección física se dan cuenta de qué falta. | Dolor / Ambig |

### M10 · Facturación y contabilidad

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T16 | — | La óptica emite facturas a sus pacientes; falta definir cómo se hace hoy. | Ambig |
| T37 | ¿Cuál es el proceso de facturación? | Cuando un cliente requiere factura, se envía el ticket al contador y él se encarga. | Req |

### M11 · Seguridad, gobernanza y plataforma

| Turno | Analista | Óptica | Cat. |
|-------|----------|--------|------|
| T05 | — | Las secretarias manipulan el archivo de su sucursal: crean registros y ven los datos. Tienen acceso total al archivo. | Dolor |
| T20 | — | Además de resolver los problemas de la óptica, la idea es ofrecer la solución a más ópticas mediante una renta mensual. | Req |

**Observaciones del analista (sesión 1), conservadas como contexto normativo:** el acceso total de T05 y la confianza de T14 son requisitos de control encubiertos (bitácora y autorización). Aplican la **NOM-004-SSA3-2012** (expediente conservado al menos 5 años, responsable identificado en cada nota, sin borrar información clínica) y la **LFPDPPP** (datos de salud sensibles: aviso de privacidad y consentimiento expreso).

### M12 · Criterios de aceptación y piloto

| Turno | Paso del prototipo | Resultado | Cat. |
|-------|--------------------|-----------|------|
| T66 | Paciente: alta completa y aviso de posible duplicado | Aprobado sin cambios | Req |
| T67 | Venta: precios, descuento con motivo y anticipo | Aprobado sin cambios | Req |
| T68 | Liquidación: abono con recibo foliado y corte de caja | Aprobado sin cambios | Req |
| — | Receta, pedido y recepción del pedido | Vistos; hay que revisarlos otra vez | Ambig |
| — | Cita, consulta y entrega | No se recorrieron | Ambig |

### 1.13 Registro de exclusiones

Ningún turno se excluye: los de contexto (T03, T21, T31, T41) se conservan porque contienen datos. Se excluyen del corpus de requerimientos estos elementos del insumo:

| Elemento | Motivo | Tratamiento |
|----------|--------|-------------|
| Fórmulas de cortesía y preguntas repetidas | No aportan información. | Simplificadas sin cambiar el sentido. |
| Tecnologías concretas (React, Vite, Cloudflare, Supabase, Stripe) | Decisión de diseño, no necesidad de la óptica. | Reservadas para la especificación técnica. |
| Modo claro y oscuro | Ningún interesado lo pidió. | Reservado como posible mejora de producto. |
| Muestras ofrecidas en T21 | Es un acuerdo, no una funcionalidad. | Se conserva como CLAR-47. |

Se conservan como **decisiones del analista** (no excluidas) el doble factor, el aislamiento entre ópticas, los folios generados por el sistema y la bitácora (DA-10, DA-11, DA-13), porque responden a problemas que la óptica sí expresó (T01, T05, T14, T20).

---

## 2. Minuta ejecutiva

### Datos del levantamiento

| Dato | Valor |
|------|-------|
| Cliente | Óptica piloto: dos sucursales ("óptica matriz" y una sucursal) |
| Sesiones | S1 04/09/2026 · S2 septiembre 2026 · S3 08/10/2026 |
| Participantes | Analista; dueño (también optometrista). Recepción y contador no asistieron a S3. El insumo es inconsistente sobre los asistentes de S2 y S3 (CLAR-46). |
| Estado | 68 turnos curados · 56 brechas · versión reconciliada de dos curados independientes y una segunda revisión |

### Justificación

La óptica opera con tres archivos de Excel y WhatsApp (T01, T04). Las secretarias tienen acceso total a los archivos (T05), el inventario no distingue productos ni se controla (T14, T30), lo que debe cada paciente se sigue en papel (T39) y la caja se cuadra contra Excel (T52). Hay riesgos de seguridad, disponibilidad e integridad de los datos (T01), y la óptica guarda datos de salud sin aviso de privacidad (T56).

### Objetivos del sistema

1. **Expediente clínico confiable:** registrar pacientes, consultas y recetas con acceso restringido y sin pérdida de información (T09, T22–T27, T61).
2. **Venta y cobranza trazables:** ventas con anticipo y abonos con recibo foliado, saldos visibles y corte de caja diario (T12, T13, T24, T52).
3. **Seguimiento del pedido al laboratorio:** saber qué se envió, qué llegó y avisar al paciente sin revisar físicamente (T10, T18, T55, T57).
4. **Control de inventario:** existencias por sucursal y producto, un proceso que hoy no existe (T14, T19, T30, T64).
5. **Control de accesos:** cada persona hace sólo lo que su rol permite, y queda registro (T05, T61, observaciones R §5.1).
6. **Servicio para varias ópticas:** ofrecer la solución por renta mensual (T20).

### Roles y permisos

| Rol | Quién es en la piloto | Permisos principales | Origen |
|-----|----------------------|----------------------|--------|
| **Dueño** | El dueño | Todo lo de su óptica: usuarios y permisos, catálogo y precios, corte de caja, compras al laboratorio, reportes, unión de duplicados. | T03, T49, T52 |
| **Optometrista** | El dueño (DA-01: puede ser otra persona) | Consulta, expediente y receta. Corrige sus consultas. | T22, T41 |
| **Recepción** | 2 secretarias | Pacientes (sin expediente clínico), citas, ventas, cobros, entregas y avisos. Descuentos sólo si el dueño lo autoriza. | T05, T50, T61, DA-04 |
| **Contador** | Externo | Sin acceso al sistema por ahora; recibe tickets para facturar y reportes (CLAR-31). | T37 |
| **Administrador de la plataforma** | Proveedor del servicio | Alta de ópticas y control de su suscripción. | T20 |

### Alcance de la primera versión

Dentro: módulos M2–M9 y M11. **Parcial:** M10 (sólo el ticket para el contador; la factura electrónica la sigue haciendo el contador, T37). **Por definir:** lentes de contacto (CLAR-04), comisiones (CLAR-09), garantías (CLAR-14).

### Registro de decisiones del analista

| Código | Decisión | Por qué | Origen |
|--------|----------|---------|--------|
| DA-01 | El sistema no supone que dueño y optometrista son la misma persona. | En otras ópticas son personas distintas. | Nota T41 |
| DA-02 | Pueden corregir una consulta terminada el optometrista que la hizo y el dueño. | No se preguntó porque en la piloto son la misma persona. | Nota bloque 1 |
| DA-03 | Cada producto tiene costo y precio de venta; el precio final se ajusta con descuento. | Conservar el margen real aunque el precio se negocie. | T47–T48 |
| DA-04 | Dar descuentos y cambiar precios son permisos configurables. | El dueño puede delegarlos. | T49 |
| DA-05 | El sistema administra uno o más laboratorios. | La piloto tiene uno, otras ópticas más. | T54 |
| DA-06 | Compartir pacientes entre sucursales es configurable por óptica. | La piloto no comparte, otras ópticas sí. | T59 |
| DA-07 | El cobro de la consulta y su bonificación son configurables por óptica. | La piloto bonifica; otras pueden cobrar. | T29, T60 |
| DA-08 | Se registra quién vende, quién cobra y quién entrega. | Son acciones distintas que hacen personas distintas. | T50 |
| DA-09 | La información clínica no se borra: se anula con motivo y queda en bitácora. | NOM-004. | Obs. R §5.2 |
| DA-10 | Los folios de recibo los genera el sistema, consecutivos por sucursal, sin edición ni reutilización. | Integridad de la cobranza. | T24, A §10 |
| DA-11 | Bitácora de quién crea, modifica o cancela operaciones. | Control que hoy no existe (acceso total). | T05, T14 |
| DA-12 | Catálogo base precargado y editable por cada óptica. | Facilitar el arranque de cada óptica. | Obs. R §4.2 |
| DA-13 | Servicio web multiempresa con datos aislados por óptica y doble factor de autenticación. | Renta a varias ópticas y datos de salud. | T20, A §9 |
| DA-14 | Importación de pacientes desde Excel. | La óptica parte de tres Excel. | T04, A §9 |
| DA-15 | Toda diferencia en el corte de caja se registra con motivo. | Saber por qué no cuadró. | T52 |
| DA-16 | Se adoptan la NOM-004-SSA3-2012 y la LFPDPPP como marco normativo, pendiente de verificación con un especialista. | La óptica guarda datos de salud y hoy no tiene aviso de privacidad. | Obs. R §5.2, T56 |

---

## 3. Matriz de requerimientos

*Fase 3, patrones EARS.* Origen = turnos o DA. Una celda con CLAR indica que el requerimiento no está cerrado.

### 3.1 Requerimientos de usuario

| ID | Título | Enunciado | Módulo | Origen | CLAR | Estado |
|----|--------|-----------|--------|--------|------|--------|
| RU-01 | Registro de pacientes | Recepción necesita registrar e identificar a cada paciente sin duplicarlo, para ligarle consultas, ventas y cobros. | M2 | T06, T11, T23, T46, T59, T66 | 18, 19, 26, 32, 43, 49 | Derivado |
| RU-02 | Consentimiento | El dueño necesita dejar constancia de que cada paciente aceptó el aviso de privacidad, para tratar sus datos de salud conforme a la ley. | M2 | T56, Obs. LFPDPPP | 21 | Propuesto |
| RU-03 | Agenda | Recepción necesita agendar citas y recibir pacientes sin cita, para organizar la atención del optometrista. | M3 | T57, T58 | 20, 40 | Derivado |
| RU-04 | Expediente clínico | El optometrista necesita registrar la historia clínica de cada consulta, para conservar el historial del paciente. | M3 | T09, T22, T25, T26, T45, T61 | 7, 37, 41 | Derivado |
| RU-05 | Receta | El optometrista necesita emitir e imprimir la receta desde la graduación final, para enviarla al laboratorio. | M4 | T10, T27, T40, T43, T44 | 1, 2, 51 | Derivado |
| RU-06 | Catálogo y precios | El dueño necesita administrar productos con su costo y precio de venta, para cotizar y conocer su margen. | M5 | T15, T28, T29, T36, T47–T49, T63 | 3, 4, 5, 6, 27, 39, 53 | Derivado |
| RU-07 | Venta | Recepción y el dueño necesitan registrar ventas con anticipo, para saber qué compró cada paciente y cuánto debe. | M6 | T12, T29, T50, T60, T67 | 8, 9, 22, 25 | Derivado |
| RU-08 | Cobranza | Recepción necesita registrar abonos con recibo foliado y consultar saldos, para dejar de llevar la cuenta en papel. | M6 | T13, T24, T39, T51, T68 | 11, 28, 33 | Derivado |
| RU-09 | Caja | El dueño necesita una caja por sucursal y un corte diario, para dejar de cuadrar contra Excel. | M6 | T52, T62, T68 | 10, 28, 44 | Derivado |
| RU-10 | Pedido al laboratorio | Recepción necesita generar y seguir los pedidos al laboratorio, para saber qué está por llegar. | M7 | T08, T10, T53, T55 | 12, 17, 40, 45 | Derivado |
| RU-11 | Compras y deuda con laboratorios | El dueño necesita registrar compras, recepciones, devoluciones y pagos a laboratorios, para controlar lo que debe. | M7 | T32–T35, T38, T54 | 13, 16 | Derivado |
| RU-12 | Entrega | Recepción necesita saber qué pedidos llegaron y registrar la entrega, para avisar al paciente sin revisar físicamente. | M8 | T07, T17, T18 | 14, 15, 23, 34, 45 | Derivado |
| RU-13 | Avisos | Recepción necesita enviar avisos por WhatsApp desde el sistema, para comunicar lentes listos, citas y pagos pendientes. | M8 | T57, T65 | 20, 50, 54 | Derivado |
| RU-14 | Inventario | El dueño necesita conocer la existencia de cada producto por sucursal, para controlar un inventario que hoy no existe. | M9 | T14, T19, T30, T64 | 24, 38, 42 | Derivado |
| RU-15 | Facturación | El dueño necesita entregar al contador los datos de cada venta que requiere factura, para que él la emita. | M10 | T16, T37 | 29, 30 | Derivado |
| RU-16 | Información consolidada | El dueño necesita ver ventas, cobros y saldos por sucursal y en conjunto, para sustituir el Excel concentrador. | M1 | T04, T23 | 31, 48 | Derivado |
| RU-17 | Accesos | El dueño necesita asignar roles y permisos a su personal, para que cada quien haga sólo lo que le corresponde y quede registro. | M11 | T03, T05, T49, T61 | 56 | Derivado |
| RU-18 | Servicio para varias ópticas | El administrador de la plataforma necesita dar de alta ópticas y cobrar una renta mensual, para ofrecer la solución a otras ópticas. | M11 | T20 | 36 | Derivado |
| RU-19 | Migración | El dueño necesita pasar sus pacientes del Excel al sistema, para no recapturarlos. | M1 | T04, T21 | 18, 19 | Derivado |

### 3.2 Requerimientos funcionales del sistema

| ID | RU | Enunciado (EARS) | Origen | CLAR | Estado |
|----|----|------------------|--------|------|--------|
| RS-RF-01 | RU-01 | El sistema debe registrar pacientes con nombre, teléfono, correo, fecha de nacimiento, sexo y, opcionalmente, dirección. | T11, T46 | 32, 49 | Derivado |
| RS-RF-02 | RU-01 | CUANDO se registre un paciente cuyos datos coincidan con los de otro según el criterio de duplicado, el sistema debe avisar del posible duplicado antes de guardar. | T66 | 43 | Derivado |
| RS-RF-03 | RU-01 | El sistema debe asociar cada paciente a la sucursal donde se registró. | T23, T59 | — | Derivado |
| RS-RF-04 | RU-01 | DONDE la óptica tenga activado compartir pacientes, el sistema debe permitir atender en cualquier sucursal a un paciente registrado en otra. | DA-06 | — | Propuesto |
| RS-RF-05 | RU-01 | El sistema debe permitir unir pacientes duplicados sólo a los roles autorizados, conservando todo su historial en el paciente resultante. | Sup. G | 26 | Propuesto |
| RS-RF-06 | RU-02 | El sistema debe registrar la aceptación del aviso de privacidad de cada paciente con fecha, versión del aviso y usuario que la recabó. | T56 | 21 | Derivado |
| RS-RF-07 | RU-02 | CUANDO se intente abrir una consulta de un paciente sin consentimiento registrado, el sistema debe impedirlo e indicar que falta. | Sup. G, T56 | 21 | Propuesto |
| RS-RF-08 | RU-03 | El sistema debe permitir agendar, reagendar y cancelar citas con paciente, sucursal, optometrista, fecha y hora. | T57 | 40 | Derivado |
| RS-RF-09 | RU-03 | CUANDO se agende una cita para un paciente nuevo, el sistema debe permitir registrarlo sólo con nombre y teléfono y completar sus datos después. | Sup. G | 40 | Propuesto |
| RS-RF-10 | RU-03 | El sistema debe permitir abrir una consulta sin cita previa. | T58 | — | Derivado |
| RS-RF-11a | RU-04 | El sistema debe registrar en cada consulta la fecha, los síntomas, las enfermedades, la herencia familiar, las observaciones y el análisis preliminar. | T09 | 37 | Derivado |
| RS-RF-11b | RU-04 | El sistema debe registrar la información complementaria del paciente (mascotas, deporte, actividades, pasatiempo, horas frente a pantallas, hábito de lectura) y sus antecedentes visuales. | T26, T45 | — | Derivado |
| RS-RF-11c | RU-04 | El sistema debe registrar los anexos oculares, las pruebas preliminares y el diagnóstico de salud. | T22, T26, T45 | — | Derivado |
| RS-RF-11d | RU-04 | El sistema debe registrar la graduación anterior, la queratometría, la retinoscopia y la agudeza visual sin y con corrección, estenopeico y final, por O.D., O.I. y A.O. | T25 | — | Derivado |
| RS-RF-11e | RU-04 | El sistema debe registrar la graduación final con esfera, cilindro, eje, ADD, altura y DIP por ojo. | T25 | 1 | Derivado |
| RS-RF-12 | RU-04 | El sistema debe registrar qué optometrista realizó cada consulta. | T22, Obs. NOM-004 | — | Propuesto |
| RS-RF-13 | RU-04 | El sistema debe impedir que recepción vea el expediente clínico. | T61 | — | Derivado |
| RS-RF-14 | RU-04 | CUANDO se corrija una consulta terminada, el sistema debe permitirlo sólo al optometrista que la hizo o al dueño, y conservar la versión anterior, el motivo y quién corrigió. | DA-02, DA-09 | 7 | Propuesto |
| RS-RF-15 | RU-04 | El sistema debe impedir borrar información clínica; sólo debe permitir anularla con motivo. | DA-09 | 41 | Propuesto |
| RS-RF-16 | RU-05 | CUANDO el optometrista cierre la graduación final, el sistema debe generar la receta con nombre del paciente, fecha, DIP, altura y, por ojo, esfera, cilindro, eje y adición. | T10, T27 | 1, 51 | Derivado |
| RS-RF-17 | RU-05 | El sistema debe exigir el eje sólo cuando haya cilindro, y aceptar esfera y cilindro de forma independiente. | T27 | — | Derivado |
| RS-RF-18 | RU-05 | El sistema debe imprimir la receta sin el campo "Rx-Paciente", porque el nombre ya va en el encabezado. Por ahora la receta no lleva cédula profesional. | T40, T43 | 2, 51 | Derivado |
| RS-RF-19 | RU-06 | El sistema debe administrar un catálogo de armazones, micas, accesorios y servicios (consulta), con un catálogo base precargado y editable. | T02, T29, DA-12 | 4, 39 | Propuesto |
| RS-RF-20 | RU-06 | El sistema debe distinguir cada armazón como producto según modelo, color y material, y registrar la marca y el tipo de bisagra como datos que influyen en su costo. El tamaño no cambia el costo; si distingue otro producto queda por definir. | T15, T63 | 27, 53 | Derivado |
| RS-RF-21 | RU-06 | El sistema debe describir cada mica por material, tipo y tratamientos. | T28 | 3 | Derivado |
| RS-RF-22 | RU-06 | El sistema debe registrar para cada producto su costo y su precio de venta. | T36, DA-03 | 5, 6 | Propuesto |
| RS-RF-23 | RU-06 | CUANDO cambie el costo o el precio de un producto, el sistema debe conservar en las ventas ya registradas el costo y el precio que tenían. | T36, DA-03 | — | Propuesto |
| RS-RF-24 | RU-07 | El sistema debe registrar cada venta con paciente, sucursal, partidas (armazón, lente, mica, accesorio o consulta), fecha, total, anticipo y saldo. | T12, T29 | 8 | Derivado |
| RS-RF-25 | RU-07 | DONDE la óptica tenga activada la bonificación de la consulta, CUANDO el paciente compre lentes, el sistema debe descontar la consulta de la venta. | T29, T60, DA-07 | — | Propuesto |
| RS-RF-26 | RU-07 | CUANDO un usuario con permiso cambie el precio o aplique un descuento, el sistema debe pedir un motivo y conservar el precio de lista. | T48, T49, T67, DA-04 | 6 | Propuesto |
| RS-RF-27 | RU-07 | El sistema debe registrar en cada venta quién la hizo, quién cobró cada pago y quién entregó. | T50, DA-08 | 9 | Propuesto |
| RS-RF-28 | RU-07 | CUANDO se cambie una partida de una venta ya registrada, el sistema debe conservar la partida original como cancelada, con motivo y usuario. | Sup. G | 25 | Propuesto |
| RS-RF-29 | RU-08 | El sistema debe aceptar pagos en efectivo, tarjeta y transferencia. | T51 | 11 | Derivado |
| RS-RF-30 | RU-08 | CUANDO se registre un anticipo o abono, el sistema debe aplicarlo a una venta, guardar fecha, monto, forma de pago y paciente, y emitir un recibo foliado. | T13, T24, T68 | 33 | Derivado |
| RS-RF-31 | RU-08 | El sistema debe generar los folios de recibo consecutivos por sucursal, sin permitir editarlos ni reutilizarlos. | DA-10 | — | Propuesto |
| RS-RF-32 | RU-08 | El sistema debe mostrar el saldo pendiente de cada venta y el estado de cuenta de cada paciente. | T39 | — | Derivado |
| RS-RF-33 | RU-08 | CUANDO se cancele un recibo, el sistema debe conservarlo marcado como cancelado, con motivo y usuario, y revertir su efecto en el saldo y en la caja. | T62 | 28 | Derivado |
| RS-RF-34 | RU-09 | El sistema debe manejar una caja por sucursal. CUANDO se abra la caja, el sistema debe registrar el fondo inicial si la óptica lo usa. | T62 | 44 | Derivado |
| RS-RF-35 | RU-09 | El sistema debe asociar cada cobro a la caja abierta de su sucursal. | T52, T68 | 10 | Derivado |
| RS-RF-36 | RU-09 | CUANDO se haga el corte, el sistema debe mostrar lo esperado por forma de pago, pedir lo contado y registrar la diferencia con un motivo. | T52, T68, DA-15 | — | Propuesto |
| RS-RF-37 | RU-09 | El sistema debe permitir el corte sólo al dueño o a quien él autorice. | T52, DA-04 | — | Propuesto |
| RS-RF-38 | RU-10 | El sistema debe administrar uno o más laboratorios con nombre y dirección. | T38, T54, DA-05 | — | Propuesto |
| RS-RF-39 | RU-10 | CUANDO una venta incluya lentes por fabricar, el sistema debe generar un pedido al laboratorio elegido, con la receta, el armazón, notas y un identificador que lo ligue al paciente. | T08, T10, T55 | 17, 22, 40, 45 | Derivado |
| RS-RF-40 | RU-10 | El sistema debe permitir que el pedido lleve un armazón del paciente, sin afectar inventario ni costo. | T53 | 12 | Derivado |
| RS-RF-41 | RU-10 | El sistema debe imprimir el pedido con los mismos datos que hoy se anotan en el block de recetas. | T55 | 17 | Derivado |
| RS-RF-42 | RU-10 | El sistema debe mostrar el estado de cada pedido: enviado, recibido, entregado o devuelto. | T18 | — | Derivado |
| RS-RF-43 | RU-11 | El sistema debe registrar compras al laboratorio, de contado o a crédito, con el ticket o la factura que las respalda. | T32, T33 | 16 | Derivado |
| RS-RF-44 | RU-11 | CUANDO llegue mercancía, el sistema debe permitir comparar lo recibido con lo indicado en el ticket o la factura y registrar diferencias. | T34 | — | Derivado |
| RS-RF-45 | RU-11 | CUANDO un producto llegue con una anomalía, el sistema debe registrar su devolución al laboratorio. | T35 | 13 | Derivado |
| RS-RF-46 | RU-11 | El sistema debe llevar el saldo por pagar a cada laboratorio y registrar los pagos que se le hacen. | T32 | 16 | Derivado |
| RS-RF-47 | RU-12 | El sistema debe listar los pedidos que el laboratorio ya entregó y que faltan por avisar o entregar. | T18 | — | Derivado |
| RS-RF-48 | RU-12 | CUANDO se marque un pedido como recibido, el sistema debe dejar pendiente el aviso de "lentes listos". | T17, T57 | — | Derivado |
| RS-RF-49 | RU-12 | El sistema debe registrar la entrega con fecha, usuario y lugar: sucursal, punto de encuentro o domicilio. | T17, DA-08 | 34 | Propuesto |
| RS-RF-50 | RU-12 | CUANDO se intente entregar una venta con saldo pendiente, el sistema debe pedir autorización y registrar quién autorizó. | Sup. G | 23 | Propuesto |
| RS-RF-51 | RU-13 | El sistema debe generar avisos de lentes listos, recordatorio de cita y recordatorio de pago pendiente, a partir de plantillas. | T57 | 20, 54 | Derivado |
| RS-RF-52 | RU-13 | CUANDO el usuario envíe un aviso, el sistema debe abrir WhatsApp con el mensaje redactado, sin enviarlo en automático, y marcar el aviso como enviado sólo cuando el usuario confirme que lo mandó. | T65 | 50 | Derivado |
| RS-RF-53 | RU-14 | El sistema debe llevar la existencia de cada producto por sucursal. | T14, T19 | 42 | Derivado |
| RS-RF-54 | RU-14 | CUANDO se registre una venta o una recepción de compra, el sistema debe restar o sumar la existencia. | T14 | 24 | Derivado |
| RS-RF-55 | RU-14 | El sistema debe permitir ajustes de inventario con motivo sólo a los roles autorizados. | Sup. G, DA-11 | 38 | Propuesto |
| RS-RF-56 | RU-14 | El sistema debe permitir capturar un conteo físico y mostrar las diferencias con la existencia registrada. | T64 | 38 | Derivado |
| RS-RF-57 | RU-15 | CUANDO un paciente requiera factura, el sistema debe generar un ticket con los datos que necesita el contador y marcar la venta como "por facturar". | T16, T37 | 29, 30 | Derivado |
| RS-RF-58 | RU-16 | El sistema debe mostrar al dueño ventas, cobros y saldos por sucursal y de toda la óptica, en un rango de fechas. | T04, T23 | 31, 48 | Derivado |
| RS-RF-59 | RU-17 | El sistema debe asignar a cada usuario uno o más roles y una o más sucursales. | T03, T41, DA-01 | — | Propuesto |
| RS-RF-60 | RU-17 | El sistema debe permitir cada acción sólo si el rol del usuario tiene ese permiso, y permitir al dueño otorgar permisos adicionales. | T05, T49, DA-04 | — | Propuesto |
| RS-RF-61 | RU-17 | El sistema debe registrar en bitácora quién crea, modifica, cancela o anula ventas, cobros, movimientos de inventario y expedientes, con fecha y hora. | T05, T14, DA-11 | — | Propuesto |
| RS-RF-62 | RU-18 | El sistema debe permitir dar de alta ópticas, cada una con sus sucursales, usuarios y datos. | T20, DA-13 | — | Propuesto |
| RS-RF-63 | RU-18 | El sistema debe controlar la suscripción mensual de cada óptica. | T20 | 36 | Derivado |
| RS-RF-64 | RU-19 | El sistema debe importar pacientes desde Excel, permitiendo relacionar las columnas del archivo con los campos del paciente. | T04, T21, DA-14 | 18, 19 | Propuesto |

### 3.3 Requerimientos no funcionales del sistema

| ID | Enunciado | Categoría | Origen | CLAR | Estado |
|----|-----------|-----------|--------|------|--------|
| RS-RNF-01 | El sistema debe permitir el acceso al expediente sólo a los roles clínicos y registrar todo acceso. *Candidato normativo:* se propone como parte del cumplimiento de la LFPDPPP para datos de salud; la obligación concreta está por verificar. | Privacidad | T61, DA-16 | 21 | Propuesto |
| RS-RNF-02 | El sistema debe conservar el expediente clínico sin borrar información. *Candidato normativo:* las notas citan un mínimo de 5 años según la NOM-004-SSA3-2012; plazo, vigencia y alcance están por verificar. | Retención | DA-09, DA-16 | 41 | Propuesto |
| RS-RNF-03 | El sistema debe cumplir con el aislamiento total de datos entre ópticas: ningún usuario ve datos de una óptica a la que no pertenece. | Seguridad | T20, DA-13 | — | Propuesto |
| RS-RNF-04 | El sistema debe cumplir con autenticación de doble factor para todos los usuarios de las ópticas. | Seguridad | T01, DA-13 | — | Propuesto |
| RS-RNF-05 | El sistema debe cumplir con la integridad de folios y bitácora: ningún usuario, ni siquiera el dueño, puede editar un folio emitido ni un registro de bitácora. | Integridad | T01, DA-10, DA-11 | — | Propuesto |
| RS-RNF-06 | El sistema debe estar disponible desde ambas sucursales durante su horario de operación y permitir recuperar la información ante una falla. **Incompleto:** faltan la métrica de disponibilidad, el tiempo de recuperación y la pérdida de datos aceptable. | Disponibilidad | T01, T04 | 35, 52 | Derivado |
| RS-RNF-07 | El sistema debe cumplir con un tiempo de respuesta y un volumen de datos por definir. **Incompleto:** falta la métrica. | Rendimiento | — | 35 | Propuesto |
| RS-RNF-08 | El sistema debe cumplir con importar el volumen actual de pacientes de la piloto en un tiempo por definir. **Incompleto:** falta la métrica. | Migración | T04 | 19 | Derivado |
| RS-RNF-09 | El sistema debe funcionar en navegador de computadora, tableta y celular, sin instalar programas. Navegadores y versiones por acordar. | Compatibilidad | DA-13 | 55 | Propuesto |
| RS-RNF-10 | El sistema debe rechazar toda operación de un usuario no autenticado o sin el permiso correspondiente, y registrar los intentos rechazados. | Seguridad | T01, T05 | 56 | Derivado |
| RS-RNF-11 | El sistema debe registrar cada operación completa o no registrarla: ninguna falla puede dejar, por ejemplo, un cobro sin su recibo o una venta sin sus partidas. | Integridad | T01 | — | Derivado |

---

## 4. Catálogo de brechas

*Fase 5.* Todas en estado **NEEDS CLARIFICATION**. La columna "Pregunta" remite a la lista de la próxima entrevista (#) o del contador (C).

| Código | Ambigüedad | Opciones planteadas | Impacto si no se resuelve | Pregunta de seguimiento | Origen |
|--------|-----------|---------------------|---------------------------|-------------------------|--------|
| CLAR-01 | Una receta o varias por uso (lejos, cerca, sol) | A: una receta por consulta. B: una receta por cada par de lentes. | Cambia la captura de la graduación y cuántos pedidos genera una venta. | ¿Hace una sola receta o una por cada par? (llevar dos ejemplos) — #1 | T42 |
| CLAR-02 | Recomendación del lente en la receta | A: se imprime para el laboratorio. B: es sólo interna. | Cambia el formato impreso de la receta. | ¿La recomendación del lente se imprime en la receta? — #2 | T44 |
| CLAR-03 | Efecto de la graduación en el precio de la mica | A: no influye. B: sube a partir de ciertos valores. | No se puede cotizar la mica de forma consistente. | ¿Desde qué valores cuesta más la mica? — #3 | G #13 |
| CLAR-04 | Lentes de contacto | A: se venden en la v1. B: fuera de alcance. | Cambia catálogo, receta e inventario (caducidad). | ¿Venden o planean vender lentes de contacto? — #4 | G #15 |
| CLAR-05 | Precios por sucursal | A: iguales en ambas. B: distintos por sucursal. | Cambia el modelo del catálogo de precios. | ¿Cada sucursal tiene precios distintos? — #5 | G bloque 2 |
| CLAR-06 | Modelo de precios | A: costo + precio de lista + descuento con motivo (DA-03). B: precio libre por venta. | Sin precio de lista no se puede medir el descuento ni el margen. | ¿Le funciona tener precio de lista y negociar sólo con descuento? — #6 | T47–T49 |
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
| CLAR-20 | Plazos de recordatorios | Revisión periódica y saldo vencido: plazos no indicados. | No se pueden generar los recordatorios automáticamente. | ¿Cada cuánto recomiendan revisión? ¿A cuántos días avisan del saldo? — #20 | G bloque 5, T57 |
| CLAR-21 | Aviso de privacidad y forma de aceptarlo | A: firma en papel. B: aceptación en pantalla. Redacción: no indicado. | Sin consentimiento no puede abrirse una consulta (RS-RF-07). | ¿Quién redacta el aviso y cómo lo acepta el paciente? — #21 | T56 |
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
| CLAR-43 | Criterio de posible duplicado | No indicado. El prototipo aprobado (T66) sólo muestra el aviso. | Demasiados o muy pocos avisos de duplicado. | ¿Con qué datos reconocen que un paciente ya está registrado? | T66 · *Reconciliación* |
| CLAR-44 | Fondo inicial de caja | A: la caja se abre con fondo. B: no usan fondo. | Cambia la apertura y el cálculo del corte. | ¿Dejan un fondo de cambio en la caja al iniciar el día? ¿De cuánto? | T62 · *Reconciliación* |
| CLAR-45 | Identificación de pedidos | No indicado. | Al recibir un paquete no se sabría de qué paciente es. | ¿Cómo saben de qué paciente es cada pedido que llega? ¿Quién lo recibe? | Sesión 2 sin respuesta · *Reconciliación* |
| CLAR-46 | Ratificación de la entrevista reconstruida | Asistentes de S2 y S3 inconsistentes en el insumo; respuestas de S3 recordadas (M). | Toda la matriz descansa en evidencia no ratificada. | ¿La óptica confirma la transcripción curada y quién asistió a cada sesión? | Insumo · *Reconciliación* |
| CLAR-47 | Documentos de muestra | Excel, receta, expediente, nota de venta y recibo ofrecidos en T21. | Los formatos impresos podrían no coincidir con los actuales. | ¿Pueden darnos las muestras, sin datos reales innecesarios? | T21 · *Reconciliación* |
| CLAR-48 | Reportes del dueño | No indicado. | RS-RF-58 queda sin contenido definido. | ¿Qué información revisa el dueño en el Excel concentrador y cada cuánto? | T04 · *Reconciliación* |
| CLAR-49 | Datos obligatorios del paciente | Sólo la dirección se confirmó como opcional. | Puede impedir registrar pacientes con datos incompletos. | ¿Qué datos del paciente son indispensables para registrarlo? | T11, T46 · *Reconciliación* |
| CLAR-50 | Confirmación de que un aviso se envió | A: el usuario confirma que lo mandó. B: se marca como enviado al abrir WhatsApp. | Con B, un aviso que no se mandó aparecería como enviado. | ¿Les sirve confirmar con un clic que el mensaje salió? | T65 · *Segunda revisión* |
| CLAR-51 | Datos definitivos de la receta | Material del lente en las notas iniciales; cédula "por ahora no" (T43). | El formato impreso podría cambiar o no cumplir lo que pida la normativa. | ¿Qué datos debe llevar la receta? ¿Cuándo empezaría a llevar la cédula? | T10, T27, T43, T44 · *Segunda revisión* |
| CLAR-52 | Disponibilidad y recuperación | Horario de operación, tiempo de recuperación y pérdida de datos aceptable: no indicados. | RS-RNF-06 queda sin métrica. | ¿En qué horario trabajan las sucursales? ¿Cuánto tiempo pueden operar sin sistema? | T01 · *Segunda revisión* |
| CLAR-53 | Identificación física de armazones | A: etiqueta con código. B: sin etiqueta, se identifica por modelo y color. | Sin identificación física no se puede contar el inventario ni vender sin confusión. | ¿Cómo distinguen hoy un armazón de otro en el exhibidor? | T15, T63 · *Segunda revisión* |
| CLAR-54 | Textos y periodicidad de los avisos | Textos de las plantillas y otros canales además de WhatsApp: no indicados. | Las plantillas se redactarían sin la voz de la óptica. | ¿Qué dicen hoy sus mensajes? ¿Usan otro canal además de WhatsApp? | T17, T57, T65 · *Segunda revisión* |
| CLAR-55 | Dispositivos y navegadores | Equipos de cada sucursal y su conexión: no indicados. | RS-RNF-09 no tiene matriz de compatibilidad. | ¿Qué computadoras, tabletas o celulares usan y cómo se conectan a internet? | DA-13 · *Segunda revisión* |
| CLAR-56 | Controles de seguridad y auditoría | Qué intentos rechazados se registran y quién revisa el registro: no indicado. | RS-RNF-10 no tiene criterio de revisión. | ¿Quién revisará los accesos y cada cuánto? | T01, T05 · *Segunda revisión* |

---

## 5. Backlog para Azure Boards

Jerarquía **Épica → Feature → User Story**. Cada nivel lleva criterios de aceptación; las historias, en formato Dado / Cuando / Entonces. Las etiquetas (tags) dan la trazabilidad hacia la matriz. Una historia cuyo requerimiento tiene un CLAR abierto lleva la etiqueta `Bloqueada-CLAR`: puede refinarse, pero no comprometerse en un sprint.

**Definición de terminado (aplica a todas las features).** Criterios de aceptación probados y aprobados; permisos por rol verificados; operaciones registradas en bitácora; funciona en los dispositivos acordados (RS-RNF-09); validado con el dueño de la óptica piloto.

### EP01 · Pacientes y privacidad

*Criterios de la épica:* todo paciente se registra una sola vez y queda ligado a su sucursal · ninguna consulta se abre sin consentimiento registrado.

**FT01.1 Registro de pacientes** — *Criterios:* recepción da de alta, busca y edita pacientes · el sistema avisa de posibles duplicados. `RU-01`

- **US-01 Registrar paciente** — Como recepcionista, quiero registrar a un paciente con sus datos, para ligarle sus consultas y ventas. `RS-RF-01` `RS-RF-03` `T11` `T46` `CLAR-49`
  - Dado el formulario de alta, cuando capturo nombre, teléfono, correo, fecha de nacimiento y sexo sin dirección, entonces el paciente se guarda en mi sucursal.
  - Dado que falta un dato definido como obligatorio (CLAR-49), cuando intento guardar, entonces el sistema lo impide y señala el dato faltante.
  - Dado un paciente guardado, cuando lo busco por nombre o teléfono, entonces aparece en los resultados.
- **US-02 Avisar de posible duplicado** — Como recepcionista, quiero que el sistema me avise si el paciente ya existe, para no duplicarlo. `RS-RF-02` `T66` `CLAR-43`
  - Dado un paciente existente, cuando registro otro cuyos datos coinciden según el criterio de duplicado (CLAR-43), entonces el sistema muestra el posible duplicado antes de guardar.
  - Dado el aviso, cuando elijo el paciente existente, entonces no se crea uno nuevo.
  - Dado el aviso, cuando confirmo que es otra persona, entonces el sistema guarda el nuevo paciente.
- **US-03 Unir pacientes duplicados** — Como dueño, quiero unir dos registros del mismo paciente, para tener un solo expediente. `RS-RF-05` `Bloqueada-CLAR` `CLAR-26`
  - Dado dos pacientes duplicados, cuando el dueño los une, entonces consultas, ventas y pagos quedan en el paciente resultante.
  - Dado un usuario sin permiso, cuando intenta unir pacientes, entonces el sistema lo impide.
- **US-35 Compartir pacientes entre sucursales** — Como dueño, quiero decidir si mis sucursales comparten pacientes, para atender en cualquiera a quien ya está registrado. `RS-RF-04` `T23` `T59` `DA-06` `CLAR-45`
  - Dado que la óptica no comparte pacientes, cuando recepción busca un paciente de otra sucursal, entonces no aparece en los resultados.
  - Dado que el dueño activa compartir pacientes, cuando recepción busca un paciente de otra sucursal, entonces lo encuentra y puede atenderlo.

**FT01.2 Consentimiento** — *Criterios:* cada paciente tiene registrada su aceptación del aviso vigente. `RU-02` `Bloqueada-CLAR` `CLAR-21`

- **US-04 Registrar aceptación del aviso de privacidad** — Como recepcionista, quiero registrar que el paciente aceptó el aviso, para poder atenderlo conforme a la ley. `RS-RF-06` `RS-RF-07` `T56`
  - Dado un paciente sin consentimiento, cuando registro su aceptación, entonces queda con fecha, versión del aviso y mi usuario.
  - Dado un paciente sin consentimiento, cuando el optometrista intenta abrir una consulta, entonces el sistema lo impide e indica que falta.

### EP02 · Agenda, consulta y receta

*Criterios de la épica:* el flujo cita → consulta → receta funciona de principio a fin en una sucursal · sólo los roles clínicos ven el expediente.

**FT02.1 Agenda** — *Criterios:* recepción agenda, reagenda y cancela citas · se puede atender sin cita. `RU-03` `CLAR-40`

- **US-05 Agendar cita** — Como recepcionista, quiero agendar una cita con optometrista, fecha y hora, para organizar la atención. `RS-RF-08` `RS-RF-09` `T57`
  - Dado un horario libre, cuando guardo la cita, entonces queda "programada" con paciente, sucursal, optometrista, fecha y hora.
  - Dado un paciente nuevo, cuando capturo sólo nombre y teléfono, entonces se registra y la cita queda ligada a él.
  - Dado un horario ocupado del optometrista, cuando intento agendar, entonces el sistema avisa y pide otro horario.

**FT02.2 Consulta y expediente** — *Criterios:* la historia clínica tiene los campos de la hoja de ejemplo · las correcciones quedan registradas. `RU-04`

- **US-06 Registrar consulta** — Como optometrista, quiero capturar la historia clínica, para conservar el historial del paciente. `RS-RF-10` `RS-RF-11a`…`RS-RF-11e` `RS-RF-12` `T09` `T25` `T26` `T58`
  - Dado un paciente con o sin cita, cuando abro una consulta, entonces el sistema muestra los campos de la historia clínica de ejemplo.
  - Dado una consulta guardada, cuando la reviso, entonces aparece el optometrista que la realizó.
  - Dado un usuario de recepción, cuando intenta abrir el expediente, entonces el sistema lo impide. `RS-RF-13` `T61`
- **US-07 Corregir consulta terminada** — Como optometrista, quiero corregir una consulta cerrada, para arreglar un error sin perder lo anterior. `RS-RF-14` `RS-RF-15` `Bloqueada-CLAR` `CLAR-07`
  - Dado una consulta cerrada, cuando su optometrista o el dueño la corrige con motivo, entonces se guarda la nueva versión y se conserva la anterior.
  - Dado otro optometrista, cuando intenta corregirla, entonces el sistema lo impide.
  - Dado cualquier usuario, cuando intenta borrar información clínica, entonces el sistema sólo ofrece anularla con motivo.

**FT02.3 Receta** — *Criterios:* la receta se genera desde la graduación final y se imprime para el laboratorio. `RU-05` `CLAR-01` `CLAR-02`

- **US-08 Emitir e imprimir receta** — Como optometrista, quiero generar la receta desde la graduación final, para enviarla al laboratorio. `RS-RF-16` `RS-RF-17` `RS-RF-18` `T27` `T40` `T43` `CLAR-51`
  - Dado una graduación final, cuando cierro la consulta, entonces se genera la receta con nombre, fecha, DIP, altura y esfera, cilindro, eje y adición por ojo.
  - Dado un ojo sin cilindro, cuando capturo la graduación, entonces el eje no es obligatorio; con cilindro, sí.
  - Dado una receta, cuando la imprimo, entonces no aparecen "Rx-Paciente" ni la cédula profesional.

### EP03 · Catálogo y precios

*Criterios de la épica:* cada producto tiene costo y precio de venta · el margen de cada venta se puede conocer.

**FT03.1 Catálogo de productos** — *Criterios:* la óptica arranca con un catálogo base y lo edita · los armazones se distinguen por sus atributos. `RU-06` `CLAR-27` `CLAR-39`

- **US-09 Administrar armazones** — Como dueño, quiero dar de alta armazones con sus atributos, para distinguir uno de otro. `RS-RF-19` `RS-RF-20` `T15` `T63` `CLAR-27` `CLAR-53`
  - Dado el catálogo, cuando registro un armazón con modelo, color y material distintos a los de otro, entonces queda como producto distinto.
  - Dado un armazón, cuando lo registro, entonces puedo capturar su marca y su tipo de bisagra junto con su costo.
- **US-10 Administrar micas** — Como dueño, quiero registrar micas por material, tipo y tratamiento, para cotizarlas. `RS-RF-21` `T28` `CLAR-03`
  - Dado el catálogo, cuando registro una mica, entonces debo indicar material y tipo, y puedo agregar tratamientos.

**FT03.2 Costos y precios** — *Criterios:* los cambios de costo no alteran ventas anteriores. `RU-06` `Bloqueada-CLAR` `CLAR-06`

- **US-11 Registrar costo y precio** — Como dueño, quiero registrar costo y precio de venta de cada producto, para conocer mi margen. `RS-RF-22` `RS-RF-23` `T36` `DA-03`
  - Dado un producto, cuando capturo costo y precio, entonces ambos quedan vigentes desde ese momento.
  - Dado una venta ya registrada, cuando cambio el costo del producto, entonces la venta conserva el costo y el precio que tenía.

### EP04 · Venta, cobranza y caja

*Criterios de la épica:* toda venta muestra su saldo · todo cobro tiene recibo foliado · cada sucursal cierra su caja una vez al día.

**FT04.1 Venta** — *Criterios:* la venta registra partidas, anticipo y saldo · los descuentos quedan con motivo. `RU-07` `CLAR-08` `CLAR-25`

- **US-12 Registrar venta con anticipo** — Como recepcionista, quiero registrar una venta con su anticipo, para saber cuánto queda por pagar. `RS-RF-24` `RS-RF-27` `T12` `T67`
  - Dado un paciente, cuando agrego armazón, lente y mica como partidas separadas y registro un anticipo, entonces la venta muestra total, anticipo y saldo.
  - Dado una venta guardada, cuando la consulto, entonces aparece quién la registró.
- **US-13 Bonificar la consulta** — Como dueño, quiero que la consulta se descuente si el paciente compra lentes, para aplicar mi política comercial. `RS-RF-25` `T29` `T60` `DA-07`
  - Dado la bonificación activada, cuando el paciente con consulta compra lentes, entonces el costo de la consulta se descuenta de la venta.
  - Dado la bonificación desactivada, cuando el paciente compra lentes, entonces la consulta se cobra.
- **US-14 Aplicar descuento** — Como vendedor con permiso, quiero aplicar un descuento con motivo, para negociar sin perder el precio de lista. `RS-RF-26` `T49` `T67` `DA-04`
  - Dado un usuario con permiso, cuando aplica un descuento, entonces el sistema pide motivo y conserva el precio de lista.
  - Dado un usuario sin permiso, cuando intenta cambiar el precio, entonces el sistema lo impide.
- **US-36 Cambiar una partida de la venta** — Como recepcionista, quiero cambiar un producto de una venta ya registrada, para atender el cambio que pide el paciente sin perder lo que se vendió. `RS-RF-28` `Bloqueada-CLAR` `CLAR-25`
  - Dado una venta registrada, cuando cambio una partida con motivo, entonces la partida original queda cancelada con motivo y usuario, y la nueva se agrega.
  - Dado el cambio, cuando consulto la venta, entonces el total y el saldo se recalculan.

**FT04.2 Cobranza** — *Criterios:* cada pago genera recibo foliado · el estado de cuenta muestra el saldo por venta. `RU-08` `CLAR-11` `CLAR-33`

- **US-15 Registrar abono** — Como recepcionista, quiero registrar un abono y entregar recibo, para llevar la cuenta del paciente. `RS-RF-29` `RS-RF-30` `RS-RF-31` `T13` `T24` `T51` `T68`
  - Dado una venta con saldo, cuando registro un abono en efectivo, tarjeta o transferencia, entonces el saldo baja y se emite un recibo con el siguiente folio de la sucursal.
  - Dado un abono mayor que el saldo, cuando intento guardarlo, entonces el sistema lo impide.
  - Dado un recibo emitido, cuando alguien intenta editar su folio, entonces el sistema lo impide.
- **US-16 Consultar estado de cuenta** — Como recepcionista, quiero ver lo que debe un paciente, para informarle su saldo. `RS-RF-32` `T39`
  - Dado un paciente con ventas, cuando abro su estado de cuenta, entonces veo cada venta con su total, pagos y saldo.
- **US-17 Cancelar recibo** — Como dueño, quiero cancelar un recibo erróneo, para corregir el saldo. `RS-RF-33` `Bloqueada-CLAR` `CLAR-28`
  - Dado un recibo, cuando lo cancelo con motivo, entonces queda marcado como cancelado y el saldo y la caja se ajustan.

**FT04.3 Caja** — *Criterios:* una caja por sucursal · el corte registra diferencias con motivo. `RU-09` `CLAR-10`

- **US-18 Abrir caja** — Como recepcionista, quiero abrir la caja de mi sucursal, para empezar a cobrar. `RS-RF-34` `RS-RF-35` `T62` `CLAR-44`
  - Dado una sucursal sin caja abierta, cuando abro la caja (capturando el fondo inicial si la óptica lo usa), entonces la caja queda abierta y los cobros se le asocian.
  - Dado una caja abierta, cuando intento abrir otra en la misma sucursal, entonces el sistema lo impide.
- **US-19 Hacer corte de caja** — Como dueño, quiero hacer el corte del día, para dejar de cuadrar contra Excel. `RS-RF-36` `RS-RF-37` `T52` `T68` `DA-15`
  - Dado una caja con cobros del día, cuando inicio el corte, entonces veo lo esperado por forma de pago.
  - Dado el monto contado, cuando no coincide con lo esperado, entonces el sistema registra la diferencia y pide un motivo.
  - Dado un usuario sin autorización del dueño, cuando intenta hacer el corte, entonces el sistema lo impide.

### EP05 · Laboratorio

*Criterios de la épica:* todo lente por fabricar tiene pedido con estado · la deuda con cada laboratorio está al día.

**FT05.1 Pedidos al laboratorio** — *Criterios:* el pedido se genera desde la venta y se imprime · se sabe en qué estado está. `RU-10` `CLAR-17` `CLAR-40`

- **US-20 Generar pedido** — Como recepcionista, quiero generar el pedido al laboratorio desde la venta, para mandar a fabricar los lentes. `RS-RF-38` `RS-RF-39` `RS-RF-41` `T10` `T55`
  - Dado una venta con lentes por fabricar, cuando genero el pedido, entonces lleva la receta, el armazón, el laboratorio elegido, las notas y un identificador del paciente (CLAR-45).
  - Dado un pedido, cuando lo imprimo, entonces contiene los datos del block de recetas actual.
- **US-21 Pedido con armazón del paciente** — Como recepcionista, quiero indicar que el armazón es del paciente, para no afectar inventario. `RS-RF-40` `T53` `CLAR-12`
  - Dado un pedido, cuando marco "armazón del paciente", entonces no se descuenta inventario ni se suma costo.

**FT05.2 Compras y deuda** — *Criterios:* toda compra tiene su documento · el saldo por laboratorio refleja compras, devoluciones y pagos. `RU-11` `CLAR-13` `CLAR-16`

- **US-22 Registrar compra y recepción** — Como dueño, quiero registrar una compra y revisar lo recibido, para controlar lo que llega. `RS-RF-43` `RS-RF-44` `T33` `T34`
  - Dado un ticket o factura, cuando registro la compra de contado o a crédito, entonces queda ligada al laboratorio y al documento.
  - Dado una recepción, cuando lo contado no coincide con el documento, entonces se registra la diferencia.
- **US-23 Devolver al laboratorio y pagar** — Como dueño, quiero registrar devoluciones y pagos, para saber cuánto debo. `RS-RF-45` `RS-RF-46` `T32` `T35`
  - Dado un producto con anomalía, cuando registro la devolución, entonces queda pendiente de respuesta del laboratorio.
  - Dado una compra a crédito, cuando registro un pago, entonces baja el saldo con ese laboratorio.

### EP06 · Entrega y avisos

*Criterios de la épica:* recepción sabe qué llegó sin revisar físicamente · todo aviso enviado queda registrado.

**FT06.1 Recepción y entrega** — *Criterios:* lista de pedidos recibidos sin entregar · cada entrega registra quién, cuándo y dónde. `RU-12` `CLAR-23` `CLAR-34`

- **US-24 Ver pedidos listos** — Como recepcionista, quiero ver qué pedidos ya entregó el laboratorio, para avisar al paciente. `RS-RF-42` `RS-RF-47` `RS-RF-48` `T18`
  - Dado pedidos recibidos, cuando abro la lista, entonces veo los que faltan por avisar o entregar.
  - Dado un pedido, cuando lo marco como recibido, entonces queda pendiente el aviso de "lentes listos".
- **US-25 Registrar entrega** — Como recepcionista, quiero registrar la entrega, para cerrar el pedido. `RS-RF-49` `RS-RF-50` `T17`
  - Dado un pedido recibido, cuando registro la entrega en sucursal, punto de encuentro o domicilio, entonces queda con fecha, lugar y mi usuario.
  - Dado una venta con saldo, cuando intento entregar, entonces el sistema pide autorización y registra quién autorizó.

**FT06.2 Avisos por WhatsApp** — *Criterios:* tres tipos de aviso con plantilla · el envío es manual con un clic. `RU-13` `CLAR-20` `CLAR-54`

- **US-26 Enviar aviso** — Como recepcionista, quiero enviar avisos por WhatsApp con un clic, para no redactarlos a mano. `RS-RF-51` `RS-RF-52` `T57` `T65` `CLAR-50`
  - Dado un aviso pendiente de lentes listos, cita o pago, cuando hago clic en enviar, entonces se abre WhatsApp con el mensaje de la plantilla.
  - Dado que abrí WhatsApp, cuando confirmo que el mensaje salió, entonces el aviso deja de aparecer en los pendientes y queda registrado como enviado.
  - Dado que abrí WhatsApp, cuando no confirmo el envío, entonces el aviso sigue pendiente.

### EP07 · Inventario

*Criterios de la épica:* la existencia por sucursal coincide con ventas y compras · todo ajuste tiene motivo y responsable.

**FT07.1 Existencias** — *Criterios:* ventas y compras mueven la existencia automáticamente. `RU-14` `CLAR-24` `CLAR-42`

- **US-27 Consultar existencia** — Como dueño, quiero ver la existencia por producto y sucursal, para saber qué resurtir. `RS-RF-53` `RS-RF-54` `T14` `T30`
  - Dado una venta de un armazón, cuando se guarda, entonces la existencia de esa sucursal baja en uno.
  - Dado una recepción de compra, cuando se confirma, entonces la existencia sube.

**FT07.2 Ajustes y conteos** — *Criterios:* los ajustes sólo los hacen roles autorizados. `RU-14` `Bloqueada-CLAR` `CLAR-38`

- **US-28 Conteo físico y ajuste** — Como dueño, quiero capturar un conteo físico, para corregir diferencias. `RS-RF-55` `RS-RF-56` `T64`
  - Dado un conteo capturado, cuando lo comparo, entonces veo las diferencias con la existencia registrada.
  - Dado una diferencia, cuando la ajusto con motivo, entonces la existencia se corrige y queda en bitácora.
  - Dado un usuario sin permiso, cuando intenta ajustar, entonces el sistema lo impide.

### EP08 · Facturación y reportes

*Criterios de la épica:* el contador recibe lo que necesita para facturar · el dueño ve la información de ambas sucursales sin Excel.

**FT08.1 Ticket para facturar** — *Criterios:* toda venta que requiere factura queda marcada "por facturar" con su ticket para el contador. `RU-15` `Bloqueada-CLAR` `CLAR-29` `CLAR-30`

- **US-29 Marcar venta por facturar** — Como recepcionista, quiero generar el ticket de una venta que requiere factura, para enviarlo al contador. `RS-RF-57` `T37`
  - Dado una venta, cuando el paciente pide factura, entonces se genera el ticket y la venta queda "por facturar".

**FT08.2 Reportes del dueño** — *Criterios:* el dueño consulta ventas, cobros y saldos por sucursal y en total, en un rango de fechas. `RU-16` `CLAR-31`

- **US-30 Ver resumen por sucursal** — Como dueño, quiero ver ventas, cobros y saldos por sucursal y en total, para dejar el Excel concentrador. `RS-RF-58` `T04` `T23`
  - Dado un rango de fechas, cuando abro el resumen, entonces veo los totales de cada sucursal y de toda la óptica.

### EP09 · Accesos, gobernanza y plataforma

*Criterios de la épica:* nadie hace lo que su rol no permite · toda operación sensible queda en bitácora · los datos de cada óptica están aislados.

**FT09.1 Usuarios y permisos** — *Criterios:* cada usuario tiene roles y sucursales asignados · toda acción sin permiso se rechaza · las operaciones sensibles quedan en bitácora. `RU-17`

- **US-31 Administrar usuarios y roles** — Como dueño, quiero asignar roles, sucursales y permisos, para controlar quién hace qué. `RS-RF-59` `RS-RF-60` `T05` `T49` `DA-01`
  - Dado un usuario nuevo, cuando le asigno rol y sucursal, entonces sólo ve y hace lo que su rol permite en esa sucursal.
  - Dado una recepcionista, cuando le otorgo el permiso de descuento, entonces puede aplicar descuentos.
- **US-32 Consultar bitácora** — Como dueño, quiero ver quién hizo cada operación, para tener el control que hoy no existe. `RS-RF-61` `RS-RNF-05` `T14` `DA-11`
  - Dado una venta cancelada, cuando consulto la bitácora, entonces veo quién la canceló, cuándo y por qué.
  - Dado un registro de bitácora, cuando cualquier usuario intenta modificarlo, entonces el sistema lo impide.

**FT09.2 Plataforma para varias ópticas** — *Criterios:* cada óptica nueva arranca con su dueño y datos aislados de las demás · sus pacientes de Excel se importan sin recaptura. `RU-18` `RU-19` `CLAR-36` `CLAR-19`

- **US-33 Dar de alta una óptica** — Como administrador de la plataforma, quiero dar de alta una óptica con su dueño, para que empiece a usar el sistema. `RS-RF-62` `RS-RNF-03` `RS-RNF-04` `T20`
  - Dado una óptica nueva, cuando la doy de alta, entonces su dueño recibe acceso con doble factor y sólo ve los datos de su óptica.
- **US-34 Importar pacientes desde Excel** — Como dueño, quiero importar mis pacientes desde Excel, para no recapturarlos. `RS-RF-64` `T04` `Bloqueada-CLAR`
  - Dado un archivo de Excel, cuando relaciono sus columnas con los campos del paciente, entonces el sistema importa los registros y reporta los que no pudo importar.
- **US-37 Controlar la suscripción de cada óptica** — Como administrador de la plataforma, quiero llevar la suscripción mensual de cada óptica, para cobrar la renta del servicio. `RS-RF-63` `T20` `Bloqueada-CLAR` `CLAR-36`
  - Dado una óptica dada de alta, cuando consulto su suscripción, entonces veo su plan, su estado y su próxima fecha de pago.
  - Dado una suscripción vencida, cuando la óptica intenta operar, entonces el sistema aplica la regla que se defina en CLAR-36.

---

## 6. Lista de verificación

| Punto del procedimiento (§8) | Estado |
|------------------------------|--------|
| La transcripción curada no conserva muletillas y mantiene la terminología del cliente ("óptica matriz", "block de recetas", "Rx-Paciente", "mica"). | ✔ |
| Ningún fragmento excluido contenía una regla, un dato o una restricción. | ✔ No se excluyó ningún turno; los elementos excluidos están en la sección 1.13. |
| Cada requerimiento tiene identificador único y usa su patrón (RU, EARS, RNF). | ✔ 19 RU, 68 RS-RF, 11 RS-RNF (64 derivados, 34 propuestos). |
| Los RNF incluyen métrica y condición. | ✘ Parcial: RS-RNF-06, RS-RNF-07 y RS-RNF-08 no tienen métrica (CLAR-52, CLAR-35, CLAR-19). |
| Cada fragmento pertenece a un módulo y es rastreable hasta su turno. | ✔ T01–T68 asignados a M1–M12. |
| Cada decisión abierta está en el catálogo CLAR con opciones, impacto y pregunta. | ✔ 56 brechas (42 de A + 7 desde B + 7 de la segunda revisión). |
| La minuta lista objetivos y roles con permisos. | ✔ |
| El interesado revisó la transcripción curada y confirmó que refleja lo que quiso decir. | ✘ Pendiente (CLAR-46): validar en la próxima entrevista, junto con las DA-01 a DA-16. Las respuestas de la sesión 3 son recordadas (M) y requieren esa confirmación. |
| Reconciliación de dos curados independientes (A y B). | ✔ Sección 0. |
| Cada requerimiento funcional tiene al menos una historia en el backlog. | ✔ 68/68 RS-RF cubiertos por 37 historias (US-35 a US-37 se agregaron para RS-RF-04, 28 y 63). El CSV se genera con `03_generar_backlog_azure.py`. |

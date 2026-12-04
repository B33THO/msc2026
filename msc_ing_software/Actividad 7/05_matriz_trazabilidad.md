# Matriz de trazabilidad — Sistema de gestión para ópticas (óptica piloto)

**Fecha:** 03/12/2026 · **Analista:** Alberto · **Insumos:** [01_entrevista_reconstruida.md](01_entrevista_reconstruida.md) (turnos) · [02_curado_de_entrevista.md](02_curado_de_entrevista.md) (requerimientos, brechas y backlog) · [03_backlog_azure_boards.csv](03_backlog_azure_boards.csv) (tablero)

*Generada con `python 05_generar_matriz_trazabilidad.py`. Si cambia el curado, se vuelve a generar; no se edita a mano.*

**Cadena trazada:** turno de la entrevista (T) o decisión del analista (DA) → requerimiento de usuario (RU) → requerimiento del sistema (RS-RF / RS-RNF) → brecha abierta (CLAR) → Épica · Feature · User Story en Azure Boards. En Azure, las etiquetas (tags) de cada elemento repiten estos códigos, así que la cadena se puede recorrer en los dos sentidos.

1. [Resumen de cobertura](#1-resumen-de-cobertura)
2. [Matriz hacia adelante: requerimiento de usuario → tablero](#2-matriz-hacia-adelante-requerimiento-de-usuario--tablero)
3. [Matriz detallada: requerimiento del sistema → historia](#3-matriz-detallada-requerimiento-del-sistema--historia)
4. [Matriz hacia atrás: turno → requerimientos](#4-matriz-hacia-atrás-turno--requerimientos)
5. [Decisiones del analista → requerimientos](#5-decisiones-del-analista--requerimientos)
6. [Brechas → requerimientos afectados](#6-brechas--requerimientos-afectados)
7. [Huecos y observaciones](#7-huecos-y-observaciones)

---

## 1. Resumen de cobertura

| Eslabón | Total | Trazados | Cobertura | Sin trazar |
|---------|------:|---------:|----------:|------------|
| Turnos que originan al menos un requerimiento | 68 | 66 | 97 % | T31, T42 |
| RU con Feature en el tablero | 19 | 19 | 100 % | — |
| RS-RF con User Story | 68 | 68 | 100 % | — |
| RS-RNF con User Story | 11 | 3 | 27 % | RS-RNF-01, RS-RNF-02, RS-RNF-06, RS-RNF-07, RS-RNF-08, RS-RNF-09, RS-RNF-10, RS-RNF-11 |
| User Stories con RS | 37 | 37 | 100 % | — |
| DA que respaldan algún RS | 16 | 16 | 100 % | — |
| CLAR ligadas a algún RU o RS | 56 | 54 | 96 % | CLAR-46, CLAR-47 |

De los 79 requerimientos del sistema, **46 son Derivados** (salen de lo que dijo la óptica) y **33 Propuestos** (incluyen una DA, un supuesto o una norma). **10 de 37 historias** llevan `Bloqueada-CLAR`: pueden refinarse, pero no comprometerse en un sprint hasta resolver su brecha.

---

## 2. Matriz hacia adelante: requerimiento de usuario → tablero

| RU | Título | Módulo | Turnos | RS del sistema | Épica · Feature | User Stories | CLAR | Estado |
|----|--------|--------|--------|----------------|-----------------|--------------|------|--------|
| RU-01 | Registro de pacientes | M2 | T06, T11, T23, T46, T59, T66 | RS-RF-01, RS-RF-02, RS-RF-03, RS-RF-04, RS-RF-05 | EP01 · FT01.1 | US-01, US-02, US-03, US-35 | CLAR-18, CLAR-19, CLAR-26, CLAR-32, CLAR-43, CLAR-49 | Derivado |
| RU-02 | Consentimiento | M2 | T56, Obs. LFPDPPP | RS-RF-06, RS-RF-07 | EP01 · FT01.2 | US-04 | CLAR-21 | Propuesto |
| RU-03 | Agenda | M3 | T57, T58 | RS-RF-08, RS-RF-09, RS-RF-10 | EP02 · FT02.1 | US-05, US-06 | CLAR-20, CLAR-40 | Derivado |
| RU-04 | Expediente clínico | M3 | T09, T22, T25, T26, T45, T61 | RS-RF-11a, RS-RF-11b, RS-RF-11c, RS-RF-11d, RS-RF-11e, RS-RF-12, RS-RF-13, RS-RF-14, RS-RF-15 | EP02 · FT02.2 | US-06, US-07 | CLAR-07, CLAR-37, CLAR-41 | Derivado |
| RU-05 | Receta | M4 | T10, T27, T40, T43, T44 | RS-RF-16, RS-RF-17, RS-RF-18 | EP02 · FT02.3 | US-08 | CLAR-01, CLAR-02, CLAR-51 | Derivado |
| RU-06 | Catálogo y precios | M5 | T15, T28, T29, T36, T47, T48, T49, T63 | RS-RF-19, RS-RF-20, RS-RF-21, RS-RF-22, RS-RF-23 | EP03 · FT03.1<br>EP03 · FT03.2 | US-09, US-10, US-11 | CLAR-03, CLAR-04, CLAR-05, CLAR-06, CLAR-27, CLAR-39, CLAR-53 | Derivado |
| RU-07 | Venta | M6 | T12, T29, T50, T60, T67 | RS-RF-24, RS-RF-25, RS-RF-26, RS-RF-27, RS-RF-28 | EP04 · FT04.1 | US-12, US-13, US-14, US-36 | CLAR-08, CLAR-09, CLAR-22, CLAR-25 | Derivado |
| RU-08 | Cobranza | M6 | T13, T24, T39, T51, T68 | RS-RF-29, RS-RF-30, RS-RF-31, RS-RF-32, RS-RF-33 | EP04 · FT04.2 | US-15, US-16, US-17 | CLAR-11, CLAR-28, CLAR-33 | Derivado |
| RU-09 | Caja | M6 | T52, T62, T68 | RS-RF-34, RS-RF-35, RS-RF-36, RS-RF-37 | EP04 · FT04.3 | US-18, US-19 | CLAR-10, CLAR-28, CLAR-44 | Derivado |
| RU-10 | Pedido al laboratorio | M7 | T08, T10, T53, T55 | RS-RF-38, RS-RF-39, RS-RF-40, RS-RF-41, RS-RF-42 | EP05 · FT05.1 | US-20, US-21, US-24 | CLAR-12, CLAR-17, CLAR-40, CLAR-45 | Derivado |
| RU-11 | Compras y deuda con laboratorios | M7 | T32, T33, T34, T35, T38, T54 | RS-RF-43, RS-RF-44, RS-RF-45, RS-RF-46 | EP05 · FT05.2 | US-22, US-23 | CLAR-13, CLAR-16 | Derivado |
| RU-12 | Entrega | M8 | T07, T17, T18 | RS-RF-47, RS-RF-48, RS-RF-49, RS-RF-50 | EP06 · FT06.1 | US-24, US-25 | CLAR-14, CLAR-15, CLAR-23, CLAR-34, CLAR-45 | Derivado |
| RU-13 | Avisos | M8 | T57, T65 | RS-RF-51, RS-RF-52 | EP06 · FT06.2 | US-26 | CLAR-20, CLAR-50, CLAR-54 | Derivado |
| RU-14 | Inventario | M9 | T14, T19, T30, T64 | RS-RF-53, RS-RF-54, RS-RF-55, RS-RF-56 | EP07 · FT07.1<br>EP07 · FT07.2 | US-27, US-28 | CLAR-24, CLAR-38, CLAR-42 | Derivado |
| RU-15 | Facturación | M10 | T16, T37 | RS-RF-57 | EP08 · FT08.1 | US-29 | CLAR-29, CLAR-30 | Derivado |
| RU-16 | Información consolidada | M1 | T04, T23 | RS-RF-58 | EP08 · FT08.2 | US-30 | CLAR-31, CLAR-48 | Derivado |
| RU-17 | Accesos | M11 | T03, T05, T49, T61 | RS-RF-59, RS-RF-60, RS-RF-61 | EP09 · FT09.1 | US-31, US-32 | CLAR-56 | Derivado |
| RU-18 | Servicio para varias ópticas | M11 | T20 | RS-RF-62, RS-RF-63 | EP09 · FT09.2 | US-33, US-37 | CLAR-36 | Derivado |
| RU-19 | Migración | M1 | T04, T21 | RS-RF-64 | EP09 · FT09.2 | US-34 | CLAR-18, CLAR-19 | Derivado |

---

## 3. Matriz detallada: requerimiento del sistema → historia

Una fila por requerimiento del sistema. **Origen** separa lo que dijo la óptica (turnos) de lo que propone el analista (DA) y de otras fuentes (supuestos de la guía, observaciones normativas). 🔒 = la historia lleva `Bloqueada-CLAR`.

### 3.1 Funcionales

| RS-RF | RU | Turnos | DA / otro | CLAR | User Story | Feature | Épica | Estado |
|-------|----|--------|-----------|------|------------|---------|-------|--------|
| RS-RF-01 | RU-01 | T11, T46 | — | CLAR-32, CLAR-49 | US-01 Registrar paciente | FT01.1 | EP01 | Derivado |
| RS-RF-02 | RU-01 | T66 | — | CLAR-43 | US-02 Avisar de posible duplicado | FT01.1 | EP01 | Derivado |
| RS-RF-03 | RU-01 | T23, T59 | — | — | US-01 Registrar paciente | FT01.1 | EP01 | Derivado |
| RS-RF-04 | RU-01 | — | DA-06 | — | US-35 Compartir pacientes entre sucursales | FT01.1 | EP01 | Propuesto |
| RS-RF-05 | RU-01 | — | Sup. G | CLAR-26 | US-03 Unir pacientes duplicados 🔒 | FT01.1 | EP01 | Propuesto |
| RS-RF-06 | RU-02 | T56 | — | CLAR-21 | US-04 Registrar aceptación del aviso de privacidad 🔒 | FT01.2 | EP01 | Derivado |
| RS-RF-07 | RU-02 | T56 | Sup. G | CLAR-21 | US-04 Registrar aceptación del aviso de privacidad 🔒 | FT01.2 | EP01 | Propuesto |
| RS-RF-08 | RU-03 | T57 | — | CLAR-40 | US-05 Agendar cita | FT02.1 | EP02 | Derivado |
| RS-RF-09 | RU-03 | — | Sup. G | CLAR-40 | US-05 Agendar cita | FT02.1 | EP02 | Propuesto |
| RS-RF-10 | RU-03 | T58 | — | — | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-11a | RU-04 | T09 | — | CLAR-37 | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-11b | RU-04 | T26, T45 | — | — | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-11c | RU-04 | T22, T26, T45 | — | — | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-11d | RU-04 | T25 | — | — | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-11e | RU-04 | T25 | — | CLAR-01 | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-12 | RU-04 | T22 | Obs. NOM-004 | — | US-06 Registrar consulta | FT02.2 | EP02 | Propuesto |
| RS-RF-13 | RU-04 | T61 | — | — | US-06 Registrar consulta | FT02.2 | EP02 | Derivado |
| RS-RF-14 | RU-04 | — | DA-02, DA-09 | CLAR-07 | US-07 Corregir consulta terminada 🔒 | FT02.2 | EP02 | Propuesto |
| RS-RF-15 | RU-04 | — | DA-09 | CLAR-41 | US-07 Corregir consulta terminada 🔒 | FT02.2 | EP02 | Propuesto |
| RS-RF-16 | RU-05 | T10, T27 | — | CLAR-01, CLAR-51 | US-08 Emitir e imprimir receta | FT02.3 | EP02 | Derivado |
| RS-RF-17 | RU-05 | T27 | — | — | US-08 Emitir e imprimir receta | FT02.3 | EP02 | Derivado |
| RS-RF-18 | RU-05 | T40, T43 | — | CLAR-02, CLAR-51 | US-08 Emitir e imprimir receta | FT02.3 | EP02 | Derivado |
| RS-RF-19 | RU-06 | T02, T29 | DA-12 | CLAR-04, CLAR-39 | US-09 Administrar armazones | FT03.1 | EP03 | Propuesto |
| RS-RF-20 | RU-06 | T15, T63 | — | CLAR-27, CLAR-53 | US-09 Administrar armazones | FT03.1 | EP03 | Derivado |
| RS-RF-21 | RU-06 | T28 | — | CLAR-03 | US-10 Administrar micas | FT03.1 | EP03 | Derivado |
| RS-RF-22 | RU-06 | T36 | DA-03 | CLAR-05, CLAR-06 | US-11 Registrar costo y precio 🔒 | FT03.2 | EP03 | Propuesto |
| RS-RF-23 | RU-06 | T36 | DA-03 | — | US-11 Registrar costo y precio 🔒 | FT03.2 | EP03 | Propuesto |
| RS-RF-24 | RU-07 | T12, T29 | — | CLAR-08 | US-12 Registrar venta con anticipo | FT04.1 | EP04 | Derivado |
| RS-RF-25 | RU-07 | T29, T60 | DA-07 | — | US-13 Bonificar la consulta | FT04.1 | EP04 | Propuesto |
| RS-RF-26 | RU-07 | T48, T49, T67 | DA-04 | CLAR-06 | US-14 Aplicar descuento | FT04.1 | EP04 | Propuesto |
| RS-RF-27 | RU-07 | T50 | DA-08 | CLAR-09 | US-12 Registrar venta con anticipo | FT04.1 | EP04 | Propuesto |
| RS-RF-28 | RU-07 | — | Sup. G | CLAR-25 | US-36 Cambiar una partida de la venta 🔒 | FT04.1 | EP04 | Propuesto |
| RS-RF-29 | RU-08 | T51 | — | CLAR-11 | US-15 Registrar abono | FT04.2 | EP04 | Derivado |
| RS-RF-30 | RU-08 | T13, T24, T68 | — | CLAR-33 | US-15 Registrar abono | FT04.2 | EP04 | Derivado |
| RS-RF-31 | RU-08 | — | DA-10 | — | US-15 Registrar abono | FT04.2 | EP04 | Propuesto |
| RS-RF-32 | RU-08 | T39 | — | — | US-16 Consultar estado de cuenta | FT04.2 | EP04 | Derivado |
| RS-RF-33 | RU-08 | T62 | — | CLAR-28 | US-17 Cancelar recibo 🔒 | FT04.2 | EP04 | Derivado |
| RS-RF-34 | RU-09 | T62 | — | CLAR-44 | US-18 Abrir caja | FT04.3 | EP04 | Derivado |
| RS-RF-35 | RU-09 | T52, T68 | — | CLAR-10 | US-18 Abrir caja | FT04.3 | EP04 | Derivado |
| RS-RF-36 | RU-09 | T52, T68 | DA-15 | — | US-19 Hacer corte de caja | FT04.3 | EP04 | Propuesto |
| RS-RF-37 | RU-09 | T52 | DA-04 | — | US-19 Hacer corte de caja | FT04.3 | EP04 | Propuesto |
| RS-RF-38 | RU-10 | T38, T54 | DA-05 | — | US-20 Generar pedido | FT05.1 | EP05 | Propuesto |
| RS-RF-39 | RU-10 | T08, T10, T55 | — | CLAR-17, CLAR-22, CLAR-40, CLAR-45 | US-20 Generar pedido | FT05.1 | EP05 | Derivado |
| RS-RF-40 | RU-10 | T53 | — | CLAR-12 | US-21 Pedido con armazón del paciente | FT05.1 | EP05 | Derivado |
| RS-RF-41 | RU-10 | T55 | — | CLAR-17 | US-20 Generar pedido | FT05.1 | EP05 | Derivado |
| RS-RF-42 | RU-10 | T18 | — | — | US-24 Ver pedidos listos | FT06.1 | EP06 | Derivado |
| RS-RF-43 | RU-11 | T32, T33 | — | CLAR-16 | US-22 Registrar compra y recepción | FT05.2 | EP05 | Derivado |
| RS-RF-44 | RU-11 | T34 | — | — | US-22 Registrar compra y recepción | FT05.2 | EP05 | Derivado |
| RS-RF-45 | RU-11 | T35 | — | CLAR-13 | US-23 Devolver al laboratorio y pagar | FT05.2 | EP05 | Derivado |
| RS-RF-46 | RU-11 | T32 | — | CLAR-16 | US-23 Devolver al laboratorio y pagar | FT05.2 | EP05 | Derivado |
| RS-RF-47 | RU-12 | T18 | — | — | US-24 Ver pedidos listos | FT06.1 | EP06 | Derivado |
| RS-RF-48 | RU-12 | T17, T57 | — | — | US-24 Ver pedidos listos | FT06.1 | EP06 | Derivado |
| RS-RF-49 | RU-12 | T17 | DA-08 | CLAR-34 | US-25 Registrar entrega | FT06.1 | EP06 | Propuesto |
| RS-RF-50 | RU-12 | — | Sup. G | CLAR-23 | US-25 Registrar entrega | FT06.1 | EP06 | Propuesto |
| RS-RF-51 | RU-13 | T57 | — | CLAR-20, CLAR-54 | US-26 Enviar aviso | FT06.2 | EP06 | Derivado |
| RS-RF-52 | RU-13 | T65 | — | CLAR-50 | US-26 Enviar aviso | FT06.2 | EP06 | Derivado |
| RS-RF-53 | RU-14 | T14, T19 | — | CLAR-42 | US-27 Consultar existencia | FT07.1 | EP07 | Derivado |
| RS-RF-54 | RU-14 | T14 | — | CLAR-24 | US-27 Consultar existencia | FT07.1 | EP07 | Derivado |
| RS-RF-55 | RU-14 | — | DA-11, Sup. G | CLAR-38 | US-28 Conteo físico y ajuste 🔒 | FT07.2 | EP07 | Propuesto |
| RS-RF-56 | RU-14 | T64 | — | CLAR-38 | US-28 Conteo físico y ajuste 🔒 | FT07.2 | EP07 | Derivado |
| RS-RF-57 | RU-15 | T16, T37 | — | CLAR-29, CLAR-30 | US-29 Marcar venta por facturar 🔒 | FT08.1 | EP08 | Derivado |
| RS-RF-58 | RU-16 | T04, T23 | — | CLAR-31, CLAR-48 | US-30 Ver resumen por sucursal | FT08.2 | EP08 | Derivado |
| RS-RF-59 | RU-17 | T03, T41 | DA-01 | — | US-31 Administrar usuarios y roles | FT09.1 | EP09 | Propuesto |
| RS-RF-60 | RU-17 | T05, T49 | DA-04 | — | US-31 Administrar usuarios y roles | FT09.1 | EP09 | Propuesto |
| RS-RF-61 | RU-17 | T05, T14 | DA-11 | — | US-32 Consultar bitácora | FT09.1 | EP09 | Propuesto |
| RS-RF-62 | RU-18 | T20 | DA-13 | — | US-33 Dar de alta una óptica | FT09.2 | EP09 | Propuesto |
| RS-RF-63 | RU-18 | T20 | — | CLAR-36 | US-37 Controlar la suscripción de cada óptica 🔒 | FT09.2 | EP09 | Derivado |
| RS-RF-64 | RU-19 | T04, T21 | DA-14 | CLAR-18, CLAR-19 | US-34 Importar pacientes desde Excel 🔒 | FT09.2 | EP09 | Propuesto |

### 3.2 No funcionales

Los no funcionales no son historias propias: se verifican en la **Definición de terminado** de todas las features y en las historias que los citan.

| RS-RNF | Categoría | Turnos | DA / otro | CLAR | User Story que lo cita | Estado |
|--------|-----------|--------|-----------|------|------------------------|--------|
| RS-RNF-01 | Privacidad | T61 | DA-16 | CLAR-21 | transversal | Propuesto |
| RS-RNF-02 | Retención | — | DA-09, DA-16 | CLAR-41 | transversal | Propuesto |
| RS-RNF-03 | Seguridad | T20 | DA-13 | — | US-33 Dar de alta una óptica | Propuesto |
| RS-RNF-04 | Seguridad | T01 | DA-13 | — | US-33 Dar de alta una óptica | Propuesto |
| RS-RNF-05 | Integridad | T01 | DA-10, DA-11 | — | US-32 Consultar bitácora | Propuesto |
| RS-RNF-06 | Disponibilidad | T01, T04 | — | CLAR-35, CLAR-52 | transversal | Derivado |
| RS-RNF-07 | Rendimiento | — | — | CLAR-35 | transversal | Propuesto |
| RS-RNF-08 | Migración | T04 | — | CLAR-19 | transversal | Derivado |
| RS-RNF-09 | Compatibilidad | — | DA-13 | CLAR-55 | Definición de terminado | Propuesto |
| RS-RNF-10 | Seguridad | T01, T05 | — | CLAR-56 | transversal | Derivado |
| RS-RNF-11 | Integridad | T01 | — | — | transversal | Derivado |

---

## 4. Matriz hacia atrás: turno → requerimientos

Para cada turno de la entrevista, qué requerimientos originó y en qué historias terminó. Responde a la pregunta *¿qué pasó con lo que dijo la óptica?*


### Sesión 1

| Turno | Lo que dijo la óptica | RU | RS | User Stories | Brechas que planteó |
|-------|----------------------|----|----|--------------|---------------------|
| T01 | Hoy todo el proceso se hace con hojas de cálculo y WhatsApp. Se detectaron problemas de seguridad,… | — | RS-RNF-04, RS-RNF-05, RS-RNF-06, RS-RNF-10, RS-RNF-11 | US-32, US-33 | CLAR-52, CLAR-56 |
| T02 | La óptica atiende pacientes con estos servicios: examen de refracción, diagnóstico, venta de lentes, venta… | — | RS-RF-19 | US-09 | — |
| T03 | La óptica piloto tiene 3 personas: el dueño administrador y 2 secretarias. | RU-17 | RS-RF-59 | US-31 | — |
| T04 | La administración se basa en tres archivos de Excel: uno por cada una de las dos sucursales y un tercero… | RU-16, RU-19 | RS-RF-58, RS-RF-64, RS-RNF-06, RS-RNF-08 | US-30, US-34 | CLAR-48 |
| T05 | Las secretarias manipulan el archivo de su sucursal: crean registros y ven los datos. Tienen acceso total… | RU-17 | RS-RF-60, RS-RF-61, RS-RNF-10 | US-31, US-32 | CLAR-56 |
| T06 | La atención al cliente sigue este orden: preguntas generales, registro del cliente, examen y venta. | RU-01 | — | — | — |
| T07 | Funciones del negocio: atención a pacientes, entregas y su registro, cobros y su registro, ventas y su… | RU-12 | — | — | — |
| T08 | Un laboratorio funciona como proveedor: surte micas, armazones y accesorios. | RU-10 | RS-RF-39 | US-20 | — |
| T09 | Lo central es el control de pacientes y sus expedientes, donde se registra: fecha del registro, síntomas,… | RU-04 | RS-RF-11a | US-06 | — |
| T10 | Después de la consulta se emite una receta, que se imprime y se envía al laboratorio. Contiene: fecha,… | RU-05, RU-10 | RS-RF-16, RS-RF-39 | US-08, US-20 | CLAR-51 |
| T11 | Del paciente interesa: nombre, teléfono, correo, fecha de nacimiento, sexo y dirección (opcional). | RU-01 | RS-RF-01 | US-01 | CLAR-49 |
| T12 | Al registrar una venta en el Excel se guarda: cantidad total, anticipo, restante, productos y fecha. | RU-07 | RS-RF-24 | US-12 | — |
| T13 | Además del anticipo, se aceptan pagos parciales. De cada pago se debe conocer: fecha, monto, paciente y… | RU-08 | RS-RF-30 | US-15 | — |
| T14 | El inventario es muy básico: no distingue marcas ni materiales, lo que repercute en el costo. Los… | RU-14 | RS-RF-53, RS-RF-54, RS-RF-61 | US-27, US-32 | — |
| T15 | Lo que hace variar el costo del armazón: marca, tipo de bisagra, material y color. Los distintos tamaños… | RU-06 | RS-RF-20 | US-09 | CLAR-27, CLAR-53 |
| T16 | La óptica emite facturas a sus pacientes; falta definir cómo se hace hoy. | RU-15 | RS-RF-57 | US-29 | CLAR-30 |
| T17 | Las entregas se hacen principalmente en la sucursal. Cuando llega el producto se revisan los paquetes y se… | RU-12 | RS-RF-48, RS-RF-49 | US-24, US-25 | CLAR-54 |
| T18 | Se necesita un listado de lo que el laboratorio ya entregó, para no revisar físicamente antes de notificar… | RU-12 | RS-RF-42, RS-RF-47 | US-24 | — |
| T19 | Se quiere un sistema que conecte todos los módulos e implemente los que hoy no se usan bien, como el… | RU-14 | RS-RF-53 | US-27 | — |
| T20 | Además de resolver los problemas de la óptica, la idea es ofrecer la solución a más ópticas mediante una… | RU-18 | RS-RF-62, RS-RF-63, RS-RNF-03 | US-33, US-37 | CLAR-36, CLAR-41 |
| T21 | Para la siguiente sesión, la óptica proporcionará muestras de: los Excel actuales, una receta, un… | RU-19 | RS-RF-64 | US-34 | CLAR-47 |

### Sesión 2

| Turno | Lo que dijo la óptica | RU | RS | User Stories | Brechas que planteó |
|-------|----------------------|----|----|--------------|---------------------|
| T22 | Sí: el optometrista hace la revisión, el diagnóstico y las recetas. | RU-04 | RS-RF-11c, RS-RF-12 | US-06 | — |
| T23 | La óptica piloto mantiene separados los pacientes y las finanzas de cada sucursal, con un archivo general… | RU-01, RU-16 | RS-RF-03, RS-RF-58 | US-01, US-30 | — |
| T24 | ¿Se entrega algún comprobante del pago parcial? → Sí: notas y recibos de dinero foliados. | RU-08 | RS-RF-30 | US-15 | — |
| T25 | Se entregó una historia clínica de ejemplo. Incluye: graduación anterior, queratometría, retinoscopia,… | RU-04 | RS-RF-11d, RS-RF-11e | US-06 | — |
| T26 | Datos personales e información complementaria (mascotas, deporte, actividades, pasatiempo, horas frente a… | RU-04 | RS-RF-11b, RS-RF-11c | US-06 | — |
| T27 | Nombre del paciente, fecha, DIP, altura y una tabla por ojo con esfera, cilindro, eje y adición. Esfera y… | RU-05 | RS-RF-16, RS-RF-17 | US-08 | CLAR-51 |
| T28 | ¿Hay atributos en las micas que cambien su precio? → Material, tipo y tratamiento. | RU-06 | RS-RF-21 | US-10 | — |
| T29 | Armazón, lente y mica. La consulta no se cobra si el paciente compra el lente, pero debe quedar la opción… | RU-06, RU-07 | RS-RF-19, RS-RF-24, RS-RF-25 | US-09, US-12, US-13 | — |
| T30 | No hay control: cuando se ve un espacio vacío en el anaquel, se resurte. | RU-14 | — | — | CLAR-38 |
| T31 | ¿El laboratorio tiene catálogo de productos? → No. *(contexto)* | — | — | — | — |
| T32 | ¿Hay cuentas por pagar con el laboratorio o todo es de contado? → Se puede comprar a crédito. | RU-11 | RS-RF-43, RS-RF-46 | US-22, US-23 | — |
| T33 | El laboratorio entrega ticket o factura; si se requiere, puede facturar a la óptica. | RU-11 | RS-RF-43 | US-22 | — |
| T34 | Se cuenta el producto contra el ticket o la factura que entrega el laboratorio. | RU-11 | RS-RF-44 | US-22 | — |
| T35 | Si un producto presenta alguna anomalía, se devuelve al proveedor. | RU-11 | RS-RF-45 | US-23 | — |
| T36 | Los costos del laboratorio cambian cada 6 a 8 meses, con variaciones muy pequeñas. | RU-06 | RS-RF-22, RS-RF-23 | US-11 | — |
| T37 | Cuando un cliente requiere factura, se envía el ticket al contador y él se encarga. | RU-15 | RS-RF-57 | US-29 | CLAR-30 |
| T38 | ¿Qué datos del laboratorio se guardan? → Nombre y dirección. | RU-11 | RS-RF-38 | US-20 | — |
| T39 | Con el presupuesto anotado en la historia clínica y con notas y recibos impresos. | RU-08 | RS-RF-32 | US-16 | — |

### Sesión 3

| Turno | Lo que dijo la óptica | RU | RS | User Stories | Brechas que planteó |
|-------|----------------------|----|----|--------------|---------------------|
| T40 | Es el nombre del paciente, que ya está en el encabezado; se omite. | RU-05 | RS-RF-18 | US-08 | — |
| T41 | ¿Quién es el optometrista de la óptica? → El dueño es el optometrista. | — | RS-RF-59 | US-31 | — |
| T42 | No se planteó: la pregunta no quedó clara en la reunión. En los ejemplos que mostró la óptica sólo se vio… *(sólo brecha)* | — | — | — | CLAR-01 |
| T43 | ¿La receta debe llevar la cédula profesional del optometrista? → Por ahora no. | RU-05 | RS-RF-18 | US-08 | CLAR-51 |
| T44 | ¿La recomendación del lente se imprime en la receta para el laboratorio o es sólo interna? → Falta… | RU-05 | — | — | CLAR-02, CLAR-51 |
| T45 | Los campos de la historia clínica de ejemplo (digitalizada) se quedan como están. | RU-04 | RS-RF-11b, RS-RF-11c | US-06 | — |
| T46 | Sí se captura el sexo. La dirección también, pero es opcional. | RU-01 | RS-RF-01 | US-01 | CLAR-49 |
| T47 | No sigue una fórmula. El dueño conoce el costo y le sube una cantidad que varía según el cliente. | RU-06 | — | — | CLAR-06 |
| T48 | Lo fija a criterio, sin un proceso sistemático. Puede darle a una persona un precio y a otra uno distinto… | RU-06 | RS-RF-26 | US-14 | CLAR-06 |
| T49 | En la piloto, el dueño pone el precio según el cliente. | RU-06, RU-17 | RS-RF-26, RS-RF-60 | US-14, US-31 | CLAR-06 |
| T50 | En la piloto, el dueño (que es el optometrista) hace las consultas y las ventas. Las recepcionistas… | RU-07 | RS-RF-27 | US-12 | CLAR-09 |
| T51 | ¿Qué formas de pago aceptan hoy? → Efectivo, tarjeta y transferencia. | RU-08 | RS-RF-29 | US-15 | CLAR-11 |
| T52 | Una vez al día. Lo hace el dueño: cuenta el dinero y lo compara con lo registrado en el Excel. | RU-09 | RS-RF-35, RS-RF-36, RS-RF-37 | US-18, US-19 | — |
| T53 | Sí aceptan. Qué pasa si se rompe no se preguntó. | RU-10 | RS-RF-40 | US-21 | CLAR-12 |
| T54 | Por el momento trabajan con uno solo. Los días de crédito no se respondieron. | RU-11 | RS-RF-38 | US-20 | CLAR-16 |
| T55 | Anotan los datos necesarios en un block de recetas y eso es lo que envían. | RU-10 | RS-RF-39, RS-RF-41 | US-20 | CLAR-17 |
| T56 | Actualmente no tienen aviso de privacidad. | RU-02 | RS-RF-06, RS-RF-07 | US-04 | CLAR-21 |
| T57 | Avisan cuando los lentes están listos y mandan recordatorios de citas y de pagos pendientes. | RU-03, RU-13 | RS-RF-08, RS-RF-48, RS-RF-51 | US-05, US-24, US-26 | CLAR-20, CLAR-54 |
| T58 | Se atiende a pacientes que llegan sin cita. → Sí. | RU-03 | RS-RF-10 | US-06 | — |
| T59 | Cada sucursal maneja sus propios pacientes; no se comparten. → Sí, en la piloto. | RU-01 | RS-RF-03 | US-01 | — |
| T60 | En la piloto, la consulta no se cobra si el paciente compra los lentes. | RU-07 | RS-RF-25 | US-13 | — |
| T61 | Recepción no ve el expediente clínico. → Correcto. | RU-04, RU-17 | RS-RF-13, RS-RNF-01 | US-06 | — |
| T62 | Sí, una caja por sucursal. Lo de cancelar el recibo no se confirmó. | RU-09 | RS-RF-33, RS-RF-34 | US-17, US-18 | CLAR-28, CLAR-44 |
| T63 | Cada modelo + color de armazón es un producto distinto. → Sí, pero también influye el material. | RU-06 | RS-RF-20 | US-09 | CLAR-27, CLAR-53 |
| T64 | Hoy no llevan inventario como tal: con una inspección física se dan cuenta de qué falta. | RU-14 | RS-RF-56 | US-28 | CLAR-24, CLAR-38 |
| T65 | Los avisos se envían por WhatsApp con un clic, no en automático. → Sí. | RU-13 | RS-RF-52 | US-26 | CLAR-50, CLAR-54 |
| T66 | Se recorrió; la óptica lo aprobó sin cambios. | RU-01 | RS-RF-02 | US-02 | CLAR-43 |
| T67 | Se recorrió; la óptica lo aprobó sin cambios. | RU-07 | RS-RF-26 | US-14 | — |
| T68 | Se recorrió; la óptica lo aprobó sin cambios. | RU-08, RU-09 | RS-RF-30, RS-RF-35, RS-RF-36 | US-15, US-18, US-19 | — |

---

## 5. Decisiones del analista → requerimientos

Lo que la óptica no dijo pero el analista propone. Cada DA debe validarse con la óptica (CLAR-46) antes de dar por firmes los requerimientos que respalda.

| DA | Requerimientos que respalda | User Stories |
|----|-----------------------------|--------------|
| DA-01 | RS-RF-59 | US-31 |
| DA-02 | RS-RF-14 | US-07 |
| DA-03 | RS-RF-22, RS-RF-23 | US-11 |
| DA-04 | RS-RF-26, RS-RF-37, RS-RF-60 | US-14, US-19, US-31 |
| DA-05 | RS-RF-38 | US-20 |
| DA-06 | RS-RF-04 | US-35 |
| DA-07 | RS-RF-25 | US-13 |
| DA-08 | RS-RF-27, RS-RF-49 | US-12, US-25 |
| DA-09 | RS-RF-14, RS-RF-15, RS-RNF-02 | US-07 |
| DA-10 | RS-RF-31, RS-RNF-05 | US-15, US-32 |
| DA-11 | RS-RF-55, RS-RF-61, RS-RNF-05 | US-28, US-32 |
| DA-12 | RS-RF-19 | US-09 |
| DA-13 | RS-RF-62, RS-RNF-03, RS-RNF-04, RS-RNF-09 | US-33 |
| DA-14 | RS-RF-64 | US-34 |
| DA-15 | RS-RF-36 | US-19 |
| DA-16 | RS-RNF-01, RS-RNF-02 | — |

---

## 6. Brechas → requerimientos afectados

Qué queda en pausa mientras una brecha siga abierta. El texto de cada brecha está en el [catálogo de brechas](02_curado_de_entrevista.md#4-catálogo-de-brechas).

| CLAR | RU | RS afectados | User Stories afectadas |
|------|----|--------------|------------------------|
| CLAR-01 | RU-05 | RS-RF-11e, RS-RF-16 | US-06, US-08 |
| CLAR-02 | RU-05 | RS-RF-18 | US-08 |
| CLAR-03 | RU-06 | RS-RF-21 | US-10 |
| CLAR-04 | RU-06 | RS-RF-19 | US-09 |
| CLAR-05 | RU-06 | RS-RF-22 | US-11 |
| CLAR-06 | RU-06 | RS-RF-22, RS-RF-26 | US-11, US-14 |
| CLAR-07 | RU-04 | RS-RF-14 | US-07 |
| CLAR-08 | RU-07 | RS-RF-24 | US-12 |
| CLAR-09 | RU-07 | RS-RF-27 | US-12 |
| CLAR-10 | RU-09 | RS-RF-35 | US-18 |
| CLAR-11 | RU-08 | RS-RF-29 | US-15 |
| CLAR-12 | RU-10 | RS-RF-40 | US-21 |
| CLAR-13 | RU-11 | RS-RF-45 | US-23 |
| CLAR-14 | RU-12 | — | — |
| CLAR-15 | RU-12 | — | — |
| CLAR-16 | RU-11 | RS-RF-43, RS-RF-46 | US-22, US-23 |
| CLAR-17 | RU-10 | RS-RF-39, RS-RF-41 | US-20 |
| CLAR-18 | RU-01, RU-19 | RS-RF-64 | US-34 |
| CLAR-19 | RU-01, RU-19 | RS-RF-64, RS-RNF-08 | US-34 |
| CLAR-20 | RU-03, RU-13 | RS-RF-51 | US-26 |
| CLAR-21 | RU-02 | RS-RF-06, RS-RF-07, RS-RNF-01 | US-04 |
| CLAR-22 | RU-07 | RS-RF-39 | US-20 |
| CLAR-23 | RU-12 | RS-RF-50 | US-25 |
| CLAR-24 | RU-14 | RS-RF-54 | US-27 |
| CLAR-25 | RU-07 | RS-RF-28 | US-36 |
| CLAR-26 | RU-01 | RS-RF-05 | US-03 |
| CLAR-27 | RU-06 | RS-RF-20 | US-09 |
| CLAR-28 | RU-08, RU-09 | RS-RF-33 | US-17 |
| CLAR-29 | RU-15 | RS-RF-57 | US-29 |
| CLAR-30 | RU-15 | RS-RF-57 | US-29 |
| CLAR-31 | RU-16 | RS-RF-58 | US-30 |
| CLAR-32 | RU-01 | RS-RF-01 | US-01 |
| CLAR-33 | RU-08 | RS-RF-30 | US-15 |
| CLAR-34 | RU-12 | RS-RF-49 | US-25 |
| CLAR-35 | — | RS-RNF-06, RS-RNF-07 | — |
| CLAR-36 | RU-18 | RS-RF-63 | US-37 |
| CLAR-37 | RU-04 | RS-RF-11a | US-06 |
| CLAR-38 | RU-14 | RS-RF-55, RS-RF-56 | US-28 |
| CLAR-39 | RU-06 | RS-RF-19 | US-09 |
| CLAR-40 | RU-03, RU-10 | RS-RF-08, RS-RF-09, RS-RF-39 | US-05, US-20 |
| CLAR-41 | RU-04 | RS-RF-15, RS-RNF-02 | US-07 |
| CLAR-42 | RU-14 | RS-RF-53 | US-27 |
| CLAR-43 | RU-01 | RS-RF-02 | US-02 |
| CLAR-44 | RU-09 | RS-RF-34 | US-18 |
| CLAR-45 | RU-10, RU-12 | RS-RF-39 | US-20 |
| CLAR-46 | — | — | — |
| CLAR-47 | — | — | — |
| CLAR-48 | RU-16 | RS-RF-58 | US-30 |
| CLAR-49 | RU-01 | RS-RF-01 | US-01 |
| CLAR-50 | RU-13 | RS-RF-52 | US-26 |
| CLAR-51 | RU-05 | RS-RF-16, RS-RF-18 | US-08 |
| CLAR-52 | — | RS-RNF-06 | — |
| CLAR-53 | RU-06 | RS-RF-20 | US-09 |
| CLAR-54 | RU-13 | RS-RF-51 | US-26 |
| CLAR-55 | — | RS-RNF-09 | — |
| CLAR-56 | RU-17 | RS-RNF-10 | — |

---

## 7. Huecos y observaciones

- **Turnos sin requerimiento (2):** T31 es de contexto; T42 planteó CLAR-01. Ningún turno se excluyó (ver §1.13 del curado).
- **RS-RNF sin historia que los cite (8):** RS-RNF-01, RS-RNF-02, RS-RNF-06, RS-RNF-07, RS-RNF-08, RS-RNF-09, RS-RNF-10, RS-RNF-11. Se verifican de forma transversal (Definición de terminado y pruebas de plataforma).
- **CLAR sin requerimiento ligado (2):** CLAR-46, CLAR-47. Son preguntas generales del proyecto (alcance, validación, muestras).

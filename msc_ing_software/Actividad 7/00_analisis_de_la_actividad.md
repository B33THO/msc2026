# ¿Qué está pasando en el curso? Análisis antes de construir la Actividad 7

> Documento de trabajo para entender qué pide el profesor, qué material ya tenemos y qué falta. Todavía no es la entrega.

---

## 1. Lo que pide la Actividad 7

Una **presentación ejecutiva** de 10 a 12 minutos, con **estadísticas tipo dashboard primero y el detalle después**, que cubra cinco entregables:

| # | Entregable | En una frase |
|---|------------|--------------|
| 1 | Entrevista | De dónde salió la información |
| 2 | Proceso de transformación de la entrevista a requerimientos | Cómo se limpió y clasificó |
| 3 | Requerimientos funcionales, no funcionales, de usuario y de sistema | El resultado: la matriz |
| 4 | Proceso de creación del tablero de Azure Boards | Cómo los requerimientos se volvieron trabajo |
| 5 | Demo del tablero | Mostrarlo en vivo |

La imagen `ejemplo de entregable.png` deja claro el estilo que espera: fondo oscuro, **números grandes** (“69 requerimientos y 26 brechas”, “104 historias en Azure Boards”) y una cadena con flechas **SRS → Backlog → Diagramas UML → Código y pruebas**. Esas cifras son de otro conjunto de datos, no de nuestro proyecto: no hay que copiarlas.

---

## 2. Qué está enseñando el profesor (el hilo que no se ve en clase)

Aunque en clase parezca que divaga, todo el material apunta a **una sola cadena de trabajo**, en la que cada paso produce el insumo del siguiente:

```
Entrevista ──► Curación ──► Matriz RU / RS-RF / RS-RNF ──► Brechas CLAR ──► Backlog (Azure Boards) ──► UML ──► Código y pruebas
   (voz del      (5 fases)      (redactada con EARS)         (lo que el        (Epic > Feature >          (siguiente
    cliente)                                                  cliente no         Story > Task)              actividad)
                                                              decidió)
```

La idea de fondo, que viene de los documentos de SDD, es: **la especificación es la fuente de verdad y el código se deriva de ella**. Lo que se enseña es la **trazabilidad**: poder seguir una línea de código hasta una tarea, de la tarea a la historia, de la historia al requerimiento y del requerimiento a lo que dijo el cliente.

Visto así, las herramientas que nos pidió dar de alta tienen su lugar en la cadena:

| Herramienta | Papel en la cadena |
|-------------|--------------------|
| Azure DevOps (Boards) | Backlog y seguimiento del trabajo (entregables 4 y 5) |
| Figma | Diseño de pantallas / prototipo (después del backlog) |
| Canva | Presentaciones ejecutivas como ésta |
| Slack | Comunicación del equipo |
| IA (ChatGPT, Claude) | Ejecuta la curación con un prompt controlado; no se le deja “inventar” |

### Por qué generó contenido con IA en clase

Probablemente lo hizo a propósito: el mensaje del curso es que **la IA es parte del proceso, pero gobernada por un procedimiento**. El `04-Prompt para curar requerimientos.docx` es justamente eso: un prompt con reglas (“no inventes”, “lo no decidido es brecha”, “todo requerimiento se rastrea a un turno”). Proyectar y leer la salida es su forma de enseñar el método, aunque como dinámica de clase sea lenta.

---

## 3. El material de la carpeta, pieza por pieza

### 3.1 Procedimiento de curación (`03-Procedimiento de Curación…docx`, autor @Edgar)

Es el **núcleo metodológico** y lo que hay que exponer en el entregable 2. Cinco fases:

| Fase | Qué se hace | Producto |
|------|-------------|----------|
| 1. Ingesta y desruidización | Numerar turnos (T01, T02…), quitar muletillas y frases especulativas, conservar la terminología del cliente | Transcripción limpia |
| 2. Filtrado | Cada fragmento es: requerimiento, dolor de negocio, ambigüedad o ruido (sólo el ruido se descarta) | Corpus filtrado |
| 3. Clasificación con EARS | RU: “El [rol] necesita [acción] para [propósito]”. RS-RF: ubicuo / CUANDO… / DONDE…. RS-RNF: “cumplir con [métrica] en [condición]” | Matriz de requerimientos |
| 4. Estructura modular | Agrupar por módulos según el ciclo de vida del negocio | Transcripción por módulos |
| 5. Brechas | Toda decisión abierta → CLAR-xx con opciones, impacto y pregunta de seguimiento | Catálogo de brechas |

Productos finales: transcripción curada, minuta ejecutiva, matriz de requerimientos y catálogo de brechas. El ejemplo que usa es de **otro sistema** (evaluación de pensamiento computacional, ITESZ), no del nuestro.

### 3.2 Prompt para curar (`04-Prompt para curar requerimientos.docx`)

Es el procedimiento anterior convertido en prompt, con un formato de salida fijo (secciones 0 a 6) y una **autoverificación** al final. Sirve para el entregable 2 como evidencia de **cómo** se usó la IA.

### 3.3 Lo que ya generamos (`depuracion_Requerimientos_chatgpt/`)

Ya aplicamos el procedimiento sobre `01_analisis_inicial.md` y `03_flujos_reglas.md`. Conteo de lo que hay:

| Artefacto | Archivo | Cifras |
|-----------|---------|--------|
| Minuta ejecutiva | `04_minuta_ejecutiva.md` | 7 objetivos, 7 roles |
| Matriz de requerimientos | `05_matriz_requerimientos.md` | **24 RU · 71 RS-RF · 13 RS-RNF = 108** |
| Catálogo de brechas | `06_catalogo_brechas.md` | **42 CLAR** |
| Backlog para Azure Boards | `07_backlog_azure_boards.csv` (generado por `07_generar_backlog_azure.js`) | **8 épicas · 35 features · 150 historias · 520 tareas** |

Esto ya cubre buena parte de los entregables 3, 4 y 5, y nos da las cifras para el “dashboard”.

### 3.4 Documentos de SDD (`SDD/`)

Dos documentos largos: una guía de *Spec-Driven Development* y una propuesta de “metodología híbrida Req2Spec-AI”. Explican el **porqué** de toda la cadena (evitar el *vibe coding* y la deriva de especificación). Sirven como marco, pero hay que leerlos con cuidado:

- **Parecen generados con IA y no son fuente confiable.** Traen cifras difíciles de verificar (“reducción de costos de personal > 85 %”, “90 % de aceptación al primer intento”), herramientas y autores que no podemos confirmar, y errores de redacción (“lenguajes DSL declamativos”). No conviene citar esas cifras en la presentación.
- **El caso de la óptica que usan es un ejemplo de clase**, salido de una entrevista simulada con ChatGPT (7 sucursales, rol “vendedor”, arquitectura offline-first). No es nuestro proyecto: optibyte tiene una óptica piloto con una sucursal, roles Dueño / Optometrista / Recepción y es un SaaS en línea (React + Supabase). Sirve para ver la forma de cada artefacto, no su contenido.
- La Actividad 7 **no pide SDD**. Basta con una diapositiva que ubique nuestra cadena dentro de esa idea, si acaso.

---

## 4. Cruce: entregables contra lo que tenemos

| # | Entregable | Lo que ya tenemos | Lo que falta o hay que decidir |
|---|------------|-------------------|--------------------------------|
| 1 | Entrevista | No tenemos transcripción. Sí tenemos lo que salió de las entrevistas: `01_analisis_inicial.md` y `03_flujos_reglas.md` | **El hueco principal** (ver 5.1) |
| 2 | Proceso de transformación | Procedimiento de 5 fases, el prompt y los productos generados | Explicarlo con un ejemplo concreto de **un** requerimiento recorriendo toda la cadena |
| 3 | Requerimientos RU / RS-RF / RS-RNF | Matriz con 108 requerimientos y 42 brechas | Elegir 2 o 3 ejemplos por tipo para mostrar; el resto, en cifras |
| 4 | Creación del tablero | Script JS → CSV → importación a Azure Boards (proceso Agile, jerarquía con `Title 1..4`) | Capturas del proceso de importación |
| 5 | Demo del tablero | El tablero ya importado (según el commit “creacion de requerimientos e importación a azure devops”) | Confirmar que está accesible y preparar el recorrido de la demo |

---

## 5. Puntos delicados

### 5.1 No hay transcripción de la entrevista

> **Actualización:** aparecieron las notas de la sesión 1 (`Requerimientos.docx`, 04/09/2026) y la guía de la sesión 3 (`Guia_de_entrevista_Optica_piloto.md`, 08/10/2026). Con ellas se reconstruyó la entrevista en `01_entrevista_reconstruida.md`, con 40 turnos y la fuente de cada uno. Lo que sigue queda como antecedente.

El procedimiento supone una transcripción con turnos (T01, T02…), y la matriz debería rastrear cada requerimiento a un turno. Nuestra matriz rastrea a **secciones de documentos** (`A §4.1`, `F §5`), porque la minuta registra participantes, fecha y duración como “No indicado”.

Lo honesto es **presentarlo tal cual**: “las entrevistas se documentaron como análisis y reglas de negocio; ésa es nuestra fuente y la trazabilidad apunta a sus secciones”. **No conviene fabricar una transcripción** a partir de los documentos: sería justo lo que el procedimiento prohíbe (inventar), y el profesor lo puede notar.

Lo que sí se puede hacer sin inventar:

- Reconstruir el **guion de preguntas** que se usó (o que se usaría) por módulo.
- Mostrar un fragmento de los documentos fuente como “la voz del cliente” y cómo se convirtió en RU → RS-RF → historia → tareas.

### 5.2 Falta la validación del cliente

El último punto de la lista de verificación del procedimiento es que “el interesado revisó la transcripción curada”. Las 42 brechas CLAR son precisamente las preguntas pendientes para el optometrista. En la presentación esto se puede mostrar como **siguiente paso**, no como algo resuelto.

### 5.3 La escala

108 requerimientos y 713 elementos en el backlog no caben en 12 minutos. Por eso el formato “dashboard primero”: las cifras resumen todo y el detalle se muestra con **un solo hilo de ejemplo** de punta a punta.

---

## 6. Propuesta de estructura para la presentación (≈ 11 min)

| Bloque | Tiempo | Contenido |
|--------|--------|-----------|
| Dashboard | 1 min | Cifras: 108 requerimientos (24 / 71 / 13), 42 brechas, 8 épicas, 35 features, 150 historias, 520 tareas. Cadena Entrevista → … → Backlog |
| 1. Entrevista | 1 min | Contexto de la óptica, problemas detectados (Excel + WhatsApp: seguridad, disponibilidad, integridad), fuentes documentales y la limitación de no tener transcripción |
| 2. Transformación | 2 min | Las 5 fases de la curación y el prompt con sus reglas; un fragmento antes / después |
| 3. Requerimientos | 2.5 min | Matriz bidimensional (usuario vs. sistema, funcional vs. no funcional), ejemplos en EARS, brechas CLAR con un ejemplo |
| 4. Creación del tablero | 1.5 min | Jerarquía Epic → Feature → Story → Task, el script y el CSV, la importación |
| 5. Demo | 3 min | Recorrer un hilo: épica → feature → historia (con criterios Dado/Cuando/Entonces) → tareas; filtros por etiqueta RU/CLAR |

**Hilo de ejemplo sugerido** (ya está en el CSV): *EP01 Atención clínica → FT01.1 Agenda de citas → RU-01 → historia “Agendar cita” → tareas de BD, API y UI*.

---

## 7. Decisiones pendientes antes de construir

1. **Formato de la presentación:** ¿Canva (como insinúa el curso), PowerPoint o una presentación generada aquí?
2. **Entrevista:** ¿presentamos las fuentes documentales con su limitación, o agregamos un guion de preguntas reconstruido (marcado como tal)?
3. **Demo:** ¿el tablero de Azure sigue accesible y con los 713 elementos importados?
4. **SDD:** ¿una diapositiva de contexto o lo dejamos fuera?
5. **¿Es individual o en equipo?** Afecta quién presenta cada bloque.

---

## 8. El proyecto real: optibyte

Ruta: `C:\Users\BEETHO\Documents\DEVS\React\Vite\optibyte`

### 8.1 Estado actual (al 29 nov 2026)

| Capa | Qué hay |
|------|---------|
| Documentación | `01_analisis_inicial` (361 líneas), `02_alcance_mvp` (79), `03_flujos_reglas` (542), `04_modelo_datos` (571), diagrama ER, diccionario de datos, prototipo del flujo central (HTML/PDF), resumen de avance para el cliente |
| Base de datos | 45 migraciones de Supabase: tablas, RLS, funciones y endurecimiento por módulo |
| Pruebas | 12 archivos de pruebas SQL (~190 aserciones): flujo central, seguridad, auditoría, receta, venta, pedidos, agenda, catálogo, inventario |
| Frontend | ~14 000 líneas de React + Mantine: agenda, pacientes, consulta, receta, venta, caja, pedidos, recepción, catálogo |
| Historia | 69 commits del 27 sep al 29 nov; los primeros cuatro días sólo documentación |
| `refactor/` | Un intento previo de reinicio que se quedó en la introducción |

Los `01` y `03` de la Actividad 7 son **idénticos** a los del repo: la matriz de 108 requerimientos y las 42 brechas ya salieron del proyecto real.

### 8.2 El proceso que ya se siguió, comparado con el del curso

```
Lo que se hizo:  Entrevista → 01 análisis → 02 alcance → 03 flujos y reglas → 04 modelo de datos → prototipo → BD + pruebas → UI
Lo del curso:    Entrevista → curación → RU / RS-RF / RS-RNF (EARS) → brechas CLAR → backlog → UML → código y pruebas
```

No van en sentido contrario. Lo que falta en lo que se hizo es **la capa formal de requerimientos** y **la trazabilidad explícita**:

- Las reglas están en el `03`, pero en prosa y no como enunciados con ID verificables.
- Las brechas existen (`03` §19, `01` §16), pero no tienen formato CLAR con opciones e impacto.
- Las pruebas SQL no dicen qué requerimiento verifican.
- No hay backlog, así que no hay forma de decir “qué porcentaje de la v1 está hecho”.

### 8.3 Qué significa “rehacerlo”

Hay dos lecturas, con costos muy distintos:

| Opción | Qué implica | Opinión |
|--------|-------------|---------|
| **A. Rehacer los requerimientos y anclar el código existente** | Curar de nuevo cada requerimiento con cuidado, módulo por módulo; después, cruzar la matriz con el código y las pruebas: qué está implementado, qué no y qué decidió el código sin que lo dijera la especificación | **Recomendada.** Es exactamente el nivel *spec-anchored* sobre un proyecto existente (*brownfield*) que describen los documentos de SDD |
| **B. Rehacer el proyecto desde cero** siguiendo el patrón | Tirar o archivar ~14 000 líneas de UI, 45 migraciones y 190 aserciones para regenerarlas desde la nueva especificación | Riesgoso: la BD y las pruebas son lo más sólido del proyecto. Ya hubo un intento (`refactor/`) que no avanzó |

Con la opción A, la presentación tiene un dato muy fuerte: *“de 108 requerimientos, N están implementados y verificados por pruebas”*.

### 8.4 Cómo generar bien cada requerimiento

La matriz actual se generó de golpe, con IA, sobre todos los módulos. Para hacerlo “lo mejor posible”:

1. **Un módulo a la vez**, empezando por el flujo central (cita → consulta → receta → venta → pedido → entrega → liquidación).
2. **Criterios de calidad por requerimiento** (ISO/IEC/IEEE 29148): necesario, singular (una sola cosa), sin ambigüedad, verificable, factible y trazable. Si uno falla, se reescribe o se vuelve brecha.
3. **Cada RS-RF con su criterio de aceptación** (Dado / Cuando / Entonces), que después se convierte en prueba SQL o de UI.
4. **Revisión humana antes de seguir**: tú validas el módulo antes de pasar al siguiente. La IA redacta; tú decides.
5. **Cruce con el código**: marcar cada requerimiento como implementado / parcial / pendiente y enlazarlo a la migración, la pantalla y la prueba que lo cubre.

### 8.5 Sobre la entrevista (entregable 1)

Con un proyecto real, la mejor salida no es simular nada: es hacer **una entrevista de validación con la óptica piloto**, grabada y transcrita, usando como guion las brechas CLAR pendientes (graduación por uso, precio de la mica, IVA, armazón del paciente, notas de crédito, presupuesto firmado, cédula profesional…). Así:

- El entregable 1 tiene una transcripción real con turnos (T01, T02…).
- Se puede aplicar el procedimiento de curación completo sobre ella.
- Se cierran brechas reales del proyecto, no sólo de la tarea.

# Análisis de las dos reconciliaciones (versión C)

**Fecha:** 02/12/2026 · **Analista:** Alberto

Se compararon dos archivos que se presentaban como "versión C":

- **R** = `reconciliacion - curado de entrevista.md`: reconciliación de A (Claude) y B (ChatGPT) con base en A.
- **O** = `Optibyte - reconciliacion curado version C.md`: segunda pasada sobre la misma reconciliación ("Borrador C v0.1").

**Resultado:** se toma R como base y se le incorpora lo útil de O. La versión definitiva es [02_curado_de_entrevista.md](../02_curado_de_entrevista.md); su sección 0.4 registra cada cambio.

## 1. Cifras

| Indicador | R | O |
|---|---:|---:|
| Requerimientos de usuario | 19 | 21 |
| Requerimientos funcionales de sistema | 68 (64 + 11a–e) | 74 |
| Requerimientos no funcionales | 8 | 11 |
| Brechas (CLAR) | 49 | 62 |
| Decisiones del analista | 16, con tabla | 15 citadas, tabla vacía |
| Backlog con criterios de aceptación | EP01–EP09, US-01–US-34 | No tiene |
| Turnos T01–T68 | 68/68 | 68/68 |

## 2. Lo que O hace mejor

1. **Separa lo que dijo la óptica de lo que propone el analista.** Cada requerimiento lleva un estado: "Derivado" o "Propuesto". En R esa diferencia sólo se veía si se leía la columna de origen.
2. **No convierte referencias normativas en obligaciones.** En R, RS-RNF-01 y 02 decían "debe cumplir con la NOM-004 / LFPDPPP" aunque DA-16 reconocía que falta verificarlas. O las deja como candidatos.
3. **Agrega no funcionales derivados de T01:** seguridad, integridad y compatibilidad.
4. **Detecta brechas reales que R no tenía:** confirmación de envío por WhatsApp, datos definitivos de la receta y la cédula, disponibilidad y recuperación, canales y textos de avisos, e identificación física de armazones.
5. **Corrige mezclas de R:**
   - RS-RNF-06 juntaba disponibilidad con dispositivos.
   - RS-RF-20 juntaba lo que distingue un armazón (T63: modelo, color, material) con lo que cambia su costo (T15: marca, bisagra).
   - RS-RF-52 daba un aviso por enviado sólo por abrir WhatsApp.
6. **Señala un error de R en la historia US-01.** El criterio de aceptación fijaba nombre y teléfono como obligatorios, pero la óptica no lo dijo; la brecha CLAR-49 lo deja abierto.

## 3. Problemas de O

1. **No tiene backlog.** Dice "No se modifica el backlog", pero el backlog no está en el archivo. Sin él no se pueden cubrir los entregables 4 y 5 de la actividad (tablero de Azure Boards y demo).
2. **La tabla de decisiones del analista está vacía.** Cita DA-01 a DA-15 en toda la matriz sin definirlas, así que la trazabilidad se rompe.
3. **Mezcla el insumo con el producto.** Copia del archivo de la entrevista las preguntas pendientes, las preguntas para el contador, las contradicciones y "Lo que no es entrevista". Además dejó un encabezado vacío.
4. **Menciona tecnologías concretas** (React, Vite, Supabase, Stripe, RLS). Eso va contra la regla de que la especificación describe un sistema por construir.
5. **Usa una brecha comodín.** CLAR-60 ("validar las propuestas") aparece 54 veces: en casi todos los requerimientos deja de decir algo concreto. La validación general ya está cubierta por CLAR-46 en R.
6. **Repite requerimientos:**
   - RS-RF-73 repite el corte diario de RS-RF-36.
   - RS-RF-74 repite la dirección opcional de RS-RF-01.
   - RS-RF-70 se cruza con RS-RF-26.
   - RS-RF-11 y RS-RF-65 a 69 repiten la misma lista de campos.
7. **Su numeración de brechas choca con la de R.** CLAR-43 a 49 existen en ambas versiones, pero varias significan otra cosa; por ejemplo, CLAR-48 son formatos clínicos en O y reportes del dueño en R.
8. **Quita partes que sirven para la presentación:** la tabla de convenciones, el alcance de la versión 1, los datos del levantamiento y la lista de verificación del procedimiento.

## 4. Decisión

| Se incorpora de O | Cómo queda en la versión definitiva |
|---|---|
| Estado Derivado / Propuesto | Nueva columna en las tablas de RU, RS-RF y RS-RNF (64 derivados, 34 propuestos). |
| Normas como candidatos | RS-RNF-01 y RS-RNF-02 reescritos. |
| No funcionales nuevos | RS-RNF-06 sólo disponibilidad; nuevos RS-RNF-09 (compatibilidad), 10 (seguridad) y 11 (integridad). |
| Brechas nuevas | CLAR-50 a CLAR-56, con numeración continua a la de R. |
| Correcciones puntuales | RS-RF-18, RS-RF-20, RS-RF-52; historias US-01, US-09 y US-26. |

| No se incorpora de O | Motivo |
|---|---|
| CLAR-60 comodín | La validación general ya es CLAR-46. |
| RS-RF-70, 73 y 74 | Duplicados. |
| Material copiado de la entrevista | Pertenece al insumo (`01_entrevista_reconstruida.md`). |
| Mención de tecnologías | La especificación no presupone implementación. |
| Su numeración de brechas 43–62 | Chocaría con las referencias de R y del backlog. |

**Cifras finales:** 19 RU, 68 RS-RF, 11 RS-RNF, 56 brechas, 16 decisiones del analista, 9 épicas y 37 historias (US-35 a US-37 se agregaron después, al generar el CSV, para cubrir RS-RF-04, 28 y 63).

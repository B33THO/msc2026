# Análisis inicial — Sistema de gestión para ópticas

> **Propósito de este documento:** es una guía inicial y general para tener una visión a grandes rasgos del proyecto. Cada sección se desarrollará más adelante en su propio documento de detalle.

---

## 1. Introducción

La necesidad de administrar las tareas y procesos que se requieren para la correcta operación de una óptica es lo que da origen a este proyecto. Actualmente todo el proceso se realiza mediante hojas de cálculo y WhatsApp. En la primera entrevista se detectaron problemas de **seguridad**, **disponibilidad** e **integridad** de los datos.

También se identificaron procesos manuales que se pueden optimizar.

## 2. Descripción general del negocio

La óptica da servicio a pacientes, que hoy se registran en Excel junto con sus diagnósticos, lentes y accesorios. Tiene un sistema de venta y recibe pagos parciales por medio de notas y recibos de dinero foliados.

Cuando se hace una medición se genera una receta, que se envía a un laboratorio que fabrica los lentes. El laboratorio también es el proveedor de armazones y accesorios.

El negocio emite facturas de sus ventas pasando la nota de venta al contador, que es quien se encarga de emitir la factura. Además, tiene sucursales y empleados que actualmente tienen acceso a toda la información del archivo de Excel de la optica en la que trabajan.

## 3. Óptica

La óptica piloto tiene una sucursal; a la principal le llaman **óptica matriz**. Se distingue entre la óptica como empresa y los lugares físicos como sucursales con nombre. Cada sucursal tiene sus propios expedientes y empleados, que hoy no se mezclan, salvo en un Excel que concentra los archivos de cada sucursal. Se pretende tener disponibles los datos globales necesarios y filtrar otros según la sucursal.

### 3.1 Roles

Se crearán roles y permisos para dar acceso controlado a los datos según las necesidades de cada rol.

- **Administrador del sistema:** administra la plataforma (usuarios, cobros, etc.), así como el mantenimiento y las mejoras del software.
- **Dueño de la empresa:** persona fundadora y dueña de la o las ópticas.
- **Optometrista:** profesional encargado de la revisión, el diagnóstico y las recetas de los pacientes.
- **Recepción:** personal encargado de recibir al paciente, recibir pagos y entregar productos.

Las funciones del personal varían entre ópticas, por lo que la asignación de permisos debe ser configurable. Una persona puede tener uno o más roles, por ejemplo, el dueño puede ser optometrista.

### 3.2 Datos entre sucursales

El manejo de datos entre sucursales depende de cómo cada óptica opera su negocio. Por ejemplo, la óptica piloto mantiene por separado los pacientes y las finanzas de cada sucursal, con un solo archivo general; pero otras ópticas podrían atender a sus pacientes en cualquiera de sus sucursales y necesitar una vista global de sus datos. Por lo tanto, esto debe ser configurable.

### 3.3 Servicios

Una óptica atiende pacientes a los que se les ofrecen los siguientes servicios:

- Examen de refracción
- Diagnóstico
- Venta de lentes
- Venta de micas
- Venta de accesorios

## 4. Expediente clínico

Es el registro histórico de cada paciente: cada visita genera una serie de datos que se almacenan y van formando ese historial.

Con base en el ejemplo de historia clínica que se obtuvo (ver `Historia_Clinica_ejemplo.docx`), se observa que en un mismo documento conviven los datos personales del paciente, los datos financieros de la venta y los datos clínicos. En el sistema se separarán en esas tres áreas; los datos financieros se trabajarán aparte, en el módulo de Venta.

### 4.1 Información personal

**Información general**

- Nombre del paciente
- Número telefónico
- Edad
- Fecha de nacimiento
- Estado civil
- Email
- Ocupación
- Folio
- Fecha de la consulta

**Información complementaria**

- Mascotas y si duermen con el paciente
- Deporte y frecuencia
- Actividades principales
- Pasatiempo
- Horas de uso de dispositivos electrónicos
- Hábito de lectura (frecuencia y distancia)

### 4.2 Datos financieros (se manejan en Venta)

- Marca, modelo, color y material del armazón elegido (para determinar el costo)
- Presupuesto (total, anticipo, saldo)
- Fecha de entrega
- Firma de aceptación del paciente

### 4.3 Datos clínicos

**Información visual**

- Uso de lentes, edad de primera adaptación y última evaluación
- Uso de lentes de contacto (desde cuándo, última adaptación, tipo y marca)
- Autopercepción de la visión lejana y cercana
- Necesidad visual particular
- Visita previa al oftalmólogo, diagnóstico y tratamiento

**Síntomas**

- Motivo de la visita
- Ojo rojo, ojo seco, lagaña, pérdida de visión, visión borrosa lejana/cercana
- Diplopía, cefalea, escozor, lagrimeo, dolor ocular, fatiga ocular
- Moscas flotantes, puntos negros fijos, molestias con luz solar/artificial
- Otros síntomas

**Diagnóstico de salud**

- Migraña, alergias, tiroides, diabetes, hipertensión, embarazo-lactancia
- Conjuntivitis, estrabismo, cirugía ocular, catarata, glaucoma, leucoma
- Queratocono, lente intraocular, retinopatía, traumatismo ocular
- Medicamentos actuales

**Herencia familiar**

- Migraña, alergias, tiroides, diabetes, hipertensión (y parentesco)
- Queratocono, glaucoma, leucoma, catarata, retinopatía, cirugía ocular (y parentesco)

**Anexos oculares / Oftalmoscopia de medios refringentes**

- Estado de la conjuntiva
- Córnea, humor acuoso, cristalino, humor vítreo, retina

**Pruebas preliminares**

- Reflejos pupilares (RP)
- Motilidad extraocular (MEO)
- Punto próximo de convergencia (PPC)
- Confrontación de campos (CC)
- DIP

**Graduación anterior / Queratometría**

- Esfera, cilindro, eje, ADD (graduación anterior)
- Queratometría horizontal, vertical, eje

**Retinoscopia**

- Esfera/cilindro, eje horizontal y vertical

**Agudeza visual**

- Con corrección, sin corrección, estenopeico, final (O.D, O.I, A.O)

**Graduación final**

- Esfera, cilindro, eje, ADD, altura, DIP final

**Prescripción del lente (clínico-técnico)**

- Material del lente, tratamiento, tipo de visión (sencilla, bifocal, progresivo, etc.)

> **Nota:** la información del expediente clínico **nunca se borra**. Las correcciones se registran en una bitácora (quién, cuándo y qué cambió), y una consulta capturada por error se anula en lugar de eliminarse.

## 5. Laboratorio

El laboratorio funge como proveedor de accesorios y fabricante de lentes. No tiene un catálogo y, si se requiere, puede emitir facturas a la óptica.

- Se puede comprar a crédito, por lo que se requiere un módulo de cuentas por pagar.
- Si un producto presenta alguna anomalía, se puede devolver al proveedor.
- Cuando el proveedor entrega un pedido, se cuenta el producto contra el ticket o la factura que entrega el laboratorio.
- Los costos de los productos del laboratorio suelen variar cada 6 a 8 meses, con variaciones muy pequeñas.
- Del laboratorio se puede almacenar nombre y dirección.

### 5.1 Cuentas por pagar

Se pretende implementar un control de la deuda con el laboratorio, que debe poder aplicarse si se trabaja con más de un laboratorio.

Tareas a modelar:

- Registrar compra
- Cancelar compra (con motivo; nunca se elimina)
- Registrar pago
- Cancelar pago (con motivo; nunca se elimina)
- Registrar devoluciones al laboratorio y calcular cómo afectan al saldo
- Cancelar devoluciones (con motivo; nunca se eliminan)
- Dar seguimiento a las devoluciones

*Detalle en `03_flujos_reglas.md`, sección 14.*

### 5.2 Pedidos

Al generar una receta que involucre un pedido al laboratorio, se crea un registro de pedido. Este registro debe contar con trazabilidad: cambios de estado, cancelaciones, devoluciones y, en general, todo lo que ocurre con el pedido.

## 6. Receta

La receta se elabora como resultado de la consulta y se envía impresa al laboratorio para indicar los parámetros que deben tener los lentes.

En una receta se captura:

- Nombre del paciente
- Fecha
- DIP
- Altura

Después sigue una tabla con las graduaciones de refracción para el ojo derecho y el ojo izquierdo. La receta en papel incluye además un dato "Rx-Paciente", donde se anota el nombre del paciente; como repite el nombre del encabezado, se omite por ahora.

- Esfera
- Cilindro (independiente de la esfera; puede capturarse uno, otro o ambos)
- Eje: obligatorio sólo si hay cilindro
- Adición

## 7. Venta

Para el cálculo de una venta se considera:

- **Armazón**
- **Tipo de lente:** la marca, el material, la bisagra y a veces el color son los factores que más influyen en la variación del precio.
- **Mica:** material, tipo y tratamiento.
- **Consulta:** en la óptica piloto no se cobra si se compra el lente, pero debe quedar la opción de cobrarla.

### 7.1 Cuentas por cobrar

Es el total de la venta menos los abonos. Hoy se controla mediante el presupuesto en la historia clínica y con notas y recibos impresos. Se pretende manejarlo en el software como un estado de cuenta por cliente, que contiene:

- Total global: suma de todas las ventas activas
- Total por venta
- Pagos
- Aplicaciones

Funciones a modelar:

- Creación de venta
- Cancelación de venta (con motivo; nunca se elimina)
- Creación de pago
- Cancelación de pago (con motivo, antes del corte de caja; nunca se elimina)

*Detalle en `03_flujos_reglas.md`, secciones 12 y 13.*

### 7.2 Facturación

Cuando un cliente requiere factura, se envía el ticket al contador y él se encarga. Por ello, el módulo de facturación se puede implementar en una actualización posterior.

## 8. Inventario

Actualmente no hay ningún control de inventario: cuando se observa un espacio vacío en el anaquel, se resurte.

Se pretende tener un mayor control del inventario:

- **Entradas:** a partir de las entregas del laboratorio a la óptica.
- **Salidas:** reflejadas por las ventas.
- **Traspasos** entre sucursales.
- **Ajustes manuales** de entrada y salida, con sus respectivas reglas (producto perdido, roto o robado, o producto existente que no se registró antes de implementar el software).
- **Historial de movimientos.**

## 9. Software

### 9.1 Arquitectura

Será un software como servicio (SaaS) con el siguiente stack:

- **Frontend:** React (con Vite), como aplicación de una sola página (SPA).
- **Hosting, DNS y seguridad perimetral:** Cloudflare.
- **Backend:** Supabase (base de datos PostgreSQL, autenticación, almacenamiento de archivos y funciones).
- **Cobro de suscripciones:** Stripe.

El detalle de cada tecnología y cómo se integran se desarrollará en el documento de arquitectura.

La aplicación es web, pero responsiva para poder usarse en celular o tablet. Como puede usarse desde cualquier red, el acceso se protegerá con **autenticación de dos factores (2FA) obligatoria** para todos los usuarios, en lugar de restringirlo por IP.

El registro de usuarios no estará expuesto: el administrador da de alta la óptica en persona, como parte de la venta, y cada usuario activa su cuenta con un enlace enviado a su correo, donde define su contraseña y configura el 2FA. El administrador nunca conoce la contraseña de los usuarios.

Una vez definido el alcance del software, se pasará a la extracción de entidades y al modelado de la base de datos.

### 9.2 Multiempresa

Todas las ópticas compartirán una sola base de datos. Cada tabla llevará un identificador de la óptica, y el aislamiento se hará con **Row Level Security (RLS)** de PostgreSQL: cada usuario sólo puede ver y modificar los datos de su óptica. Cada cliente tiene sus propios datos y éstos no se comparten.

El mismo mecanismo servirá para aplicar los permisos por rol (3.1) y la visibilidad configurable entre sucursales (3.2).

### 9.3 Monetización

Por ahora sólo existe la idea; falta el plan. Se pretende cobrar por nivel de acceso a las herramientas, como otras plataformas: distintos planes con distintos precios. Para definir qué áreas entran en cada plan, primero hay que terminar de diseñar las entidades.

### 9.4 Reportes

El sistema entregará reportes. Aún no están definidos, pero se contemplan reportes de compras, gastos y ventas.

### 9.5 Aspectos visuales

Cada óptica tiene su logo y sus colores representativos, por lo que se debe integrar un apartado de configuración para asignar estos valores. Además, la interfaz debe verse bien en modo claro y oscuro.

### 9.6 Migración de datos

Se construirá un módulo para importar datos desde archivos de Excel. La herramienta ayudará al usuario a relacionar las columnas del archivo con los campos que requiere el software.

## 10. Caja, gastos y catálogo

### 10.1 Caja

- Registro de las formas de pago (por ejemplo: efectivo, tarjeta, transferencia).
- Corte de caja por sucursal.
- Folios de recibos generados por el sistema: consecutivos, no editables y con registro de quién los emitió. Sustituyen a las notas y recibos impresos, aunque no tienen validez fiscal (la factura sigue siendo el CFDI que emite el contador).

### 10.2 Gastos

Registro de los gastos operativos de cada sucursal. Alimentan el reporte de gastos (9.4).

### 10.3 Catálogo y precios

- Productos: armazones, accesorios, micas y tratamientos.
- Precios de venta.
- Historial de costos del laboratorio, ya que cambian cada 6 a 8 meses.

## 11. Seguridad y privacidad

- **Datos personales sensibles:** los datos de salud requieren aviso de privacidad y consentimiento del paciente, conforme a la ley de protección de datos personales.
- **Bitácora de auditoría:** registro de quién crea, modifica, anula o elimina información, en todos los módulos.
- **Respaldos:** copias de seguridad periódicas de la base de datos.
- **Conservación del expediente:** tiempo de resguardo por definir, tomando como referencia la NOM-004-SSA3-2012.
- **Acceso:** 2FA obligatorio (9.1) y permisos por rol (3.1).

## 12. Otros módulos

- **Agenda y citas:** programar citas por optometrista y sucursal.
- **Notificaciones al paciente:** lentes listos, recordatorio de revisión, saldo pendiente.
- **Ciclo de vida del cliente SaaS:** alta, suspensión por falta de pago, baja y exportación de datos cuando una óptica deja el servicio. En la v1 se cubre con un panel mínimo de administración de la plataforma (ver `03_flujos_reglas.md`, sección 18).

## 13. Alcance y fases

El alcance de la primera versión está definido en `02_alcance_mvp.md`. La facturación queda para una actualización posterior (7.2).

## 14. Glosario

| Término | Significado |
|---------|-------------|
| O.D / O.I / A.O | Ojo derecho / Ojo izquierdo / Ambos ojos |
| DIP | Distancia interpupilar |
| Esfera | Potencia que corrige miopía (−) o hipermetropía (+), en dioptrías |
| Cilindro | Potencia que corrige el astigmatismo |
| Eje | Orientación del cilindro, de 0° a 180° |
| ADD (adición) | Potencia adicional para visión cercana |
| Altura | Posición de la pupila respecto al armazón; se usa en bifocales y progresivos |
| Rx | Abreviatura de receta o prescripción |
| Queratometría | Medición de la curvatura de la córnea |
| Retinoscopia | Método objetivo para estimar la graduación |
| Estenopeico (P.H.) | Prueba con un orificio pequeño para saber si la visión mejora con corrección |
| Lentes | Anteojos completos (armazón con micas) |
| Mica | Pieza óptica graduada que se monta en el armazón |
| SaaS | Software como servicio: se usa por internet mediante una suscripción |
| RLS | Row Level Security: seguridad por fila de PostgreSQL |
| 2FA | Autenticación de dos factores |

## 15. Siguientes pasos

1. Confirmar con el optometrista los pendientes abiertos.
2. Desarrollar cada sección en su propio documento de detalle.
3. Extraer entidades y modelar la base de datos.

## 16. Pendientes de decisión

| # | Tema | Sección |
|---|------|---------|
| 1 | ~~Stack tecnológico definitivo~~ — **Resuelto:** React (Vite) + Cloudflare + Supabase + Stripe | 9.1 |
| 2 | ~~Estrategia de multiempresa~~ — **Resuelto:** base compartida con RLS | 9.2 |
| 3 | ~~Protección de acceso~~ — **Resuelto:** 2FA obligatorio para todos | 9.1 |
| 4 | ~~Política de borrado del expediente clínico~~ — **Resuelto:** nunca se borra; correcciones con bitácora y anulación | 4.3 |
| 5 | ~~Regla del cilindro~~ — **Resuelto:** esfera y cilindro independientes; eje sólo con cilindro | 6 |
| 6 | ~~Necesidad y significado del dato Rx-Paciente~~ — **Resuelto:** es el nombre del paciente, que ya está en el encabezado; se omite por ahora | 6 |
| 7 | ~~Secciones generales que faltan~~ — **Resuelto:** se agregaron las secciones 10 a 14 | 10–14 |
| 8 | ~~Módulos de la primera versión~~ — **Resuelto:** ver `02_alcance_mvp.md` | 13 |
| 9 | Tiempo de conservación del expediente | 11 |
| 10 | ~~¿La óptica necesita agenda y citas?~~ — **Resuelto:** entra en la v1 | 12 |
| 11 | ~~Alta de usuarios y administración de ópticas~~ — **Resuelto:** alta de la óptica en persona, activación de cuenta por correo y panel mínimo de administración en la v1 | 9.1, 12 |

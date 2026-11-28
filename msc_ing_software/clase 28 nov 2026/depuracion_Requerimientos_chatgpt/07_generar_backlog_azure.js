// Genera 07_backlog_azure_boards.csv para importar en Azure Boards (proceso Agile).
// Jerarquía: Epic > Feature > User Story > Task, usando las columnas Title 1..4.
// Uso: node 07_generar_backlog_azure.js
const fs = require('fs');
const path = require('path');

const REC = 'recepcionista', OPT = 'optometrista', DUE = 'dueño de la óptica', ADM = 'administrador del sistema', USR = 'usuario autorizado de la óptica', DEV = 'equipo de desarrollo';

// Títulos del catálogo de brechas (06_catalogo_brechas.md)
const CLAR = {
  '01': 'Graduación final por uso de lente pendiente de validar',
  '02': 'Fórmula del precio de la mica pendiente de validar',
  '03': 'Tasa de IVA aplicable a cada producto o servicio',
  '04': 'Regla de asignación del precio del armazón',
  '05': 'Uso de un armazón aportado por el paciente',
  '06': 'Emisión, aplicación y cobertura de notas de crédito del laboratorio',
  '07': 'Firma del presupuesto antes de la venta',
  '08': 'Inclusión de la cédula profesional en la receta',
  '09': 'Continuidad de folios de expedientes existentes',
  '10': 'Destino de la recomendación del lente',
  '11': 'Texto del aviso de privacidad y forma de recabar consentimiento',
  '12': 'Efecto de la graduación en el precio de la mica',
  '13': 'Registro de quién vendió y comisiones',
  '14': 'Inclusión de lentes de contacto en el catálogo',
  '15': 'Política de garantía del paciente y del laboratorio',
  '16': 'Plazo de resguardo y tratamiento al vencer',
  '17': 'Significado del total global del estado de cuenta',
  '18': 'Momento de creación del pedido y caso de mica sin receta',
  '19': 'Venta nueva en la rehechura con diferencia de precio',
  '20': 'Cálculo del efectivo esperado ante depósitos',
  '21': 'Corrección de un cobro detectado después del corte',
  '22': 'Cancelación de pedido recibido que aún no se entrega',
  '23': 'Alcance de la bonificación de la consulta',
  '24': 'Frecuencia, vigencia y restauración de respaldos',
  '25': 'Contenido y alcance de reportes',
  '26': 'Alcance y reglas de importación de Excel',
  '27': 'Alcance de personalización y aceptación visual',
  '28': 'Exportación de datos cuando la óptica termina el servicio',
  '29': 'Integración de Stripe y límites de planes',
  '30': 'Disponibilidad de las referencias citadas por las fuentes',
  '31': 'Rol que autoriza entregas con saldo',
  '32': 'Umbrales de avisos financieros y vigencia del enlace de activación',
  '33': 'Responsable y momento de marcar una cita como no asistida',
  '34': 'Reversión de compra, pago o devolución al laboratorio cancelada por error',
  '35': 'Tratamiento del faltante de un traspaso recibido parcialmente',
  '36': 'Efecto operativo de la revocación del consentimiento',
  '37': 'Criterios medibles de aceptación de responsividad',
  '38': 'Alcance del registro de gastos y rol responsable',
  '39': 'Datos del paciente y de la consulta que deben ser obligatorios',
  '40': 'Alcance y responsable de los avisos de inventario y de vencimiento',
  '41': 'Actualización de recetas ligadas a pedidos enviados o entregados',
  '42': 'Criterio de similitud de nombres en altas de pacientes',
};

const KIND_TAG = { C: 'CRUD-Crear', R: 'CRUD-Consultar', U: 'CRUD-Actualizar', D: 'CRUD-Eliminar', P: 'Proceso', X: 'Técnica' };

// Tareas por tipo de historia: [prefijo, actividad, fracción del esfuerzo]
const TASKS = {
  C: [['BD: tabla, restricciones, folio y políticas RLS', 'Development', .25], ['Backend: función/RPC de alta con validaciones y bitácora', 'Development', .3], ['Frontend: formulario de alta en React', 'Development', .25], ['QA: pruebas de criterios de aceptación', 'Testing', .2]],
  R: [['Backend: vista/consulta con filtros, paginación y RLS', 'Development', .35], ['Frontend: listado, búsqueda y detalle en React', 'Development', .4], ['QA: pruebas de criterios de aceptación y permisos', 'Testing', .25]],
  U: [['Backend: actualización con validaciones de estado y bitácora', 'Development', .4], ['Frontend: pantalla de edición en React', 'Development', .35], ['QA: pruebas de criterios de aceptación', 'Testing', .25]],
  D: [['Backend: anulación lógica con motivo, usuario y bitácora', 'Development', .4], ['Frontend: acción de anulación con confirmación y motivo', 'Development', .3], ['QA: pruebas de criterios de aceptación y conservación del registro', 'Testing', .3]],
  P: [['Diseño: secuencia del proceso y transiciones de estado', 'Design', .15], ['BD/Backend: transacción del proceso con validaciones y bitácora', 'Development', .35], ['Frontend: pantalla del proceso en React', 'Development', .3], ['QA: pruebas de flujo principal y alternos', 'Testing', .2]],
  X: [['Diseño técnico de la solución', 'Design', .25], ['Implementación y configuración', 'Development', .45], ['Pruebas de verificación', 'Testing', .2], ['Documentación técnica', 'Documentation', .1]],
};

const RISK = { A: '1 - High', M: '2 - Medium', B: '3 - Low' };

const epics = [];
let E, F;
const epic = (t, d, ca, o = {}) => { E = { t, d, ca, o, features: [] }; epics.push(E); };
const feat = (t, d, ca, o = {}) => { F = { t, d, ca, o, stories: [] }; E.features.push(F); };
// s(kind, título, rol, quiero, para, {ru, rs, ca, fp, fa, rn, clar, p, sp, r, bv, dep, tags})
const s = (k, t, rol, quiero, para, o) => F.stories.push({ k, t, rol, quiero, para, ...o });

// ───────────────────────── ÉPICA 1 ─────────────────────────
epic('EP01 Atención clínica del paciente',
  'Gestionar la atención desde la cita, cuando corresponda, hasta la consulta, el expediente y la receta (objetivo 1 de la minuta). Incluye agenda, pacientes, consentimiento, consulta, archivos clínicos y recetas.',
  ['El flujo cita → consulta → receta funciona de extremo a extremo en una sucursal.', 'Los datos clínicos sólo son visibles para roles con acceso al expediente.', 'Ninguna consulta puede abrirse sin consentimiento registrado.'],
  { bv: 100, r: 'A' });

feat('FT01.1 Agenda de citas', 'Programar y gestionar citas por optometrista y sucursal según la política de citas de la óptica (RU-01).',
  ['Recepción agenda, reagenda y cancela citas.', 'Los estados de la cita siguen las transiciones de RS-RF-03.', 'Sólo aparecen optometristas con rol de atención en la sucursal.'], { ru: 'RU-01' });
s('C', 'Agendar cita', REC, 'agendar una cita indicando paciente, sucursal, optometrista, fecha y hora', 'organizar la atención de la sucursal', {
  ru: 'RU-01', rs: 'RS-RF-01, RS-RF-05',
  fp: ['Recepción abre la agenda de la sucursal y elige fecha y hora.', 'Busca al paciente; si no existe, lo crea como provisional con nombre y teléfono.', 'Elige un optometrista de la lista elegible.', 'Guarda; el sistema registra la cita como «Programada».'],
  fa: ['Paciente nuevo: se crea registro provisional sólo con nombre y teléfono (RS-RF-05).', 'Horario ocupado para ese optometrista: el sistema avisa y pide otro horario.', 'El dueño aparece en la lista sólo si también tiene rol de atención de consultas.'],
  ca: ['Dado un paciente y un horario libre, cuando recepción guarda la cita, entonces queda en estado «Programada» con paciente, sucursal, optometrista, fecha y hora.', 'Dado el selector de optometrista, cuando se despliega, entonces lista sólo a usuarios con rol que atiende consultas en esa sucursal.', 'Dado un paciente inexistente, cuando recepción captura nombre y teléfono, entonces se crea un paciente provisional ligado a la cita.', 'Dado un usuario sin permiso de gestionar agenda, cuando intenta agendar, entonces el sistema lo impide.'],
  p: 1, sp: 5, r: 'M', bv: 90,
});
s('R', 'Consultar agenda por sucursal y optometrista', USR, 'ver la agenda del día o la semana filtrada por sucursal, optometrista y estado', 'saber qué citas hay pendientes de atender', {
  ru: 'RU-01', rs: 'RS-RF-01, RS-RF-03',
  fp: ['El usuario abre la agenda.', 'Selecciona vista diaria o semanal y filtros.', 'El sistema muestra las citas con su estado y datos de contacto.'],
  fa: ['Optometrista: ve la agenda sin opciones de gestión (permiso «Ver»).', 'Usuario con varias sucursales: sólo ve las sucursales asignadas.'],
  ca: ['Dada una sucursal con citas, cuando se filtra por optometrista, entonces sólo se muestran sus citas.', 'Dado un optometrista, cuando abre la agenda, entonces puede verla pero no modificarla.', 'Dada una cita, cuando se muestra, entonces se ve su estado con color o etiqueta distinta.'],
  p: 2, sp: 3, r: 'B', bv: 60,
});
s('U', 'Reagendar cita', REC, 'cambiar fecha, hora u optometrista de una cita pendiente', 'adaptar la cita a la disponibilidad del paciente', {
  ru: 'RU-01', rs: 'RS-RF-04',
  fp: ['Recepción abre una cita programada o confirmada.', 'Cambia fecha, hora u optometrista.', 'Guarda; si estaba confirmada vuelve a «Programada».'],
  fa: ['Cita cancelada, atendida o no asistida: el sistema impide modificarla y ofrece agendar una nueva.'],
  rn: ['Se conservan paciente y sucursal; no pueden cambiarse al reagendar.'],
  ca: ['Dada una cita confirmada, cuando se reagenda, entonces cambia a «Programada» con los nuevos datos.', 'Dada una cita reagendada, entonces paciente y sucursal permanecen iguales.', 'Dada una cita cancelada, atendida o «No asistió», cuando se intenta reagendar, entonces el sistema lo impide y ofrece crear una nueva.'],
  p: 2, sp: 3, r: 'B', bv: 60,
});
s('D', 'Cancelar cita', REC, 'cancelar una cita antes de su fecha', 'liberar el horario del optometrista', {
  ru: 'RU-01', rs: 'RS-RF-03',
  fp: ['Recepción abre la cita pendiente.', 'Selecciona «Cancelar» y confirma.', 'El sistema la marca «Cancelada» y libera el horario.'],
  fa: ['La fecha de la cita ya pasó: no se permite cancelar; procede «No asistió».'],
  ca: ['Dada una cita programada o confirmada con fecha futura, cuando se cancela, entonces su estado es «Cancelada» y el registro se conserva.', 'Dada una cita cancelada, entonces su horario queda disponible para otra cita.', 'Dada una cita con fecha pasada, cuando se intenta cancelar, entonces el sistema lo impide.'],
  p: 2, sp: 2, r: 'B', bv: 50,
});
s('P', 'Confirmar cita y marcar no asistencia', REC, 'registrar la confirmación del paciente y marcar las citas no asistidas', 'mantener la agenda actualizada', {
  ru: 'RU-01', rs: 'RS-RF-03', clar: ['33'],
  fp: ['Recepción marca la cita como «Confirmada» cuando el paciente confirma.', 'Al registrarse la consulta ligada, la cita pasa a «Atendida» automáticamente.', 'Si pasa la fecha sin consulta, la cita se marca «No asistió».'],
  fa: ['Responsable y momento de marcar «No asistió» pendientes (CLAR-33): implementar marcado manual y dejar el automático parametrizable.'],
  ca: ['Dada una cita programada, cuando recepción la confirma, entonces su estado es «Confirmada».', 'Dada una cita, cuando se registra su consulta ligada, entonces pasa a «Atendida».', 'Dada una cita con fecha pasada sin consulta, cuando se marca no asistencia, entonces su estado es «No asistió» y no admite modificaciones.'],
  p: 2, sp: 3, r: 'M', bv: 55,
});
s('U', 'Configurar política de atención sin cita', DUE, 'indicar si la óptica permite atender pacientes sin cita', 'aplicar la política de atención de mi negocio', {
  ru: 'RU-01', rs: 'RS-RF-02',
  fp: ['El dueño abre la configuración de la óptica.', 'Activa o desactiva «Permitir atención sin cita».', 'Guarda; la regla aplica a todas las consultas nuevas.'],
  ca: ['Dada la política activa, cuando el optometrista registra una consulta, entonces puede hacerlo sin cita.', 'Dada la política inactiva, cuando se intenta registrar una consulta sin cita, entonces el sistema exige ligar una cita.', 'Dado un usuario sin permiso de configuración, entonces no puede cambiar la política.'],
  p: 2, sp: 2, r: 'B', bv: 40,
});

feat('FT01.2 Pacientes y expediente', 'Identificar, dar de alta, completar y unir pacientes para enlazar atención y cobros con un solo expediente (RU-02, RU-03).',
  ['El alta advierte posibles duplicados.', 'Cada expediente definitivo recibe folio serie E de la sucursal.', 'Los duplicados se unen sin perder información.'], { ru: 'RU-02, RU-03' });
s('C', 'Registrar paciente', REC, 'dar de alta un paciente con sus datos personales y hábitos', 'tener su expediente listo para la consulta', {
  ru: 'RU-02', rs: 'RS-RF-06, RS-RF-07, RS-RF-10', clar: ['39', '42', '09'],
  fp: ['Recepción captura nombre y teléfono.', 'El sistema muestra coincidencias por teléfono o nombre similar.', 'Recepción confirma que es un paciente nuevo y completa los datos personales y de hábitos.', 'Guarda; el sistema asigna folio serie E de la sucursal.'],
  fa: ['Coincidencia encontrada: recepción elige el paciente existente o continúa con el alta.', 'Paciente menor: se pide registrar un responsable (ver historia «Gestionar responsable del paciente»).'],
  rn: ['Campos: nombre, teléfono, edad, fecha de nacimiento, estado civil, email, ocupación, folio, fecha de consulta, mascotas, deporte y frecuencia, actividades, pasatiempo, horas de dispositivos y hábito de lectura.'],
  ca: ['Dado un teléfono ya registrado, cuando se captura en el alta, entonces el sistema muestra la coincidencia y permite continuar con el alta.', 'Dado un alta definitiva, cuando se guarda, entonces el expediente recibe el siguiente folio serie E de la sucursal, sin posibilidad de editarlo.', 'Dado el formulario, entonces incluye todos los campos de RS-RF-06.', 'Dado un email con formato inválido, cuando se guarda, entonces el sistema muestra el error.'],
  p: 1, sp: 5, r: 'M', bv: 90,
});
s('R', 'Buscar y consultar paciente', USR, 'buscar pacientes por nombre, teléfono o folio y ver su ficha', 'atenderlos o cobrarles rápidamente', {
  ru: 'RU-02', rs: 'RS-RF-08, RS-RF-60', rn: ['Los pacientes unidos no aparecen en búsquedas.', 'Si la óptica no comparte pacientes, cada sucursal ve sólo los suyos.'],
  fp: ['El usuario escribe nombre, teléfono o folio.', 'El sistema muestra resultados.', 'El usuario abre la ficha con datos personales, citas, ventas y saldo.'],
  fa: ['Recepción: la ficha no muestra consultas ni archivos clínicos (RS-RNF-04).'],
  ca: ['Dado un paciente unido a otro, cuando se busca, entonces no aparece en resultados.', 'Dada una óptica que no comparte pacientes, cuando un usuario busca, entonces sólo ve pacientes de su sucursal.', 'Dado un usuario de recepción, cuando abre la ficha, entonces no ve consultas ni archivos clínicos.'],
  p: 1, sp: 3, r: 'B', bv: 75,
});
s('U', 'Actualizar datos del paciente y completar registro provisional', REC, 'editar los datos de un paciente o completar uno provisional', 'mantener su información vigente', {
  ru: 'RU-02', rs: 'RS-RF-05, RS-RF-06, RS-RF-10', clar: ['39'],
  fp: ['El usuario abre la ficha del paciente.', 'Edita o completa los datos.', 'Guarda; el sistema registra el cambio en bitácora.'],
  fa: ['Paciente provisional: al completarse pasa a definitivo y recibe folio serie E.'],
  ca: ['Dado un paciente provisional, cuando se completan sus datos al llegar a consulta, entonces pasa a definitivo con folio serie E.', 'Dada una edición, cuando se guarda, entonces la bitácora registra usuario, fecha y campos modificados.', 'Dado el folio del expediente, entonces no es editable.'],
  p: 1, sp: 3, r: 'B', bv: 70,
});
s('P', 'Gestionar responsable del paciente', REC, 'registrar, cambiar o quitar al responsable de un paciente, sea otro paciente o un contacto', 'tener a quién contactar y quién firma en el caso de menores', {
  ru: 'RU-02', rs: 'RS-RF-09',
  fp: ['Recepción abre la ficha del paciente.', 'Agrega como responsable a otro paciente existente o a un contacto con nombre y teléfono.', 'Guarda.'],
  fa: ['Cambiar responsable: se reemplaza y queda registro en bitácora.', 'Quitar responsable: se elimina el vínculo, no los datos del responsable.'],
  rn: ['Ventas y saldo siempre quedan a nombre del paciente, no del responsable.'],
  ca: ['Dado un paciente con responsable, cuando se registra una venta, entonces la venta y el saldo quedan a nombre del paciente.', 'Dado un responsable que es otro paciente, entonces se vincula sin duplicar su registro.', 'Dado un cambio de responsable, entonces la bitácora lo registra.'],
  p: 2, sp: 3, r: 'B', bv: 45,
});
s('P', 'Unir pacientes duplicados', DUE, 'unir dos registros del mismo paciente eligiendo cuál se conserva', 'mantener un solo expediente por paciente', {
  ru: 'RU-03', rs: 'RS-RF-08',
  fp: ['El dueño selecciona los dos registros.', 'El sistema muestra una comparación lado a lado.', 'El dueño elige el registro que se conserva y confirma.', 'El sistema transfiere consultas, recetas, ventas, recibos, saldo a favor, citas, archivos y avisos al registro conservado.'],
  fa: ['Usuario sin permiso de unir: la acción no está disponible (por defecto sólo el dueño).'],
  rn: ['El duplicado no se borra: queda en estado «Unido», apunta al conservado y se excluye de búsquedas.'],
  ca: ['Dados dos pacientes, cuando se unen, entonces todas las consultas, recetas, ventas, recibos, saldo a favor, citas, archivos y avisos pasan al conservado.', 'Dado el duplicado, entonces queda «Unido», apunta al conservado y no aparece en búsquedas.', 'Dada la unión, entonces se registra en bitácora quién, cuándo y qué registros intervinieron.', 'Dado un recepcionista con permisos por defecto, entonces no puede unir pacientes.'],
  p: 2, sp: 8, r: 'A', bv: 60,
});

feat('FT01.3 Consentimiento y aviso de privacidad', 'Registrar la aceptación y revocación del aviso de privacidad del paciente o su responsable (RU-18, RS-RNF-05).',
  ['No se registran datos clínicos sin consentimiento.', 'Cada aceptación guarda versión, fecha, forma y quién la registró.'], { ru: 'RU-18' });
s('C', 'Registrar aceptación del aviso de privacidad', REC, 'registrar que el paciente, o su responsable si es menor, aceptó el aviso de privacidad', 'dejar constancia del consentimiento antes de la consulta', {
  ru: 'RU-18', rs: 'RS-RF-61, RS-RNF-05', clar: ['11'],
  fp: ['Recepción abre el apartado de consentimiento del paciente.', 'Muestra o imprime la versión vigente del aviso.', 'Registra la forma de aceptación (papel o digital) y guarda.'],
  fa: ['Paciente menor: la aceptación se registra a nombre del responsable.'],
  ca: ['Dada una aceptación, cuando se guarda, entonces queda registrada versión del aviso, fecha, forma de aceptación y usuario que la registró.', 'Dado un paciente menor sin responsable, cuando se intenta registrar la aceptación, entonces el sistema pide primero el responsable.'],
  p: 1, sp: 3, r: 'A', bv: 85, tags: ['Cumplimiento'],
});
s('R', 'Consultar historial de consentimiento', USR, 'ver las aceptaciones y revocaciones del aviso de un paciente', 'saber si puede registrarse información clínica', {
  ru: 'RU-18', rs: 'RS-RF-61',
  fp: ['El usuario abre la ficha del paciente.', 'Consulta la pestaña de consentimiento con el historial ordenado por fecha.'],
  ca: ['Dado un paciente, cuando se abre su historial, entonces se ven todas las aceptaciones y revocaciones con versión, fecha, forma y usuario.', 'Dado un paciente sin consentimiento vigente, entonces la ficha lo indica de forma visible.'],
  p: 2, sp: 2, r: 'B', bv: 40, tags: ['Cumplimiento'],
});
s('D', 'Registrar revocación del consentimiento', REC, 'registrar que el paciente revocó su consentimiento', 'respetar su decisión conservando el expediente', {
  ru: 'RU-18', rs: 'RS-RF-61, RS-RNF-06', clar: ['36'],
  fp: ['Recepción abre el consentimiento vigente.', 'Registra la revocación con fecha y forma.', 'El sistema marca el consentimiento como revocado.'],
  rn: ['El expediente se conserva; no se borra ningún dato clínico.'],
  ca: ['Dada una revocación, cuando se guarda, entonces el expediente se conserva y el consentimiento aparece como revocado.', 'Dado un paciente con consentimiento revocado, cuando se intenta abrir una consulta, entonces el sistema lo impide.'],
  p: 2, sp: 2, r: 'M', bv: 50, tags: ['Cumplimiento'],
});
s('P', 'Bloquear consulta sin consentimiento', OPT, 'que el sistema me impida abrir una consulta si el paciente no tiene consentimiento vigente', 'cumplir con la protección de datos clínicos', {
  ru: 'RU-18', rs: 'RS-RNF-05',
  fp: ['El optometrista intenta abrir una consulta.', 'El sistema verifica el consentimiento vigente.', 'Si existe, abre la consulta.'],
  fa: ['Sin consentimiento: el sistema bloquea y muestra el motivo con enlace para registrarlo.'],
  ca: ['Dado un paciente sin consentimiento, cuando se intenta abrir una consulta, entonces el sistema la bloquea y explica el motivo.', 'Dado un paciente con consentimiento vigente, entonces la consulta se abre normalmente.', 'Dada la validación, entonces también se aplica en el servidor y no sólo en la interfaz.'],
  p: 1, sp: 2, r: 'A', bv: 80, tags: ['Cumplimiento'],
});

feat('FT01.4 Consulta optométrica', 'Registrar, cerrar, corregir y anular consultas del expediente clínico (RU-04).',
  ['La consulta captura todos los campos clínicos de A §4.3.', 'Las correcciones posteriores al cierre quedan en bitácora.', 'Ninguna consulta se borra físicamente.'], { ru: 'RU-04' });
s('C', 'Registrar consulta optométrica', OPT, 'capturar los datos clínicos de la consulta del paciente', 'mantener el historial clínico de cada visita', {
  ru: 'RU-04', rs: 'RS-RF-02, RS-RF-12, RS-RF-14', clar: ['39', '30', '01'],
  fp: ['El optometrista abre la consulta desde la cita o directamente si se permite atención sin cita.', 'Captura información visual, síntomas, diagnóstico de salud, herencia familiar, anexos oculares y oftalmoscopia, pruebas preliminares, graduación anterior y queratometría, retinoscopia, agudeza visual, graduación final y prescripción.', 'Guarda; el sistema genera el cargo de consulta con el costo configurado.'],
  fa: ['Consulta desde cita: la cita pasa a «Atendida».', 'Política sin atención sin cita: se exige ligar una cita.'],
  ca: ['Dada una cita, cuando se registra su consulta, entonces la cita pasa a «Atendida».', 'Dada una consulta guardada, entonces se genera un cargo con el costo de consulta configurado de la óptica.', 'Dado el formulario, entonces incluye todas las secciones clínicas de A §4.3.', 'Dado un recepcionista con permisos por defecto, entonces no puede ver ni registrar consultas.'],
  p: 1, sp: 8, r: 'A', bv: 95,
});
s('R', 'Consultar historial clínico del paciente', OPT, 'ver las consultas anteriores del paciente', 'comparar su evolución y la graduación anterior', {
  ru: 'RU-04', rs: 'RS-RNF-04',
  fp: ['El optometrista abre el expediente.', 'Ve la lista de consultas por fecha con estado.', 'Abre el detalle de una consulta en modo lectura.'],
  ca: ['Dado un expediente, cuando se consulta, entonces se listan las consultas con fecha, optometrista y estado (abierta, terminada, anulada).', 'Dado un usuario sin acceso clínico, entonces no puede ver el historial.', 'Dada una consulta anulada, entonces se muestra marcada como anulada.'],
  p: 1, sp: 3, r: 'M', bv: 70,
});
s('P', 'Cerrar consulta', OPT, 'cerrar la consulta al terminar la atención', 'dejarla terminada en el expediente', {
  ru: 'RU-04', rs: 'RS-RF-13',
  fp: ['El optometrista revisa la consulta.', 'Selecciona «Cerrar consulta».', 'El sistema la marca «Terminada».'],
  ca: ['Dada una consulta abierta, cuando se cierra, entonces su estado es «Terminada».', 'Dada una consulta terminada, entonces sólo el optometrista puede corregirla.'],
  p: 1, sp: 2, r: 'B', bv: 60,
});
s('U', 'Corregir consulta terminada', OPT, 'corregir datos de una consulta ya cerrada', 'reparar errores sin perder la trazabilidad', {
  ru: 'RU-04', rs: 'RS-RF-13, RS-RF-15, RS-RNF-07', clar: ['41'],
  fp: ['El optometrista abre la consulta terminada.', 'Edita los campos.', 'Guarda; el sistema registra quién, cuándo y qué cambió.'],
  fa: ['Si se corrige la graduación final, la receta asociada se actualiza (ver «Actualizar receta por corrección»).'],
  ca: ['Dada una consulta terminada, cuando un optometrista la corrige, entonces la bitácora guarda usuario, fecha, valor anterior y nuevo.', 'Dado un usuario sin rol de optometrista, cuando intenta corregir, entonces el sistema lo impide.'],
  p: 2, sp: 5, r: 'M', bv: 55,
});
s('D', 'Anular consulta capturada por error', OPT, 'anular una consulta registrada por error', 'que no se tome en cuenta sin perder el registro', {
  ru: 'RU-04', rs: 'RS-RF-13, RS-RNF-06',
  fp: ['El optometrista abre la consulta.', 'Selecciona «Anular» y captura el motivo.', 'El sistema la marca como anulada.'],
  ca: ['Dada una consulta anulada, entonces se conserva en el expediente con motivo, usuario y fecha.', 'Dada una consulta anulada, entonces no puede generar recetas nuevas.', 'Dada la anulación, entonces no existe opción de borrado físico.'],
  p: 3, sp: 2, r: 'B', bv: 30,
});

feat('FT01.5 Archivos clínicos', 'Adjuntar estudios, fotografías e historias clínicas escaneadas al expediente (RS-RF-11).',
  ['Los archivos se guardan en Supabase Storage con acceso restringido al expediente.', 'Los archivos erróneos se anulan sin borrarse.'], { ru: 'RU-04' });
s('C', 'Adjuntar archivo al expediente', OPT, 'subir estudios, fotografías o historias escaneadas al expediente', 'tener la evidencia clínica junto al historial', {
  ru: 'RU-04', rs: 'RS-RF-11',
  fp: ['El optometrista abre el expediente.', 'Selecciona el archivo, indica tipo, descripción y, si aplica, la consulta asociada.', 'Sube el archivo.'],
  fa: ['Formato o tamaño no permitido: el sistema rechaza el archivo e indica el motivo.'],
  ca: ['Dado un archivo válido, cuando se sube, entonces queda con tipo, descripción, consulta asociada opcional, usuario y fecha.', 'Dado un usuario sin acceso al expediente clínico, entonces no puede subir archivos.'],
  p: 2, sp: 3, r: 'M', bv: 50,
});
s('R', 'Consultar y descargar archivos clínicos', OPT, 'ver y descargar los archivos del expediente', 'revisarlos durante la consulta', {
  ru: 'RU-04', rs: 'RS-RF-11, RS-RNF-04',
  fp: ['El optometrista abre la pestaña de archivos.', 'Filtra por tipo o consulta.', 'Previsualiza o descarga.'],
  ca: ['Dado un usuario con acceso clínico, entonces puede ver y descargar los archivos.', 'Dado un usuario sin acceso clínico, cuando intenta acceder a la URL de un archivo, entonces el almacenamiento lo rechaza.'],
  p: 2, sp: 2, r: 'M', bv: 45,
});
s('U', 'Editar datos de un archivo clínico', OPT, 'cambiar el tipo, la descripción o la consulta asociada de un archivo', 'clasificarlo correctamente', {
  ru: 'RU-04', rs: 'RS-RF-11, RS-RNF-07',
  fp: ['El optometrista abre el archivo.', 'Edita tipo, descripción o consulta.', 'Guarda; queda registrado en bitácora.'],
  ca: ['Dada la edición, entonces la bitácora registra usuario, fecha y cambios.', 'Dado el contenido del archivo, entonces no puede reemplazarse; sólo sus datos descriptivos.'],
  p: 3, sp: 1, r: 'B', bv: 20,
});
s('D', 'Anular archivo subido por error', OPT, 'anular un archivo subido por error', 'que no se use sin perderlo del expediente', {
  ru: 'RU-04', rs: 'RS-RF-11, RS-RNF-06',
  fp: ['El optometrista abre el archivo.', 'Selecciona «Anular» y captura el motivo.'],
  ca: ['Dado un archivo anulado, entonces se conserva en el expediente marcado como anulado con motivo y usuario.', 'Dado un archivo anulado, entonces no existe opción de borrado físico.'],
  p: 3, sp: 1, r: 'B', bv: 25,
});

feat('FT01.6 Recetas y recomendación de lente', 'Generar recetas desde la graduación final y recomendar el lente para fabricación y venta (RU-05).',
  ['La receta se genera sin recapturar la graduación.', 'La receta se imprime para el laboratorio.', 'La recomendación se muestra a recepción al preparar la venta.'], { ru: 'RU-05' });
s('C', 'Generar receta desde la graduación final', OPT, 'generar la receta a partir de la graduación final de la consulta', 'especificar lo que se fabrica sin recapturar datos', {
  ru: 'RU-05', rs: 'RS-RF-15, RS-RF-16, RS-RF-17', clar: ['01', '08'],
  fp: ['El optometrista selecciona la graduación final de la consulta.', 'El sistema genera la receta con paciente, fecha, uso, DIP, altura, optometrista y por ojo esfera, cilindro, eje y adición.', 'Guarda.'],
  fa: ['Varias graduaciones por uso (lejos, cerca, sol): se genera una receta por cada graduación seleccionada (pendiente CLAR-01).'],
  rn: ['Eje obligatorio sólo cuando hay cilindro.', 'Esfera y cilindro son independientes.', 'El nombre se toma del encabezado; no se captura Rx-Paciente.'],
  ca: ['Dada una graduación final, cuando se genera la receta, entonces los valores se copian sin recaptura.', 'Dado un cilindro distinto de cero sin eje, cuando se guarda, entonces el sistema exige el eje.', 'Dadas varias graduaciones por uso, cuando se seleccionan, entonces se genera una receta por cada una.'],
  p: 1, sp: 5, r: 'M', bv: 85,
});
s('R', 'Consultar e imprimir receta', REC, 'ver e imprimir la receta del paciente', 'entregarla al laboratorio o al paciente', {
  ru: 'RU-05', rs: 'RS-RF-17, RS-RF-18', clar: ['10'],
  fp: ['Recepción busca la receta del paciente.', 'Abre la vista previa.', 'Imprime en formato para laboratorio.'],
  ca: ['Dado un recepcionista, entonces puede ver e imprimir recetas pero no crearlas ni modificarlas.', 'Dada la impresión, entonces incluye todos los datos de RS-RF-17.'],
  p: 1, sp: 3, r: 'B', bv: 65,
});
s('U', 'Actualizar receta por corrección de graduación', OPT, 'que la receta se actualice cuando corrijo la graduación final en la consulta', 'mantener consistente la receta con el expediente', {
  ru: 'RU-05', rs: 'RS-RF-15', clar: ['41'],
  fp: ['El optometrista corrige la graduación final de la consulta.', 'El sistema actualiza la receta asociada y registra la corrección.'],
  fa: ['Receta ligada a pedido enviado o entregado: el sistema advierte y aplica la regla pendiente CLAR-41.'],
  ca: ['Dada una corrección de graduación, entonces la receta refleja los nuevos valores y conserva el historial de la corrección.', 'Dada una receta con pedido ya enviado, cuando cambia la graduación, entonces el sistema muestra una advertencia.'],
  p: 2, sp: 3, r: 'A', bv: 50,
});
s('U', 'Registrar recomendación de lente', OPT, 'indicar tipo de visión, material y tratamientos recomendados', 'orientar la venta en recepción', {
  ru: 'RU-05', rs: 'RS-RF-18', clar: ['10'],
  fp: ['El optometrista abre la receta.', 'Selecciona tipo de visión, material y tratamientos de los catálogos.', 'Guarda; recepción la ve al preparar la venta.'],
  ca: ['Dada la recomendación, entonces sus valores provienen de los catálogos de apoyo.', 'Dada una venta para el paciente, cuando recepción la prepara, entonces ve la recomendación.'],
  p: 2, sp: 2, r: 'B', bv: 45,
});

// ───────────────────────── ÉPICA 2 ─────────────────────────
epic('EP02 Ventas, cobranza y caja',
  'Registrar ventas, anticipos, abonos, liquidaciones y operaciones de caja con folios e historial (objetivo 2 de la minuta).',
  ['Toda venta, recibo y movimiento de caja tiene folio consecutivo por sucursal.', 'El corte de caja concilia efectivo esperado y contado.', 'El estado de cuenta refleja abonos y saldos correctos.'],
  { bv: 95, r: 'A' });

feat('FT02.1 Ventas y anticipos', 'Registrar ventas, anticipos, cambios de partida y cancelaciones (RU-06).',
  ['Cada venta tiene folio serie V.', 'Los cambios de precio y descuentos guardan motivo y usuario.', 'Las cancelaciones conservan el registro.'], { ru: 'RU-06' });
s('C', 'Registrar venta con anticipo', REC, 'registrar una venta con sus partidas y un anticipo opcional', 'formalizar la compra del paciente', {
  ru: 'RU-06', rs: 'RS-RF-14, RS-RF-19, RS-RF-20', clar: ['07', '13', '02', '12', '23'],
  fp: ['Recepción abre una venta para el paciente.', 'Agrega conceptos; el sistema sugiere precio de sucursal o general y calcula la mica con la fórmula.', 'Liga la receta si hay lentes graduados.', 'Registra la fecha de entrega prometida y el anticipo.', 'Guarda; el sistema asigna folio serie V y genera el pedido si hay mica.'],
  fa: ['Venta sin lentes graduados: no se exige receta.', 'Paciente compra lentes tras consulta: se puede aplicar descuento por el monto de la consulta.', 'Sin anticipo: la venta se guarda con saldo total.'],
  ca: ['Dada una venta, cuando se guarda, entonces recibe el siguiente folio serie V de la sucursal.', 'Dada una venta con lentes graduados sin receta, cuando se guarda, entonces el sistema lo impide.', 'Dado un anticipo de cualquier monto, incluido cero, entonces la venta se guarda sin mínimo obligatorio.', 'Dada una venta con pedido, entonces se exige la fecha de entrega prometida.'],
  p: 1, sp: 8, r: 'A', bv: 95,
});
s('R', 'Consultar ventas', USR, 'buscar y ver ventas por paciente, folio, fecha y estado', 'dar seguimiento a los compromisos con el paciente', {
  ru: 'RU-06', rs: 'RS-RF-19, RS-RF-60',
  fp: ['El usuario abre el listado de ventas.', 'Filtra por paciente, folio, fecha, sucursal o estado (abierta, liquidada, cancelada).', 'Abre el detalle con partidas, pagos, saldo e historial.'],
  ca: ['Dado un filtro por estado, entonces sólo se muestran ventas en ese estado.', 'Dado un optometrista, entonces puede ver ventas pero no modificarlas.', 'Dado un usuario, entonces sólo ve ventas de sus sucursales asignadas.'],
  p: 2, sp: 3, r: 'B', bv: 60,
});
s('U', 'Cambiar precio sugerido o aplicar descuento', REC, 'modificar el precio sugerido o aplicar un descuento capturando el motivo', 'ajustar la venta con trazabilidad', {
  ru: 'RU-06', rs: 'RS-RF-21, RS-RF-14',
  fp: ['Recepción selecciona la partida.', 'Cambia el precio o aplica descuento.', 'Captura el motivo y guarda.'],
  fa: ['Descuento por bonificación de consulta: se aplica por el monto de la consulta.'],
  ca: ['Dado un cambio de precio o descuento, cuando se guarda sin motivo, entonces el sistema lo impide.', 'Dado un cambio guardado, entonces quedan usuario, fecha y motivo.', 'Dado un optometrista con permisos por defecto, entonces no puede cambiar precios.'],
  p: 2, sp: 3, r: 'M', bv: 55,
});
s('U', 'Cambiar partida antes de la entrega', REC, 'cambiar una partida de una venta no entregada', 'atender cambios del paciente sin perder el historial', {
  ru: 'RU-06', rs: 'RS-RF-22', clar: ['22'],
  fp: ['Recepción abre la venta no entregada.', 'Cancela la partida con motivo y agrega la nueva.', 'El sistema conserva ambas, recalcula total y saldo y devuelve armazón o accesorio a su lote.', 'Si el pedido está pendiente, lo actualiza.'],
  fa: ['Pedido ya enviado: el sistema exige cancelar el pedido antes de generar uno nuevo y conserva la compra si existe.', 'El nuevo total queda por debajo de lo pagado: se ofrece reembolso o saldo a favor.'],
  ca: ['Dado un cambio de partida, entonces se conservan la cancelada (con motivo) y la nueva, y se recalculan total y saldo.', 'Dado un armazón cancelado, entonces vuelve a su lote de origen.', 'Dado un pedido enviado afectado, entonces el sistema exige cancelarlo antes de generar uno nuevo.'],
  p: 2, sp: 8, r: 'A', bv: 55,
});
s('D', 'Cancelar venta', REC, 'cancelar una venta capturando el motivo', 'anular el compromiso con el paciente y devolver lo pagado', {
  ru: 'RU-06', rs: 'RS-RF-23', clar: ['22'],
  fp: ['Recepción abre la venta.', 'Selecciona «Cancelar» y captura el motivo.', 'El sistema quita el saldo, cancela el pedido según su estado y conserva la compra si existe.', 'Si hay pagos, recepción elige reembolso o saldo a favor.'],
  fa: ['Reembolso en efectivo: se registra salida de caja.', 'Reembolso por tarjeta o transferencia: se guarda referencia sin afectar efectivo.'],
  ca: ['Dada una venta cancelada, entonces se conserva con motivo, usuario y saldo cero.', 'Dado un reembolso en efectivo, entonces se registra como salida en la caja abierta.', 'Dado un reembolso por tarjeta o transferencia, entonces se guarda la referencia y el efectivo esperado no cambia.', 'Dado el folio de la venta cancelada, entonces no se reutiliza.'],
  p: 2, sp: 5, r: 'A', bv: 60,
});

feat('FT02.2 Cuentas por cobrar', 'Consultar estados de cuenta y aplicar abonos o saldos a favor hasta liquidar cada venta (RU-09).',
  ['Cada abono genera recibo serie R.', 'Las ventas pasan a liquidadas al llegar a saldo cero.'], { ru: 'RU-09' });
s('C', 'Registrar abono a venta', REC, 'cobrar un abono y aplicarlo a una o varias ventas del paciente', 'avanzar hacia la liquidación', {
  ru: 'RU-09', rs: 'RS-RF-33, RS-RF-35',
  fp: ['Recepción abre el estado de cuenta del paciente.', 'Captura el monto y la forma de pago.', 'El sistema sugiere aplicarlo a la venta más antigua; recepción acepta, elige otra o reparte.', 'Guarda; se genera recibo serie R y se refleja en la caja de la sucursal que cobró.'],
  fa: ['Abono en otra sucursal: permitido sólo si la óptica comparte pacientes.', 'El saldo llega a cero: la venta pasa a «Liquidada».'],
  ca: ['Dado un abono, cuando se guarda, entonces se emite recibo serie R con folio consecutivo.', 'Dadas varias ventas con saldo, entonces el sistema sugiere la más antigua y permite repartir.', 'Dada una venta cuyo saldo llega a cero, entonces su estado es «Liquidada».', 'Dado un abono en efectivo, entonces aumenta el efectivo esperado de la caja.'],
  p: 1, sp: 5, r: 'M', bv: 85,
});
s('R', 'Consultar estado de cuenta del paciente', REC, 'ver el estado de cuenta del paciente', 'informarle cuánto debe y qué ha pagado', {
  ru: 'RU-09', rs: 'RS-RF-34', clar: ['17'],
  fp: ['Recepción abre el estado de cuenta.', 'El sistema muestra total global, ventas abiertas con total, pagos y saldo, abonos con folio, fecha, forma de pago y aplicaciones, y saldo a favor.'],
  ca: ['Dado un paciente con ventas abiertas, entonces el total global es la suma de sus saldos según la regla v1.', 'Dado cada abono, entonces se muestran folio, fecha, forma de pago y ventas a las que se aplicó.', 'Dado un saldo a favor, entonces aparece separado.'],
  p: 1, sp: 3, r: 'M', bv: 70,
});
s('U', 'Aplicar saldo a favor como forma de pago', REC, 'usar el saldo a favor del paciente para pagar una venta', 'aprovechar reembolsos pendientes sin mover efectivo', {
  ru: 'RU-09', rs: 'RS-RF-35',
  fp: ['Recepción registra un pago con forma «Saldo a favor».', 'El sistema reduce el saldo a favor y el saldo de la venta.'],
  ca: ['Dado un pago con saldo a favor, entonces se reducen el saldo a favor y el de la venta.', 'Dado el pago, entonces no cambia el efectivo de caja.', 'Dado un monto mayor al saldo a favor disponible, entonces el sistema lo impide.'],
  p: 2, sp: 3, r: 'M', bv: 45,
});

feat('FT02.3 Operación de caja', 'Abrir, operar, corregir cobros y cortar la caja de cada sucursal (RU-11).',
  ['Una caja por sucursal con fondo inicial.', 'Formas de pago efectivo, tarjeta, transferencia y combinadas.', 'El corte exige motivo ante diferencias.'], { ru: 'RU-11' });
s('C', 'Abrir caja con fondo inicial', REC, 'abrir la caja de la sucursal capturando el fondo inicial', 'empezar a cobrar en el turno', {
  ru: 'RU-11', rs: 'RS-RF-40',
  fp: ['Recepción abre la pantalla de caja.', 'Captura el fondo inicial.', 'El sistema abre la única caja de la sucursal.'],
  fa: ['Caja ya abierta: el sistema lo indica y no permite otra apertura.'],
  ca: ['Dada una sucursal sin caja abierta, cuando se abre, entonces se registran fondo inicial, usuario y fecha.', 'Dada una caja abierta, cuando se intenta abrir otra, entonces el sistema lo impide.', 'Dada una caja cerrada, cuando se intenta cobrar, entonces el sistema pide abrir caja.'],
  p: 1, sp: 3, r: 'M', bv: 75,
});
s('P', 'Registrar cobro con una o varias formas de pago', REC, 'cobrar en efectivo, tarjeta, transferencia o combinando formas', 'registrar el pago tal como lo hace el paciente', {
  ru: 'RU-11', rs: 'RS-RF-40, RS-RF-33',
  fp: ['Recepción captura el cobro.', 'Distribuye el monto entre formas de pago.', 'Captura referencia para tarjeta o transferencia.', 'Guarda; el sistema emite el recibo.'],
  ca: ['Dado un pago combinado, entonces la suma de las formas es igual al monto cobrado.', 'Dado un pago con tarjeta o transferencia, entonces se guarda la referencia.', 'Dado el cobro, entonces sólo la parte en efectivo afecta el efectivo esperado.'],
  p: 1, sp: 3, r: 'M', bv: 70,
});
s('C', 'Registrar movimiento de caja', REC, 'registrar reembolsos, pagos al laboratorio, retiros, depósitos o gastos menores', 'justificar las entradas y salidas de efectivo', {
  ru: 'RU-11', rs: 'RS-RF-41', clar: ['38'],
  fp: ['Recepción elige el tipo de movimiento permitido.', 'Captura monto y concepto.', 'Guarda; el sistema lo refleja en la caja.'],
  fa: ['Gasto menor: exige concepto.', 'Pago al laboratorio: se vincula a cuentas por pagar.', 'Tipo no permitido por la óptica: no aparece en la lista.'],
  ca: ['Dado un tipo de movimiento no permitido, entonces no se puede registrar.', 'Dado un gasto menor sin concepto, entonces el sistema lo impide.', 'Dado un pago al laboratorio en efectivo, entonces se registra también en cuentas por pagar.'],
  p: 2, sp: 3, r: 'M', bv: 55,
});
s('R', 'Consultar movimientos del turno', REC, 'ver los cobros y movimientos de la caja abierta', 'revisar el efectivo antes del corte', {
  ru: 'RU-11', rs: 'RS-RF-40, RS-RF-43',
  fp: ['Recepción abre el resumen de la caja.', 'El sistema muestra fondo, cobros por forma de pago, movimientos y efectivo esperado.'],
  ca: ['Dada la caja abierta, entonces se muestran totales por forma de pago y el efectivo esperado.', 'Dado cada recibo, entonces se ven folio, monto, forma de pago y estado.'],
  p: 2, sp: 2, r: 'B', bv: 45,
});
s('D', 'Cancelar recibo y reemitir antes del corte', REC, 'cancelar un recibo erróneo y emitir uno nuevo antes del corte', 'corregir un cobro sin perder el folio', {
  ru: 'RU-11', rs: 'RS-RF-42, RS-RNF-10', clar: ['21'],
  fp: ['Recepción abre el recibo del turno.', 'Lo cancela capturando el motivo.', 'Emite un nuevo recibo con los datos correctos.'],
  fa: ['Recibo de un turno ya cortado: el sistema impide cancelarlo (procedimiento posterior pendiente CLAR-21).'],
  ca: ['Dado un recibo cancelado, entonces se conserva con folio, motivo y usuario, y su folio no se reutiliza.', 'Dado un recibo de un corte ya realizado, cuando se intenta cancelar, entonces el sistema lo impide.', 'Dada la cancelación, entonces se revierte su aplicación a la venta.'],
  p: 2, sp: 3, r: 'M', bv: 50,
});
s('P', 'Realizar corte de caja', REC, 'cortar la caja al final del turno o del día', 'conciliar el efectivo contado con el esperado', {
  ru: 'RU-11', rs: 'RS-RF-43', clar: ['20'],
  fp: ['Recepción selecciona «Corte de caja».', 'Captura el efectivo contado.', 'El sistema calcula el esperado (fondo + cobros en efectivo − salidas) y muestra la diferencia y los totales de tarjeta y transferencia.', 'Confirma el corte.'],
  fa: ['Faltante o sobrante: el sistema exige motivo.'],
  ca: ['Dado un corte, entonces el efectivo esperado es fondo inicial más cobros en efectivo menos salidas.', 'Dada una diferencia distinta de cero, cuando se confirma sin motivo, entonces el sistema lo impide.', 'Dado un corte confirmado, entonces la caja queda cerrada y sus recibos no pueden cancelarse.'],
  p: 1, sp: 5, r: 'A', bv: 80,
});

feat('FT02.4 Control de caja', 'Configurar movimientos permitidos y revisar cortes de las sucursales (RU-12).',
  ['El dueño define qué movimientos se permiten.', 'El dueño revisa cortes y diferencias por sucursal.'], { ru: 'RU-12' });
s('U', 'Configurar movimientos de caja permitidos', DUE, 'elegir qué tipos de movimiento admite la caja de mi óptica', 'controlar las salidas de efectivo', {
  ru: 'RU-12', rs: 'RS-RF-41', clar: ['38'],
  fp: ['El dueño abre la configuración de caja.', 'Activa o desactiva reembolsos, pagos en efectivo al laboratorio, retiros, depósitos y gastos menores.', 'Guarda.'],
  ca: ['Dado un tipo desactivado, entonces no aparece al registrar movimientos.', 'Dado el cambio, entonces queda en bitácora.'],
  p: 2, sp: 2, r: 'B', bv: 40,
});
s('R', 'Revisar cortes y diferencias', DUE, 'revisar los cortes de caja y sus diferencias por sucursal', 'supervisar el manejo del efectivo', {
  ru: 'RU-12', rs: 'RS-RF-43',
  fp: ['El dueño abre el historial de cortes.', 'Filtra por sucursal y fechas.', 'Abre el detalle con esperado, contado, diferencia y motivo.'],
  ca: ['Dado un filtro, entonces se listan cortes con fecha, usuario, esperado, contado, diferencia y motivo.', 'Dado un usuario sin permiso, entonces no puede revisar cortes de otras sucursales.'],
  p: 2, sp: 3, r: 'B', bv: 50,
});

// ───────────────────────── ÉPICA 3 ─────────────────────────
epic('EP03 Laboratorio, pedidos y posventa',
  'Dar seguimiento a pedidos, garantías, rehechuras, compras, pagos y devoluciones al laboratorio (objetivo 3 de la minuta).',
  ['Cada pedido tiene folio serie P e historial de estados.', 'La deuda con cada laboratorio refleja compras, pagos y notas de crédito.', 'Las incidencias de posventa generan pedidos vinculados.'],
  { bv: 85, r: 'A' });

feat('FT03.1 Pedidos al laboratorio', 'Generar, enviar, recibir, devolver y cancelar pedidos de lentes (RU-07).',
  ['Estados: pendiente, enviado, recibido, entregado, cancelado, devuelto.', 'Cada cambio de estado guarda usuario y fecha.'], { ru: 'RU-07' });
s('C', 'Generar pedido automáticamente desde la venta', REC, 'que el sistema genere el pedido al guardar una venta con mica', 'no capturar dos veces la información', {
  ru: 'RU-07', rs: 'RS-RF-24', clar: ['18'],
  fp: ['Recepción guarda una venta con mica.', 'El sistema genera un pedido «Pendiente» con receta, productos y folio serie P.'],
  fa: ['Venta con varias recetas: se genera un pedido por receta.'],
  ca: ['Dada una venta con mica, cuando se guarda, entonces se genera un pedido «Pendiente» con folio serie P.', 'Dada una venta con dos recetas, entonces se generan dos pedidos.', 'Dada una venta sin mica, entonces no se genera pedido.'],
  p: 1, sp: 5, r: 'A', bv: 85,
});
s('R', 'Consultar pedidos y su historial', USR, 'ver los pedidos por estado, laboratorio y fecha prometida', 'dar seguimiento a la fabricación', {
  ru: 'RU-07', rs: 'RS-RF-26',
  fp: ['El usuario abre el tablero de pedidos.', 'Filtra por estado, laboratorio o fecha.', 'Abre el historial del pedido.'],
  ca: ['Dado un pedido, entonces su historial muestra cada estado con usuario, fecha y motivo si aplica.', 'Dado un optometrista, entonces puede ver pedidos sin gestionarlos.'],
  p: 2, sp: 3, r: 'B', bv: 55,
});
s('U', 'Preparar y enviar pedido', REC, 'revisar el pedido, elegir el laboratorio, imprimir las notas y marcarlo enviado', 'mandar a fabricar los lentes', {
  ru: 'RU-07', rs: 'RS-RF-25', clar: ['05'],
  fp: ['Recepción abre el pedido pendiente.', 'Elige laboratorio y fecha prometida opcional.', 'Imprime notas y receta.', 'Marca «Enviado».'],
  fa: ['Armazón de la óptica: se registra su salida de inventario para montaje.', 'Armazón del paciente: regla pendiente CLAR-05.'],
  ca: ['Dado un pedido pendiente, cuando se marca enviado, entonces queda laboratorio, usuario y fecha.', 'Dado un armazón de la óptica, entonces se registra su salida del lote correspondiente.', 'Dada la impresión, entonces incluye notas y receta.'],
  p: 1, sp: 5, r: 'M', bv: 75,
});
s('P', 'Registrar recepción conforme del pedido', REC, 'registrar que los lentes llegaron bien y capturar su costo', 'generar la deuda con el laboratorio y avisar al paciente', {
  ru: 'RU-07', rs: 'RS-RF-27, RS-RF-55',
  fp: ['Recepción revisa los lentes contra ticket o factura.', 'Captura el costo.', 'El sistema registra la compra en cuentas por pagar y marca el pedido «Recibido».', 'Se genera el aviso al paciente.'],
  ca: ['Dada una recepción conforme, entonces se crea la compra vinculada a pedido y laboratorio.', 'Dado el pedido, entonces su estado es «Recibido».', 'Dado un paciente que acepta avisos, entonces se genera un aviso de lentes listos.'],
  p: 1, sp: 5, r: 'M', bv: 75,
});
s('P', 'Registrar recepción con defecto y reenvío', REC, 'devolver al laboratorio un pedido defectuoso y reenviarlo', 'que se corrija sin perder el historial', {
  ru: 'RU-07', rs: 'RS-RF-28',
  fp: ['Recepción registra el defecto con motivo; el pedido pasa a «Devuelto».', 'Al reenviarlo, el mismo pedido vuelve a «Enviado».'],
  ca: ['Dado un defecto, entonces el pedido queda «Devuelto» con motivo.', 'Dado el reenvío, entonces el mismo pedido vuelve a «Enviado» y conserva su historial.'],
  p: 2, sp: 3, r: 'M', bv: 45,
});
s('D', 'Cancelar pedido', REC, 'cancelar un pedido con motivo', 'detener su fabricación cuando la venta cambia o se cancela', {
  ru: 'RU-07', rs: 'RS-RF-22, RS-RF-23, RS-RF-26', clar: ['22'],
  fp: ['Recepción abre el pedido.', 'Selecciona «Cancelar» y captura el motivo.'],
  fa: ['Pedido ya enviado: se cancela conservando la compra si existe.', 'Pedido recibido no entregado: regla pendiente CLAR-22.'],
  ca: ['Dado un pedido cancelado, entonces se conserva con motivo, usuario y fecha.', 'Dado un pedido con compra registrada, entonces la compra se conserva.'],
  p: 2, sp: 3, r: 'A', bv: 40,
});

feat('FT03.2 Entrega y posventa', 'Registrar entregas, devoluciones del paciente, garantías y rehechuras (RU-08).',
  ['Las entregas con saldo registran quién autorizó.', 'Garantías y rehechuras crean pedidos vinculados al original.'], { ru: 'RU-08' });
s('P', 'Registrar entrega de lentes', REC, 'registrar la entrega de los lentes al paciente', 'cerrar el pedido y dejar constancia', {
  ru: 'RU-08', rs: 'RS-RF-29', clar: ['31'],
  fp: ['Recepción abre el pedido recibido.', 'Marca «Entregado».'],
  fa: ['Venta con saldo: el sistema avisa, pide el usuario que autoriza y conserva el saldo en cuentas por cobrar.'],
  ca: ['Dada una entrega, entonces el pedido queda «Entregado» con usuario y fecha.', 'Dada una venta con saldo, entonces se registra quién autorizó y el saldo permanece.', 'Dada una venta entregada, entonces no admite cambios directos.'],
  p: 1, sp: 3, r: 'M', bv: 70,
});
s('P', 'Registrar devolución del paciente', REC, 'registrar la devolución de una partida después de la entrega', 'reembolsar o abonar al paciente', {
  ru: 'RU-08', rs: 'RS-RF-30',
  fp: ['Recepción selecciona la partida devuelta y captura motivo.', 'El sistema reduce el total de la venta.', 'Si estaba pagada, recepción elige reembolso o saldo a favor.'],
  fa: ['Producto revendible: vuelve a su lote.', 'Producto roto: se documenta ajuste por rotura.', 'Producto defectuoso del laboratorio: se documenta devolución al laboratorio.'],
  ca: ['Dada una devolución, entonces quedan usuario, fecha y motivo y el total de la venta se reduce.', 'Dado un producto revendible, entonces regresa a su lote de origen.', 'Dada una venta pagada, entonces se permite elegir reembolso o saldo a favor.'],
  p: 2, sp: 5, r: 'M', bv: 50,
});
s('P', 'Tramitar garantía', REC, 'crear un pedido de garantía vinculado al original', 'reponer los lentes sin cobro al paciente', {
  ru: 'RU-08', rs: 'RS-RF-31', clar: ['15'],
  fp: ['Recepción abre el pedido entregado y selecciona «Garantía».', 'Captura motivo.', 'El sistema crea un pedido vinculado con la misma receta y sin cobro.'],
  fa: ['El laboratorio cubre: no se genera compra.', 'El laboratorio cobra: se registra la compra al recibir el pedido.'],
  ca: ['Dada una garantía, entonces se crea un pedido vinculado con la misma receta y sin cargo al paciente.', 'Dada una garantía cubierta por el laboratorio, entonces no se genera compra.', 'Dada una garantía cobrada por el laboratorio, entonces la compra se registra al recibir.'],
  p: 2, sp: 5, r: 'A', bv: 45,
});
s('P', 'Registrar rehechura', REC, 'crear un pedido de rehechura vinculado al original', 'fabricar de nuevo los lentes con la receta corregida', {
  ru: 'RU-08', rs: 'RS-RF-32', clar: ['19', '41'],
  fp: ['Recepción selecciona «Rehechura» sobre el pedido.', 'Captura motivo.', 'El sistema crea un pedido vinculado con la receta corregida si cambió.'],
  fa: ['Diferencia de precio: regla de venta nueva pendiente CLAR-19.'],
  ca: ['Dada una rehechura, entonces se crea un pedido vinculado al original con usuario, fecha y motivo.', 'Dada una receta corregida, entonces el pedido usa la versión corregida.'],
  p: 3, sp: 5, r: 'A', bv: 35,
});

feat('FT03.3 Laboratorios (proveedores)', 'Administrar los laboratorios con los que trabaja la óptica (RU-13).',
  ['Cada laboratorio tiene nombre, dirección y días de crédito.', 'Un laboratorio con historial no se borra, se desactiva.'], { ru: 'RU-13' });
s('C', 'Registrar laboratorio', DUE, 'dar de alta un laboratorio con nombre, dirección y días de crédito', 'registrar compras y calcular vencimientos', {
  ru: 'RU-13', rs: 'RS-RF-44',
  fp: ['El dueño abre el catálogo de laboratorios.', 'Captura nombre, dirección y días de crédito.', 'Guarda.'],
  ca: ['Dado un laboratorio nuevo, entonces queda disponible para pedidos y compras.', 'Dados días de crédito negativos, entonces el sistema los rechaza.', 'Dado un nombre duplicado en la óptica, entonces el sistema advierte.'],
  p: 1, sp: 2, r: 'B', bv: 60,
});
s('R', 'Consultar laboratorios y saldo', DUE, 'ver los laboratorios y el saldo que les debo', 'planear los pagos', {
  ru: 'RU-13', rs: 'RS-RF-46',
  fp: ['El dueño abre el listado.', 'Ve saldo por laboratorio y detalle por sucursal.'],
  ca: ['Dado un laboratorio, entonces se muestra su saldo por óptica y por sucursal.', 'Dado el listado, entonces puede filtrarse por activos e inactivos.'],
  p: 2, sp: 2, r: 'B', bv: 45,
});
s('U', 'Modificar laboratorio', DUE, 'editar los datos de un laboratorio', 'mantener actualizados dirección y días de crédito', {
  ru: 'RU-13', rs: 'RS-RF-44, RS-RF-45',
  fp: ['El dueño edita el laboratorio.', 'Guarda; queda en bitácora.'],
  ca: ['Dado un cambio en días de crédito, entonces aplica a compras nuevas y no recalcula las existentes.', 'Dada la edición, entonces se registra en bitácora.'],
  p: 3, sp: 1, r: 'B', bv: 25,
});
s('D', 'Desactivar laboratorio', DUE, 'desactivar un laboratorio con el que ya no trabajo', 'que no aparezca en operaciones nuevas', {
  ru: 'RU-13', rs: 'RS-RNF-07',
  fp: ['El dueño desactiva el laboratorio.', 'El sistema lo oculta en pedidos y compras nuevas.'],
  fa: ['Laboratorio con saldo pendiente: el sistema advierte antes de desactivar.'],
  ca: ['Dado un laboratorio desactivado, entonces no aparece en pedidos ni compras nuevas y conserva su historial.', 'Dado un laboratorio con saldo, entonces se muestra advertencia.'],
  p: 3, sp: 1, r: 'B', bv: 20,
});

feat('FT03.4 Cuentas por pagar', 'Gestionar compras, vencimientos, pagos y devoluciones a laboratorios (RU-13).',
  ['Cada compra calcula su vencimiento.', 'Los pagos se aplican a compras.', 'Las devoluciones siguen su ciclo de estados.'], { ru: 'RU-13' });
s('C', 'Registrar compra de armazones y accesorios', DUE, 'registrar la compra de mercancía recibida en una sucursal', 'generar lotes de inventario y la deuda con el laboratorio', {
  ru: 'RU-13', rs: 'RS-RF-44, RS-RF-45, RS-RF-49, RS-RF-38',
  fp: ['El dueño captura laboratorio, sucursal receptora y ticket o factura.', 'Agrega producto, cantidad, costo unitario y caducidad si aplica.', 'Guarda; el sistema crea lotes, deuda y vencimiento.'],
  rn: ['Los lentes graduados de pedidos quedan fuera del inventario.'],
  ca: ['Dada una compra, entonces se crea un lote por partida con costo, fecha de entrada y caducidad.', 'Dada una compra, entonces su vencimiento es la fecha más los días de crédito del laboratorio.', 'Dado el costo capturado, entonces se incorpora al historial de costos del producto.'],
  p: 1, sp: 5, r: 'M', bv: 70,
});
s('R', 'Consultar compras y vencimientos', DUE, 'ver las compras próximas a vencer y vencidas', 'evitar atrasos con los laboratorios', {
  ru: 'RU-13', rs: 'RS-RF-45', clar: ['32', '40'],
  fp: ['El dueño abre cuentas por pagar.', 'Filtra por laboratorio, sucursal y vencimiento.'],
  ca: ['Dada una compra próxima a vencer según el umbral configurado, entonces aparece en avisos.', 'Dada una compra vencida, entonces se resalta como vencida.'],
  p: 2, sp: 3, r: 'M', bv: 50,
});
s('C', 'Registrar pago al laboratorio', DUE, 'registrar un pago y aplicarlo a una o varias compras', 'reducir el saldo con el laboratorio', {
  ru: 'RU-13', rs: 'RS-RF-46',
  fp: ['El dueño captura laboratorio, monto y origen (caja o fuera de caja).', 'El sistema sugiere la compra más próxima a vencer; el dueño acepta, elige otra o reparte.', 'Guarda.'],
  fa: ['Pago en efectivo desde caja: se registra también el movimiento de caja.'],
  ca: ['Dado un pago, entonces el saldo del laboratorio y de las compras aplicadas disminuye.', 'Dado un pago desde caja en efectivo, entonces se registra la salida en la caja abierta.', 'Dado un pago mayor al saldo, entonces el sistema lo impide.'],
  p: 2, sp: 5, r: 'M', bv: 55,
});
s('P', 'Registrar devolución al laboratorio', DUE, 'devolver mercancía al laboratorio y seguir su estado', 'recuperar el valor mediante nota de crédito o reposición', {
  ru: 'RU-13', rs: 'RS-RF-47', clar: ['06', '34'],
  fp: ['El dueño elige el lote y la cantidad; el producto sale del lote (Registrada).', 'Marca «Enviada».', 'Registra «Aceptada» con nota de crédito o reposición, o «Rechazada».'],
  fa: ['Aceptada con nota de crédito: reduce la deuda.', 'Aceptada con reposición: crea lote nuevo.', 'Rechazada o cancelada antes del envío: el producto vuelve a su lote.'],
  ca: ['Dada una devolución registrada, entonces el producto sale de su lote.', 'Dada una devolución aceptada con nota de crédito, entonces la deuda se reduce sólo en ese momento.', 'Dada una devolución rechazada, entonces el producto regresa a su lote.'],
  p: 3, sp: 5, r: 'A', bv: 35,
});
s('D', 'Cancelar compra, pago o devolución erróneos', DUE, 'cancelar una compra, pago o devolución capturados por error', 'corregir la deuda sin perder el registro', {
  ru: 'RU-13', rs: 'RS-RF-48', clar: ['34'],
  fp: ['El dueño abre el registro.', 'Selecciona «Cancelar» y captura motivo.'],
  fa: ['Compra con pagos aplicados o productos vendidos de sus lotes: el sistema impide la cancelación.'],
  ca: ['Dado un registro cancelado, entonces se conserva con motivo y usuario.', 'Dada una compra con pagos o ventas de sus lotes, entonces no puede cancelarse.'],
  p: 3, sp: 3, r: 'A', bv: 30,
});

// ───────────────────────── ÉPICA 4 ─────────────────────────
epic('EP04 Catálogo, precios e inventario',
  'Controlar productos, precios, costos y existencias por sucursal y lote (objetivo 4 de la minuta).',
  ['El catálogo es único por óptica.', 'Las existencias se calculan por lote con PEPS.', 'Los conteos concilian el inventario físico.'],
  { bv: 80, r: 'M' });

feat('FT04.1 Catálogo de productos', 'Administrar armazones, micas, tratamientos, accesorios y servicios (RU-10).',
  ['Cada producto tiene código interno y código de barras opcional.', 'Los armazones se distinguen por modelo y color.'], { ru: 'RU-10' });
s('C', 'Crear producto del catálogo', DUE, 'dar de alta armazones, micas, tratamientos, accesorios y servicios', 'usarlos en ventas e inventario', {
  ru: 'RU-10', rs: 'RS-RF-36', clar: ['14'],
  fp: ['El dueño elige el tipo de producto.', 'Captura los datos; para armazón marca, modelo, color, material y bisagra.', 'Registra código de barras si existe.', 'Guarda; el sistema asigna código interno.'],
  ca: ['Dado un producto nuevo, entonces recibe código interno único en la óptica.', 'Dado un armazón, entonces cada combinación de modelo y color es un producto distinto.', 'Dado un código de barras duplicado, entonces el sistema lo rechaza.'],
  p: 1, sp: 5, r: 'M', bv: 80,
});
s('R', 'Buscar producto por nombre o código de barras', USR, 'buscar productos por nombre, código interno o escaneando el código de barras', 'agregarlos rápido a ventas y conteos', {
  ru: 'RU-10', rs: 'RS-RF-36',
  fp: ['El usuario escribe o escanea.', 'El sistema muestra el producto con precio y existencia de la sucursal.'],
  ca: ['Dado un código de barras escaneado, entonces se identifica el producto exacto.', 'Dado un producto, entonces se muestra precio aplicable y existencia de la sucursal.'],
  p: 1, sp: 3, r: 'B', bv: 65,
});
s('U', 'Modificar producto', DUE, 'editar los datos de un producto', 'mantener el catálogo correcto', {
  ru: 'RU-10', rs: 'RS-RF-36, RS-RNF-07',
  fp: ['El dueño edita el producto.', 'Guarda; queda en bitácora.'],
  ca: ['Dada la edición, entonces las ventas anteriores conservan los datos con que se registraron.', 'Dado el código interno, entonces no es editable.'],
  p: 2, sp: 2, r: 'B', bv: 35,
});
s('D', 'Desactivar producto', DUE, 'desactivar un producto que ya no vendo', 'que no aparezca en ventas nuevas sin perder historial', {
  ru: 'RU-10', rs: 'RS-RNF-07',
  fp: ['El dueño desactiva el producto.'],
  fa: ['Producto con existencia: el sistema advierte.'],
  ca: ['Dado un producto desactivado, entonces no aparece en ventas nuevas y conserva historial y lotes.', 'Dado un producto con existencia, entonces se muestra advertencia antes de desactivar.'],
  p: 3, sp: 1, r: 'B', bv: 20,
});

feat('FT04.2 Precios, IVA y costos', 'Configurar precios generales y por sucursal, fórmula de mica, IVA e historial de costos (RU-10).',
  ['Los precios incluyen IVA y se desglosan por tasa.', 'El margen se calcula con el costo histórico vigente.'], { ru: 'RU-10' });
s('P', 'Configurar precio general y precio por sucursal', DUE, 'definir el precio general de un producto y, si quiero, un precio propio por sucursal', 'adaptar precios a cada sucursal', {
  ru: 'RU-10', rs: 'RS-RF-37, RS-RF-20', clar: ['04'],
  fp: ['El dueño abre el producto.', 'Captura precio general.', 'Agrega, cambia o quita precios por sucursal.'],
  ca: ['Dado un precio de sucursal, entonces la venta en esa sucursal lo sugiere.', 'Dado que no existe precio de sucursal, entonces se sugiere el general.', 'Dado un precio de sucursal eliminado, entonces vuelve a aplicar el general.'],
  p: 1, sp: 3, r: 'M', bv: 70,
});
s('P', 'Configurar fórmula de precio de mica', DUE, 'configurar el precio base por material y tipo de visión y el precio de cada tratamiento', 'calcular automáticamente el precio de la mica', {
  ru: 'RU-10', rs: 'RS-RF-20', clar: ['02', '12'],
  fp: ['El dueño abre la matriz material × tipo de visión.', 'Captura precios base.', 'Captura precio de tratamientos.'],
  ca: ['Dada una mica con material, tipo de visión y tratamientos, entonces su precio sugerido es base más tratamientos.', 'Dada una combinación sin precio base, entonces la venta pide capturarlo.'],
  p: 1, sp: 5, r: 'A', bv: 65,
});
s('U', 'Configurar tasa de IVA por producto o servicio', DUE, 'asignar la tasa de IVA a cada producto o servicio', 'desglosar el impuesto en los documentos', {
  ru: 'RU-10', rs: 'RS-RF-37', clar: ['03'],
  fp: ['El dueño asigna la tasa al producto o servicio.', 'Guarda.'],
  ca: ['Dado un precio con IVA incluido, entonces el desglose calcula base e impuesto con la tasa del producto.', 'Dado un producto sin tasa, entonces el sistema no permite activarlo para venta.'],
  p: 2, sp: 2, r: 'M', bv: 45,
});
s('C', 'Registrar costo vigente y consultar historial', DUE, 'registrar el costo de un producto y ver su historial', 'calcular el margen con el costo de cada fecha', {
  ru: 'RU-10', rs: 'RS-RF-38',
  fp: ['El dueño captura el nuevo costo.', 'El sistema cierra la vigencia del anterior.', 'El historial muestra costos con fechas.'],
  fa: ['Costo capturado en una compra: se incorpora automáticamente al historial.'],
  ca: ['Dado un nuevo costo, entonces el anterior se conserva con su fecha de vigencia.', 'Dada una venta, entonces su margen usa el costo vigente en su fecha.'],
  p: 2, sp: 3, r: 'M', bv: 45,
});

feat('FT04.3 Catálogos de apoyo', 'Administrar marcas, materiales de armazón, bisagras, materiales de mica y tipos de visión (RS-RF-39).',
  ['Los valores se seleccionan de listas.', 'Los valores se desactivan conservando historial.'], { ru: 'RU-10' });
s('C', 'Crear valor de catálogo de apoyo', DUE, 'agregar marcas, materiales, bisagras o tipos de visión', 'usarlos al capturar productos y recetas', { ru: 'RU-10', rs: 'RS-RF-39', fp: ['El dueño elige el catálogo.', 'Captura el valor.', 'Guarda.'], ca: ['Dado un valor nuevo, entonces aparece en las listas de selección.', 'Dado un valor duplicado en el mismo catálogo, entonces el sistema lo rechaza.'], p: 2, sp: 2, r: 'B', bv: 40 });
s('R', 'Consultar catálogos de apoyo', DUE, 'ver los valores de cada catálogo de apoyo', 'revisar qué opciones están disponibles', { ru: 'RU-10', rs: 'RS-RF-39', fp: ['El dueño abre el catálogo.', 'Ve valores activos e inactivos.'], ca: ['Dado un catálogo, entonces se distinguen valores activos e inactivos.'], p: 3, sp: 1, r: 'B', bv: 20 });
s('U', 'Modificar valor de catálogo de apoyo', DUE, 'corregir el nombre de un valor de catálogo', 'mantener las listas limpias', { ru: 'RU-10', rs: 'RS-RF-39', fp: ['El dueño edita el valor.', 'Guarda.'], ca: ['Dado un cambio de nombre, entonces se refleja en los productos que lo usan.', 'Dada la edición, entonces queda en bitácora.'], p: 3, sp: 1, r: 'B', bv: 15 });
s('D', 'Desactivar valor de catálogo de apoyo', DUE, 'desactivar un valor que ya no uso', 'que no aparezca en capturas nuevas', { ru: 'RU-10', rs: 'RS-RF-39', fp: ['El dueño desactiva el valor.'], ca: ['Dado un valor desactivado, entonces no aparece en listas nuevas y se conserva en registros históricos.'], p: 3, sp: 1, r: 'B', bv: 15 });

feat('FT04.4 Existencias y lotes', 'Consultar existencias y registrar salidas por venta con criterio PEPS (RU-14).',
  ['La existencia es la suma de lotes por sucursal.', 'Las salidas toman el lote más antiguo o el de caducidad más próxima.'], { ru: 'RU-14' });
s('R', 'Consultar existencias por sucursal y lote', USR, 'ver la existencia de cada producto por sucursal y sus lotes', 'saber qué tengo disponible', {
  ru: 'RU-14', rs: 'RS-RF-49',
  fp: ['El usuario abre inventario.', 'Filtra por sucursal, tipo o producto.', 'Abre el detalle de lotes.'],
  ca: ['Dado un producto, entonces su existencia por sucursal es la suma de sus lotes.', 'Dado un lote, entonces muestra compra, laboratorio, cantidad, costo, fecha de entrada y caducidad.'],
  p: 1, sp: 3, r: 'B', bv: 60,
});
s('P', 'Registrar salida de inventario por venta', REC, 'que la venta descuente el producto del lote correcto automáticamente', 'mantener existencias reales', {
  ru: 'RU-14', rs: 'RS-RF-49, RS-RF-53',
  fp: ['Recepción vende un armazón o accesorio.', 'El sistema toma el lote por PEPS o por caducidad más próxima y registra la salida.'],
  fa: ['Sin existencia: el sistema impide la venta salvo la excepción de inventario existente.'],
  ca: ['Dado un producto sin caducidad, entonces la salida toma el lote más antiguo.', 'Dado un producto con caducidad, entonces toma el de vencimiento más próximo.', 'Dada una salida, entonces queda usuario, fecha y documento de origen.'],
  p: 1, sp: 5, r: 'A', bv: 70,
});
s('P', 'Vender inventario existente etiquetado', REC, 'vender una pieza etiquetada que aún no está en el sistema', 'no detener la venta durante la migración del inventario', {
  ru: 'RU-14', rs: 'RS-RF-53',
  fp: ['Recepción vende una pieza sin existencia.', 'Con la excepción activa, el sistema crea una entrada «Inventario existente» con costo vigente.', 'Registra la venta y la salida.'],
  fa: ['Sin costo vigente: el sistema lo solicita.', 'Excepción desactivada: se requiere un ajuste de entrada previo.'],
  ca: ['Dada la excepción activa, entonces se crea la entrada y la salida en la misma operación.', 'Dada la excepción desactivada, entonces el sistema impide la venta sin existencia.'],
  p: 2, sp: 3, r: 'M', bv: 40,
});

feat('FT04.5 Traspasos entre sucursales', 'Enviar y recibir traspasos de mercancía con trazabilidad (RU-14).',
  ['Las piezas en tránsito no cuentan en ninguna sucursal.', 'Lotes y costos se conservan.'], { ru: 'RU-14' });
s('C', 'Crear y enviar traspaso', REC, 'enviar piezas a otra sucursal', 'mover mercancía donde se necesita', {
  ru: 'RU-14', rs: 'RS-RF-50',
  fp: ['Recepción elige sucursal destino y productos.', 'Envía; el sistema retira las piezas y las marca en tránsito conservando lotes y costos.'],
  ca: ['Dado un traspaso enviado, entonces las piezas salen de la existencia de origen y quedan en tránsito.', 'Dada una cantidad mayor a la existencia, entonces el sistema lo impide.'],
  p: 2, sp: 3, r: 'M', bv: 50,
});
s('R', 'Consultar traspasos en tránsito', REC, 'ver los traspasos enviados y por recibir', 'dar seguimiento a la mercancía', { ru: 'RU-14', rs: 'RS-RF-50, RS-RF-54', fp: ['El usuario abre traspasos.', 'Filtra por estado y sucursal.'], ca: ['Dada una sucursal destino, entonces ve los traspasos por recibir.', 'Dado un traspaso, entonces se muestran piezas, lotes, fechas y usuarios.'], p: 2, sp: 2, r: 'B', bv: 35 });
s('U', 'Recibir traspaso', REC, 'confirmar lo recibido de un traspaso', 'ingresar la mercancía a mi sucursal', {
  ru: 'RU-14', rs: 'RS-RF-50', clar: ['35'],
  fp: ['La sucursal destino abre el traspaso.', 'Confirma cantidades recibidas.', 'El sistema ingresa las piezas conservando lote y costo.'],
  fa: ['Llegó incompleto: se registra la diferencia con motivo.'],
  ca: ['Dada la recepción, entonces las piezas ingresan con su lote y costo.', 'Dada una diferencia, entonces se exige motivo.'],
  p: 2, sp: 3, r: 'M', bv: 45,
});

feat('FT04.6 Ajustes, conteos y avisos de inventario', 'Controlar ajustes, inventario inicial, conteos físicos y avisos (RU-15).',
  ['Sólo roles con permiso hacen ajustes.', 'El conteo genera ajustes con motivo «conteo».'], { ru: 'RU-15' });
s('C', 'Registrar inventario inicial', DUE, 'registrar un lote inicial por producto con su costo', 'arrancar el sistema con mi mercancía actual', { ru: 'RU-15', rs: 'RS-RF-51', fp: ['El dueño elige sucursal y producto.', 'Captura cantidad y costo.', 'Guarda; se crea un lote de inventario inicial.'], ca: ['Dado un inventario inicial, entonces se crea un lote con motivo «inventario inicial» y su costo.'], p: 1, sp: 3, r: 'M', bv: 60 });
s('C', 'Registrar ajuste de inventario', DUE, 'registrar ajustes por pérdida, rotura, robo, conteo u otro motivo', 'corregir las existencias', {
  ru: 'RU-15', rs: 'RS-RF-51',
  fp: ['El usuario con permiso elige producto, tipo (entrada/salida) y motivo.', 'Guarda.'],
  fa: ['Entrada: crea lote con costo vigente.', 'Salida: toma lote por PEPS.'],
  ca: ['Dado un usuario sin permiso, entonces no puede registrar ajustes.', 'Dado un ajuste de entrada, entonces crea un lote con costo vigente.', 'Dados los motivos, entonces la lista incluye perdido, roto, robado, inventario inicial, inventario existente, conteo y otro.'],
  p: 2, sp: 3, r: 'M', bv: 45,
});
s('R', 'Consultar historial de movimientos de inventario', DUE, 'ver todos los movimientos de un producto', 'rastrear diferencias', { ru: 'RU-15', rs: 'RS-RNF-07', fp: ['El dueño abre el kardex del producto.', 'Filtra por sucursal, fecha y tipo.'], ca: ['Dado un movimiento, entonces muestra usuario, fecha, tipo, cantidad, lote y documento de origen.'], p: 2, sp: 3, r: 'B', bv: 40 });
s('P', 'Realizar conteo físico', DUE, 'contar total o parcialmente el inventario de una sucursal', 'conciliar el sistema con lo físico', {
  ru: 'RU-15', rs: 'RS-RF-52',
  fp: ['El usuario autorizado inicia un conteo total o parcial.', 'Captura o escanea lo contado.', 'El sistema muestra diferencias.', 'Al confirmar se generan ajustes con motivo «conteo».'],
  ca: ['Dado un conteo, entonces se muestran diferencias contra la existencia esperada.', 'Dado un conteo confirmado, entonces se generan los ajustes con motivo «conteo».'],
  p: 2, sp: 5, r: 'M', bv: 50,
});
s('U', 'Configurar mínimos y días de aviso de caducidad', DUE, 'definir existencia mínima por producto y sucursal y los días de aviso de caducidad', 'anticipar reposiciones', { ru: 'RU-15', rs: 'RS-RF-54', clar: ['40'], fp: ['El dueño captura mínimos por producto y sucursal.', 'Captura N días para caducidad.'], ca: ['Dado un mínimo configurado, entonces se usa para generar avisos de existencia baja.'], p: 3, sp: 2, r: 'B', bv: 30 });
s('R', 'Ver avisos y resumen de inventario', DUE, 'ver avisos de existencia baja, caducidad próxima y traspasos por recibir', 'actuar a tiempo', { ru: 'RU-15', rs: 'RS-RF-54', clar: ['40'], fp: ['El usuario abre el panel de avisos de inventario.'], ca: ['Dada una existencia bajo el mínimo, entonces aparece un aviso.', 'Dado un lote que caduca en N días, entonces aparece un aviso.', 'Dado el resumen, entonces muestra las ventas con entrada automática de inventario existente.'], p: 3, sp: 3, r: 'B', bv: 30 });

// ───────────────────────── ÉPICA 5 ─────────────────────────
epic('EP05 Notificaciones al paciente',
  'Preparar avisos al paciente para que recepción los envíe por WhatsApp (objetivo 5 de la minuta). El envío automático queda fuera de la v1.',
  ['Los avisos se generan por eventos configurables.', 'Se respeta la preferencia del paciente.'],
  { bv: 55, r: 'B' });
feat('FT05.1 Plantillas de mensajes', 'Administrar plantillas predeterminadas con datos del paciente y la operación (RS-RF-56).', ['Cada tipo de aviso tiene una plantilla editable.'], { ru: 'RU-16' });
s('C', 'Crear plantilla de aviso', DUE, 'crear una plantilla con variables del paciente y la operación', 'personalizar los mensajes', { ru: 'RU-16', rs: 'RS-RF-56', fp: ['El dueño elige el tipo de aviso.', 'Redacta el texto insertando variables.', 'Guarda.'], ca: ['Dada una plantilla, entonces las variables se sustituyen con datos reales al generar el aviso.', 'Dada una variable inexistente, entonces el sistema la marca como error.'], p: 3, sp: 2, r: 'B', bv: 25 });
s('R', 'Consultar plantillas', DUE, 'ver las plantillas por tipo de aviso con una vista previa', 'revisar cómo llegará el mensaje', { ru: 'RU-16', rs: 'RS-RF-56', fp: ['El dueño abre plantillas.', 'Ve vista previa con datos de ejemplo.'], ca: ['Dada una plantilla, entonces su vista previa muestra variables sustituidas.'], p: 3, sp: 1, r: 'B', bv: 15 });
s('U', 'Editar plantilla de aviso', DUE, 'editar el texto de una plantilla', 'ajustar el tono de la comunicación', { ru: 'RU-16', rs: 'RS-RF-56', fp: ['El dueño edita.', 'Guarda.'], ca: ['Dada la edición, entonces los avisos nuevos usan el texto actualizado.'], p: 3, sp: 1, r: 'B', bv: 20 });
s('D', 'Restaurar plantilla predeterminada', DUE, 'restaurar una plantilla a su texto predeterminado', 'deshacer cambios no deseados', { ru: 'RU-16', rs: 'RS-RF-56', fp: ['El dueño selecciona «Restaurar».', 'Confirma.'], ca: ['Dada la restauración, entonces la plantilla vuelve al texto predeterminado del alta de óptica.'], p: 4, sp: 1, r: 'B', bv: 10 });
feat('FT05.2 Avisos pendientes', 'Generar, consultar y enviar avisos de cita, revisión, entrega y saldo (RU-16).', ['Los avisos se generan por evento.', 'Recepción marca los avisos como enviados.'], { ru: 'RU-16' });
s('P', 'Generar avisos automáticos', DEV, 'que el sistema genere avisos por pedido recibido, cita del día siguiente, revisión periódica y saldo pendiente', 'que recepción tenga la lista de pendientes', {
  ru: 'RU-16', rs: 'RS-RF-55',
  fp: ['Un proceso programado evalúa los disparadores con la zona horaria de la óptica.', 'Crea los avisos en «Pendiente».'],
  fa: ['Paciente que no quiere avisos: no se genera.'],
  ca: ['Dado un pedido recibido, entonces se genera aviso de entrega.', 'Dada una cita mañana, entonces se genera recordatorio.', 'Dado el plazo desde la última consulta o N días con saldo, entonces se genera el aviso.', 'Dado un paciente sin avisos, entonces no se genera ninguno.'],
  p: 2, sp: 5, r: 'M', bv: 50,
});
s('R', 'Consultar avisos pendientes', REC, 'ver la lista de avisos pendientes por tipo', 'saber a quién contactar hoy', { ru: 'RU-16', rs: 'RS-RF-55', fp: ['Recepción abre pendientes.', 'Filtra por tipo.'], ca: ['Dados avisos pendientes, entonces se listan con paciente, tipo, fecha y teléfono.', 'Dado un aviso enviado, entonces sale de pendientes.'], p: 2, sp: 2, r: 'B', bv: 40 });
s('P', 'Enviar aviso por WhatsApp', REC, 'abrir WhatsApp con el número y mensaje prellenados y marcar el aviso como enviado', 'comunicarme con el paciente sin copiar datos', { ru: 'RU-16', rs: 'RS-RF-56', fp: ['Recepción abre el aviso.', 'El sistema abre WhatsApp con número y mensaje.', 'Recepción envía y marca «Enviado».'], ca: ['Dado un aviso, entonces se abre un enlace de WhatsApp con número y mensaje prellenados.', 'Dado el marcado, entonces se guardan usuario y fecha de envío.'], p: 2, sp: 3, r: 'B', bv: 45 });
s('U', 'Configurar plazos y preferencia de avisos', DUE, 'configurar los plazos de revisión y saldo, y registrar si un paciente no desea avisos', 'respetar la política y la preferencia', { ru: 'RU-16', rs: 'RS-RF-55', fp: ['El dueño configura plazos.', 'Recepción marca la preferencia en la ficha del paciente.'], ca: ['Dado un plazo cambiado, entonces aplica a la siguiente generación.', 'Dado un paciente sin avisos, entonces no se le generan.'], p: 3, sp: 2, r: 'B', bv: 30 });

// ───────────────────────── ÉPICA 6 ─────────────────────────
epic('EP06 Accesos, sucursales y gobernanza de datos',
  'Proteger los datos de cada óptica con controles de acceso, bitácoras y respaldos, y dar al dueño visibilidad de sus sucursales (objetivo 6 de la minuta).',
  ['RLS aísla los datos por óptica.', 'Todo acceso exige 2FA.', 'Todas las operaciones quedan en bitácora.'],
  { bv: 90, r: 'A' });
feat('FT06.1 Roles y permisos', 'Administrar roles predefinidos y personalizados (RS-RF-57).', ['Siempre existe al menos un dueño.', 'El rol dueño no se modifica.'], { ru: 'RU-17' });
s('C', 'Crear rol personalizado', DUE, 'crear un rol con los permisos que elija', 'ajustar los accesos a mi operación', { ru: 'RU-17', rs: 'RS-RF-57', fp: ['El dueño crea el rol.', 'Marca permisos por área.', 'Guarda.'], ca: ['Dado un rol nuevo, entonces puede asignarse a usuarios.', 'Dado un nombre duplicado, entonces el sistema lo rechaza.'], p: 2, sp: 3, r: 'M', bv: 45 });
s('R', 'Consultar roles y permisos', DUE, 'ver la matriz de roles y permisos', 'saber quién puede hacer qué', { ru: 'RU-17', rs: 'RS-RF-57', fp: ['El dueño abre roles.'], ca: ['Dados los roles predefinidos, entonces sus permisos por defecto coinciden con el cuadro F §17.2.'], p: 2, sp: 2, r: 'B', bv: 35 });
s('U', 'Modificar permisos de un rol', DUE, 'ajustar los permisos de optometrista, recepción o roles propios', 'adaptarlos a mi óptica', { ru: 'RU-17', rs: 'RS-RF-57', fp: ['El dueño edita el rol.', 'Guarda; queda en bitácora.'], fa: ['Rol dueño: no editable.'], ca: ['Dado el rol dueño, entonces no puede modificarse.', 'Dado un cambio de permisos, entonces aplica en la siguiente acción del usuario.'], p: 2, sp: 3, r: 'A', bv: 45 });
s('D', 'Eliminar rol personalizado', DUE, 'eliminar un rol que ya no uso', 'mantener ordenada la lista', { ru: 'RU-17', rs: 'RS-RF-57', fp: ['El dueño elimina el rol.'], fa: ['Rol asignado a usuarios: se impide hasta reasignarlos.', 'Rol predefinido o dueño: no se puede eliminar.'], ca: ['Dado un rol asignado, entonces no puede eliminarse.', 'Dado el rol dueño, entonces no puede eliminarse.'], p: 4, sp: 1, r: 'B', bv: 10 });
feat('FT06.2 Usuarios', 'Invitar, activar, modificar y desactivar usuarios con 2FA (RS-RF-58, RS-RF-59, RS-RNF-01).', ['Sólo cuentas invitadas.', '2FA obligatorio.'], { ru: 'RU-17' });
s('C', 'Invitar usuario', DUE, 'invitar a un empleado con nombre, correo, sucursales y roles', 'darle acceso controlado', { ru: 'RU-17', rs: 'RS-RF-59, RS-RNF-01', clar: ['32'], fp: ['El dueño captura datos, sucursales y roles.', 'El sistema crea un acceso invitado y envía enlace de activación.'], fa: ['Enlace caducado: el dueño lo reenvía.'], ca: ['Dada una invitación, entonces se envía un enlace de activación al correo.', 'Dado un correo ya registrado en la óptica, entonces el sistema lo rechaza.', 'Dado el registro abierto, entonces no existe alta sin invitación.'], p: 1, sp: 3, r: 'A', bv: 80 });
s('P', 'Activar cuenta con contraseña y 2FA', USR, 'definir mi contraseña y configurar 2FA desde el enlace de activación', 'acceder de forma segura', { ru: 'RU-17', rs: 'RS-RF-59, RS-RNF-01', fp: ['El usuario abre el enlace.', 'Define contraseña.', 'Configura 2FA.', 'Entra al sistema.'], ca: ['Dado un usuario sin 2FA, entonces no puede entrar al sistema.', 'Dado un enlace caducado, entonces se muestra el mensaje y no permite activar.'], p: 1, sp: 5, r: 'A', bv: 85 });
s('R', 'Consultar usuarios', DUE, 'ver los usuarios con sus sucursales, roles y estado', 'administrar el personal', { ru: 'RU-17', rs: 'RS-RF-58', fp: ['El dueño abre usuarios.'], ca: ['Dado un usuario, entonces se ven sucursales, rol por sucursal y estado (invitado, activo, inactivo).'], p: 2, sp: 2, r: 'B', bv: 35 });
s('U', 'Modificar sucursales y roles de un usuario', DUE, 'cambiar las sucursales y el rol por sucursal de un usuario', 'reflejar cambios de personal', { ru: 'RU-17', rs: 'RS-RF-58', fp: ['El dueño edita las asignaciones.', 'Guarda.'], ca: ['Dado «todas las sucursales», entonces incluye las que se abran después.', 'Dado un rol distinto por sucursal, entonces aplica según la sucursal de trabajo.'], p: 2, sp: 3, r: 'M', bv: 45 });
s('D', 'Desactivar usuario', DUE, 'desactivar a un usuario', 'retirarle el acceso de inmediato', { ru: 'RU-17', rs: 'RS-RF-59', fp: ['El dueño desactiva al usuario.'], ca: ['Dado un usuario desactivado, entonces pierde acceso inmediatamente, incluidas sesiones abiertas.', 'Dado un usuario desactivado, entonces sigue apareciendo como autor de sus registros.', 'Dado el último dueño, entonces no puede desactivarse.'], p: 1, sp: 2, r: 'A', bv: 60 });
s('P', 'Seleccionar sucursal de trabajo', USR, 'elegir en qué sucursal trabajo al entrar', 'operar con el rol y datos de esa sucursal', { ru: 'RU-17', rs: 'RS-RF-58', fp: ['El usuario entra.', 'Si tiene varias sucursales, elige una.', 'Puede cambiarla después.'], ca: ['Dado un usuario con una sucursal, entonces entra directo.', 'Dado un cambio de sucursal, entonces los permisos cambian al rol de esa sucursal.'], p: 1, sp: 2, r: 'M', bv: 55 });
feat('FT06.3 Sucursales y visibilidad', 'Administrar sucursales, compartir pacientes y vista consolidada (RS-RF-60).', ['Cada sucursal tiene prefijo de folios.', 'El dueño ve datos consolidados y por sucursal.'], { ru: 'RU-17' });
s('C', 'Crear sucursal', DUE, 'dar de alta una sucursal con su prefijo de folios', 'operar en una nueva ubicación', { ru: 'RU-17', rs: 'RS-RF-60, RS-RNF-10', fp: ['El dueño captura nombre, dirección y prefijo.', 'Guarda; el sistema crea su caja y series V, R, P, E.'], ca: ['Dada una sucursal nueva, entonces sus folios inician en su propia serie.', 'Dado un prefijo duplicado, entonces el sistema lo rechaza.', 'Dados usuarios con «todas las sucursales», entonces obtienen acceso a la nueva.'], p: 2, sp: 3, r: 'M', bv: 50 });
s('R', 'Consultar sucursales', DUE, 'ver mis sucursales', 'administrarlas', { ru: 'RU-17', rs: 'RS-RF-60', fp: ['El dueño abre sucursales.'], ca: ['Dada la lista, entonces muestra nombre, prefijo y estado.'], p: 3, sp: 1, r: 'B', bv: 20 });
s('U', 'Modificar sucursal', DUE, 'editar los datos de una sucursal', 'mantenerlos actualizados', { ru: 'RU-17', rs: 'RS-RF-60', fp: ['El dueño edita.', 'Guarda.'], ca: ['Dado el prefijo con folios emitidos, entonces no es editable.'], p: 3, sp: 1, r: 'B', bv: 15 });
s('D', 'Desactivar sucursal', DUE, 'desactivar una sucursal cerrada', 'que no admita operaciones nuevas', { ru: 'RU-17', rs: 'RS-RNF-06', fp: ['El dueño desactiva la sucursal.'], fa: ['Caja abierta o traspasos en tránsito: se impide hasta resolverlos.'], ca: ['Dada una sucursal desactivada, entonces conserva su historial y no admite operaciones nuevas.'], p: 4, sp: 2, r: 'M', bv: 10 });
s('U', 'Configurar compartir pacientes entre sucursales', DUE, 'elegir si mis sucursales comparten pacientes', 'permitir atención y abonos en cualquiera de ellas', { ru: 'RU-17', rs: 'RS-RF-60, RS-RNF-02', fp: ['El dueño activa o desactiva «Compartir pacientes».'], ca: ['Dado compartir activo, entonces cualquier sucursal atiende y cobra a sus pacientes.', 'Dado compartir inactivo, entonces cada sucursal ve sólo sus pacientes.'], p: 2, sp: 3, r: 'A', bv: 45 });
s('R', 'Vista consolidada del dueño', DUE, 'ver ventas, caja, inventario y compras consolidados o por sucursal', 'tener visibilidad de todo mi negocio', { ru: 'RU-17', rs: 'RS-RF-60', fp: ['El dueño abre el panel.', 'Alterna entre consolidado y por sucursal.'], ca: ['Dada la vista consolidada, entonces suma todas las sucursales.', 'Dada la vista por sucursal, entonces filtra los mismos indicadores.'], p: 2, sp: 5, r: 'M', bv: 60 });
feat('FT06.4 Seguridad y gobernanza (no funcionales)', 'Aislamiento, confidencialidad, auditoría, folios, conservación y respaldos (RS-RNF-02, 04, 06, 07, 09, 10).',
  ['Pruebas automatizadas de RLS por óptica y rol.', 'Bitácora consultable.'], { ru: 'RU-17', va: 'Architectural' });
s('X', 'Aislar datos por óptica con RLS', DEV, 'aplicar RLS de PostgreSQL por identificador de óptica, rol y sucursal', 'que ninguna óptica vea datos de otra', { ru: 'RU-17', rs: 'RS-RNF-02', fp: ['Cada tabla lleva optica_id.', 'Políticas RLS por óptica, rol y sucursal.', 'Pruebas automatizadas con usuarios de distintas ópticas.'], ca: ['Dado un usuario de la óptica A, cuando consulta cualquier tabla, entonces no obtiene filas de la óptica B.', 'Dada una tabla nueva sin política RLS, entonces la prueba de CI falla.'], p: 1, sp: 8, r: 'A', bv: 100, va: 'Architectural' });
s('X', 'Restringir acceso clínico por permiso', DEV, 'limitar consultas y archivos clínicos a roles con acceso al expediente', 'proteger la confidencialidad clínica', { ru: 'RU-04', rs: 'RS-RNF-04', fp: ['Políticas RLS y de Storage para consultas y archivos.', 'Pruebas con rol recepción.'], ca: ['Dado recepción por defecto, entonces no accede a consultas ni archivos por API ni por URL.'], p: 1, sp: 3, r: 'A', bv: 90, va: 'Architectural' });
s('X', 'Registrar bitácora de auditoría', DEV, 'registrar quién crea, modifica, anula o elimina información en todos los módulos', 'tener trazabilidad completa', { ru: 'RU-17', rs: 'RS-RNF-07', fp: ['Triggers de auditoría por tabla.', 'Guardar usuario, fecha, acción, valores anterior y nuevo.'], ca: ['Dada cualquier modificación, entonces existe un registro en bitácora con usuario, fecha y cambios.', 'Dada la bitácora, entonces no puede modificarse ni borrarse desde la aplicación.'], p: 1, sp: 5, r: 'A', bv: 85, va: 'Architectural' });
s('R', 'Consultar bitácora de la óptica', DUE, 'consultar la bitácora filtrando por usuario, módulo y fecha', 'revisar quién hizo qué', { ru: 'RU-17', rs: 'RS-RNF-07', fp: ['El dueño abre bitácora y filtra.'], ca: ['Dado un filtro, entonces se listan los eventos con usuario, fecha, acción y detalle.'], p: 3, sp: 3, r: 'B', bv: 35 });
s('X', 'Generar folios consecutivos por sucursal y serie', DEV, 'generar folios V, R, P y E consecutivos por sucursal sin edición ni reutilización', 'garantizar la integridad documental', { ru: 'RU-06', rs: 'RS-RNF-10', clar: ['09'], fp: ['Secuencia por sucursal y serie con bloqueo transaccional.'], ca: ['Dadas operaciones concurrentes, entonces no se repiten folios.', 'Dado un documento cancelado, entonces su folio no se reutiliza.', 'Dado un folio, entonces no es editable.'], p: 1, sp: 5, r: 'A', bv: 85, va: 'Architectural' });
s('X', 'Conservar registros clínicos sin borrado', DEV, 'impedir el borrado físico de expedientes, consultas y archivos', 'cumplir con el resguardo del expediente', { ru: 'RU-18', rs: 'RS-RNF-06', clar: ['16'], fp: ['Revocar DELETE en tablas clínicas.', 'Usar anulación lógica.'], ca: ['Dado cualquier rol de la aplicación, entonces no puede borrar físicamente registros clínicos.'], p: 1, sp: 3, r: 'A', bv: 80, va: 'Architectural', tags: ['Cumplimiento'] });
s('X', 'Configurar respaldos de la base de datos', DEV, 'configurar copias de seguridad periódicas y probar su restauración', 'recuperar la información ante incidentes', { ru: 'RU-19', rs: 'RS-RNF-09', clar: ['24'], fp: ['Configurar respaldos en Supabase.', 'Documentar y ensayar restauración.'], ca: ['Dado el plan de respaldo, entonces existe evidencia de una restauración exitosa en un entorno de prueba.'], p: 2, sp: 3, r: 'A', bv: 75, va: 'Architectural' });
feat('FT06.5 Configuración de la óptica', 'Parámetros generales, identidad visual y apariencia (RS-RF-69, RS-RNF-13).', ['El dueño configura logo, colores y parámetros.'], { ru: 'RU-23' });
s('U', 'Configurar parámetros generales de la óptica', DUE, 'configurar costo de consulta, excepción de inventario existente y demás parámetros', 'adaptar el sistema a mi negocio', { ru: 'RU-17', rs: 'RS-RF-14, RS-RF-53', clar: ['23'], fp: ['El dueño abre configuración.', 'Edita parámetros.', 'Guarda.'], ca: ['Dado un nuevo costo de consulta, entonces aplica a consultas nuevas.', 'Dado un usuario sin permiso de configuración, entonces no puede acceder.'], p: 2, sp: 3, r: 'B', bv: 45 });
s('U', 'Configurar identidad visual', DUE, 'subir el logo y elegir los colores de mi óptica', 'identificarla visualmente en la aplicación', { ru: 'RU-23', rs: 'RS-RF-69', clar: ['27'], fp: ['El dueño sube logo.', 'Elige colores.', 'Guarda.'], ca: ['Dado un logo y colores, entonces se aplican en la interfaz y documentos impresos de la óptica.'], p: 4, sp: 3, r: 'B', bv: 20 });
s('X', 'Soportar modo claro y oscuro', DEV, 'ofrecer modo claro y oscuro en la interfaz', 'mejorar la comodidad de uso', { ru: 'RU-23', rs: 'RS-RNF-13', clar: ['27'], fp: ['Tokens de color para ambos temas.', 'Selector de tema.'], ca: ['Dado el modo oscuro, entonces todas las pantallas cumplen contraste legible.'], p: 4, sp: 3, r: 'B', bv: 15, va: 'Architectural' });

// ───────────────────────── ÉPICA 7 ─────────────────────────
epic('EP07 Administración de la plataforma SaaS',
  'Administrar el alta, las suscripciones y el estado de las ópticas desde el panel de la plataforma (objetivo 7 de la minuta).',
  ['El panel está separado de la aplicación de la óptica.', 'El administrador no accede a datos de las ópticas.', 'Todas sus acciones quedan en bitácora.'],
  { bv: 75, r: 'M' });
feat('FT07.1 Ópticas', 'Alta, consulta, edición y cambio de estado de ópticas (RS-RF-62, RS-RF-64).', ['El alta crea óptica, matriz, configuración, roles, plantillas y suscripción en una operación.'], { ru: 'RU-19, RU-20' });
s('C', 'Dar de alta una óptica', ADM, 'registrar una óptica con sus datos, matriz, zona horaria y plan', 'habilitar el servicio', { ru: 'RU-19', rs: 'RS-RF-62', fp: ['El administrador captura nombre comercial, razón social, contacto, matriz y prefijo, zona horaria y plan.', 'Guarda; el sistema crea todo en una transacción.'], fa: ['Error en cualquier paso: se revierte todo.'], ca: ['Dada el alta, entonces se crean óptica, matriz, configuración, roles con permisos iniciales, plantillas y suscripción.', 'Dado un fallo intermedio, entonces no queda ningún registro parcial.', 'Dada la zona horaria, entonces cortes, avisos y reportes la usan.'], p: 1, sp: 8, r: 'A', bv: 90 });
s('R', 'Consultar ópticas', ADM, 'ver las ópticas con su estado, plan y vencimiento', 'administrar la cartera', { ru: 'RU-20', rs: 'RS-RF-64, RS-RF-65', fp: ['El administrador abre el listado y filtra.'], ca: ['Dada la lista, entonces muestra estado, plan, fecha pagada y vencimiento.', 'Dada una óptica, entonces el administrador no ve sus datos operativos.'], p: 2, sp: 2, r: 'B', bv: 45 });
s('U', 'Modificar datos de una óptica', ADM, 'editar los datos comerciales y de contacto de una óptica', 'mantenerlos actualizados', { ru: 'RU-19', rs: 'RS-RNF-08', fp: ['El administrador edita.', 'Guarda; queda en bitácora de plataforma.'], ca: ['Dada la edición, entonces la bitácora registra quién, cuándo y qué cambió.'], p: 3, sp: 2, r: 'B', bv: 25 });
s('P', 'Cambiar estado de una óptica', ADM, 'activar, suspender, reactivar o cancelar una óptica con motivo', 'controlar la vigencia del servicio', { ru: 'RU-20', rs: 'RS-RF-64', clar: ['16', '28'], fp: ['El administrador elige el nuevo estado y captura motivo.'], fa: ['Suspendida: sólo consulta.', 'Cancelada: sin acceso de usuarios.', 'Reactivar suspendida: operación normal.'], ca: ['Dada una óptica suspendida, entonces sus usuarios pueden consultar pero no crear operaciones.', 'Dada una óptica cancelada, entonces sus usuarios no pueden entrar.', 'Dado el cambio sin motivo, entonces el sistema lo impide.'], p: 1, sp: 5, r: 'A', bv: 70 });
feat('FT07.2 Acceso del dueño', 'Activación y recuperación del acceso del dueño (RS-RF-63).', ['El administrador nunca conoce la contraseña.'], { ru: 'RU-19' });
s('C', 'Crear acceso del dueño', ADM, 'registrar nombre y correo del dueño y enviarle la activación', 'que configure su contraseña y 2FA', { ru: 'RU-19', rs: 'RS-RF-63, RS-RNF-01', fp: ['El administrador captura nombre y correo.', 'El sistema crea el acceso dueño y envía el enlace.'], ca: ['Dado el envío, entonces el dueño define su contraseña y 2FA sin intervención del administrador.'], p: 1, sp: 3, r: 'A', bv: 80 });
s('P', 'Reenviar activación o recuperación del dueño', ADM, 'reenviar el correo de activación o recuperación al dueño', 'ayudarle a recuperar el acceso', { ru: 'RU-19', rs: 'RS-RF-63, RS-RNF-08', clar: ['32'], fp: ['El administrador selecciona «Reenviar».'], ca: ['Dado el reenvío, entonces se registra en la bitácora de plataforma.', 'Dado el enlace anterior, entonces queda invalidado.'], p: 2, sp: 2, r: 'M', bv: 45 });
feat('FT07.3 Planes, suscripciones y pagos', 'Catálogo de planes, suscripciones y pagos manuales del servicio (RS-RF-65, RS-RF-66).', ['El pago extiende la fecha pagada.', 'La suspensión la decide el administrador.'], { ru: 'RU-20' });
s('C', 'Crear plan', ADM, 'crear un plan con nombre y precio', 'ofrecerlo a las ópticas', { ru: 'RU-20', rs: 'RS-RF-65', clar: ['29'], fp: ['El administrador captura nombre y precio.'], ca: ['Dado un plan nuevo, entonces está disponible en el alta de ópticas.'], p: 2, sp: 1, r: 'B', bv: 35 });
s('R', 'Consultar planes', ADM, 'ver los planes y cuántas ópticas los usan', 'gestionar la oferta', { ru: 'RU-20', rs: 'RS-RF-65', fp: ['El administrador abre planes.'], ca: ['Dado un plan, entonces muestra precio y número de suscripciones.'], p: 3, sp: 1, r: 'B', bv: 15 });
s('U', 'Modificar plan', ADM, 'cambiar nombre o precio de un plan', 'actualizar la oferta', { ru: 'RU-20', rs: 'RS-RF-65', fp: ['El administrador edita.'], ca: ['Dado un nuevo precio, entonces no cambia el precio de suscripciones existentes.'], p: 3, sp: 1, r: 'B', bv: 15 });
s('D', 'Desactivar plan', ADM, 'desactivar un plan que ya no se ofrece', 'que no se asigne a ópticas nuevas', { ru: 'RU-20', rs: 'RS-RF-65', fp: ['El administrador desactiva el plan.'], ca: ['Dado un plan desactivado, entonces no aparece en altas y las suscripciones vigentes se conservan.'], p: 4, sp: 1, r: 'B', bv: 10 });
s('R', 'Consultar suscripciones próximas a vencer y vencidas', ADM, 'ver las suscripciones próximas a vencer y vencidas', 'dar seguimiento al cobro', { ru: 'RU-20', rs: 'RS-RF-65', clar: ['32'], fp: ['El administrador abre el tablero de vencimientos.'], ca: ['Dada una suscripción dentro del umbral, entonces aparece como próxima a vencer.', 'Dada una suscripción vencida, entonces no se suspende automáticamente.'], p: 2, sp: 2, r: 'M', bv: 40 });
s('C', 'Registrar pago de servicio', ADM, 'registrar manualmente un pago de suscripción', 'extender la vigencia de la óptica', { ru: 'RU-20', rs: 'RS-RF-66', clar: ['29'], fp: ['El administrador captura fecha, monto, forma de pago, referencia y periodo.', 'El sistema extiende la fecha pagada.'], ca: ['Dado un pago, entonces la fecha pagada se extiende por el periodo cubierto.', 'Dado el registro, entonces queda en bitácora de plataforma.'], p: 2, sp: 3, r: 'M', bv: 50 });
s('D', 'Cancelar pago de servicio erróneo', ADM, 'cancelar un pago capturado por error', 'corregir la vigencia sin perder el registro', { ru: 'RU-20', rs: 'RS-RF-66', fp: ['El administrador cancela el pago con motivo.'], ca: ['Dado un pago cancelado, entonces se conserva con motivo y la fecha pagada se recalcula.'], p: 3, sp: 2, r: 'M', bv: 25 });
feat('FT07.4 Seguridad del panel y bitácora de plataforma', 'Separar el panel de la aplicación y auditar las acciones del administrador (RS-RNF-03, RS-RNF-08).', ['El administrador no tiene acceso técnico a datos de ópticas.'], { ru: 'RU-19', va: 'Architectural' });
s('X', 'Separar panel de plataforma de la aplicación de la óptica', DEV, 'separar el panel administrativo con autenticación y permisos propios', 'que el administrador no acceda a datos de ópticas', { ru: 'RU-19', rs: 'RS-RNF-03', fp: ['Aplicación/rutas separadas.', 'Rol de plataforma sin políticas RLS sobre tablas de ópticas.'], ca: ['Dado el rol administrador, cuando consulta tablas operativas, entonces no obtiene filas.'], p: 1, sp: 5, r: 'A', bv: 80, va: 'Architectural' });
s('R', 'Consultar bitácora de plataforma', ADM, 'ver la bitácora de mis acciones y las de otros administradores', 'tener trazabilidad del soporte', { ru: 'RU-20', rs: 'RS-RNF-08', fp: ['El administrador abre la bitácora y filtra.'], ca: ['Dada cada acción de alta, estado, plan, pago o reenvío, entonces aparece quién, cuándo y qué cambió.'], p: 3, sp: 2, r: 'B', bv: 30 });
feat('FT07.5 Exportación al terminar el servicio', 'Exportar los datos de una óptica que deja el servicio (RU-24, RS-RF-70).', ['Flujo y formato pendientes de definir.'], { ru: 'RU-24' });
s('P', 'Exportar datos de la óptica al dar de baja', DUE, 'obtener los datos de mi óptica al dejar el servicio', 'disponer de la información de mi negocio', { ru: 'RU-24', rs: 'RS-RF-70', clar: ['28', '16'], fp: ['Se solicita la exportación.', 'El sistema genera un archivo con los datos de la óptica.', 'Se entrega de forma segura.'], ca: ['Dada la exportación, entonces incluye pacientes, expedientes, ventas, inventario y compras de la óptica.', 'Dada la exportación, entonces sólo contiene datos de esa óptica.'], p: 4, sp: 8, r: 'A', bv: 30, tags: ['Alcance-por-confirmar'] });

// ───────────────────────── ÉPICA 8 ─────────────────────────
epic('EP08 Migración, reportes y base técnica',
  'Importación desde Excel, reportes de operación, gastos y la base técnica SaaS responsiva. Alcance v1 por confirmar en migración y reportes.',
  ['La arquitectura cumple RS-RNF-11.', 'La interfaz es usable en celular y tableta.'],
  { bv: 60, r: 'M' });
feat('FT08.1 Migración desde Excel', 'Importar datos existentes con ayuda en el mapeo de columnas (RU-21, RS-RF-67).', ['Entidades y validaciones pendientes CLAR-26.'], { ru: 'RU-21' });
s('C', 'Cargar archivo de Excel', USR, 'subir un archivo de Excel con mis datos actuales', 'incorporarlos al sistema', { ru: 'RU-21', rs: 'RS-RF-67', clar: ['26'], fp: ['El usuario elige la entidad a importar.', 'Sube el archivo.'], ca: ['Dado un archivo .xlsx válido, entonces el sistema lee sus hojas y columnas.', 'Dado un formato no soportado, entonces se rechaza.'], p: 3, sp: 3, r: 'M', bv: 40, tags: ['Alcance-por-confirmar'] });
s('U', 'Mapear columnas con campos del sistema', USR, 'relacionar las columnas del Excel con los campos del sistema con sugerencias', 'importar sin reformatear el archivo', { ru: 'RU-21', rs: 'RS-RF-67', clar: ['26', '09'], fp: ['El sistema sugiere el mapeo por nombre.', 'El usuario ajusta.'], ca: ['Dadas columnas con nombres similares, entonces el sistema sugiere el campo.', 'Dado un campo obligatorio sin mapear, entonces no se permite continuar.'], p: 3, sp: 5, r: 'M', bv: 40, tags: ['Alcance-por-confirmar'] });
s('R', 'Previsualizar y validar la importación', USR, 'ver una vista previa con errores antes de importar', 'corregir antes de cargar', { ru: 'RU-21', rs: 'RS-RF-67', clar: ['26'], fp: ['El sistema valida filas.', 'Muestra válidas, con error y posibles duplicados.'], ca: ['Dada una fila inválida, entonces se muestra el motivo.', 'Dado un posible duplicado, entonces se señala.'], p: 3, sp: 3, r: 'M', bv: 35, tags: ['Alcance-por-confirmar'] });
s('P', 'Confirmar importación', USR, 'confirmar la importación de las filas válidas', 'tener mis datos en el sistema', { ru: 'RU-21', rs: 'RS-RF-67', clar: ['26'], fp: ['El usuario confirma.', 'El sistema importa y entrega un resumen.'], ca: ['Dada la confirmación, entonces se importan sólo filas válidas y se registra en bitácora.', 'Dado el resumen, entonces muestra importadas y rechazadas.'], p: 3, sp: 3, r: 'M', bv: 35, tags: ['Alcance-por-confirmar'] });
feat('FT08.2 Reportes y gastos', 'Reportes de ventas, compras y gastos, y registro de gastos operativos (RU-22, RS-RF-68, RS-RF-71).', ['Contenido de reportes pendiente CLAR-25.'], { ru: 'RU-22' });
s('R', 'Reporte de ventas', USR, 'consultar ventas por periodo, sucursal y concepto', 'revisar el desempeño comercial', { ru: 'RU-22', rs: 'RS-RF-68', clar: ['25'], fp: ['El usuario elige periodo y filtros.', 'El sistema muestra totales y detalle exportable.'], ca: ['Dado un periodo, entonces los totales coinciden con las ventas no canceladas del periodo en la zona horaria de la óptica.'], p: 3, sp: 5, r: 'M', bv: 40, tags: ['Alcance-por-confirmar'] });
s('R', 'Reporte de compras', USR, 'consultar compras por periodo, laboratorio y sucursal', 'revisar lo invertido en mercancía', { ru: 'RU-22', rs: 'RS-RF-68', clar: ['25'], fp: ['El usuario elige periodo y filtros.'], ca: ['Dado un periodo, entonces los totales coinciden con las compras no canceladas.'], p: 3, sp: 3, r: 'M', bv: 30, tags: ['Alcance-por-confirmar'] });
s('C', 'Registrar gasto operativo por sucursal', USR, 'registrar gastos operativos de una sucursal', 'alimentar el reporte de gastos', { ru: 'RU-22', rs: 'RS-RF-71', clar: ['38'], fp: ['El usuario captura sucursal, concepto, monto y fecha.'], ca: ['Dado un gasto, entonces se registra en la sucursal.', 'Dado un gasto menor de caja, entonces se registra como movimiento de caja (v1).'], p: 4, sp: 3, r: 'M', bv: 20, tags: ['Alcance-por-confirmar'] });
s('R', 'Reporte de gastos', USR, 'consultar gastos por periodo y sucursal', 'controlar los egresos', { ru: 'RU-22', rs: 'RS-RF-68, RS-RF-71', clar: ['25', '38'], fp: ['El usuario elige periodo y filtros.'], ca: ['Dado un periodo, entonces incluye gastos operativos y gastos menores de caja.'], p: 4, sp: 3, r: 'M', bv: 20, tags: ['Alcance-por-confirmar'] });
feat('FT08.3 Arquitectura y plataforma técnica', 'Base técnica SaaS: React + Vite, Supabase, Cloudflare, CI/CD y responsividad (RS-RNF-11, RS-RNF-12).', ['Entornos de desarrollo, pruebas y producción operativos.'], { ru: '—', va: 'Architectural' });
s('X', 'Configurar proyecto React + Vite', DEV, 'crear la SPA base con ruteo, autenticación y estructura de módulos', 'iniciar el desarrollo', { rs: 'RS-RNF-11', fp: ['Inicializar proyecto.', 'Configurar ruteo, cliente Supabase, lint y pruebas.'], ca: ['Dado el repositorio, entonces la SPA compila y se despliega en un entorno de pruebas.'], p: 1, sp: 3, r: 'B', bv: 70, va: 'Architectural' });
s('X', 'Configurar Supabase (BD, Auth, Storage, Functions)', DEV, 'configurar PostgreSQL, autenticación con 2FA, almacenamiento y funciones', 'tener el backend listo', { rs: 'RS-RNF-11, RS-RNF-01', fp: ['Crear proyectos por entorno.', 'Configurar Auth con MFA, buckets y migraciones.'], ca: ['Dadas las migraciones, entonces se aplican de forma reproducible en cada entorno.', 'Dado Auth, entonces MFA es obligatorio.'], p: 1, sp: 5, r: 'M', bv: 75, va: 'Architectural' });
s('X', 'Configurar Cloudflare (hosting, DNS y seguridad)', DEV, 'publicar la SPA en Cloudflare con DNS y seguridad perimetral', 'servir la aplicación de forma segura', { rs: 'RS-RNF-11', fp: ['Configurar Pages, DNS, TLS y WAF.'], ca: ['Dado el dominio, entonces la aplicación se sirve por HTTPS con reglas de seguridad activas.'], p: 1, sp: 3, r: 'M', bv: 60, va: 'Architectural' });
s('X', 'Configurar CI/CD', DEV, 'automatizar pruebas, migraciones y despliegues', 'entregar cambios con calidad', { rs: 'RS-RNF-11', fp: ['Pipeline con lint, pruebas unitarias, pruebas RLS y despliegue.'], ca: ['Dado un cambio en main, entonces se ejecutan pruebas y, si pasan, se despliega a pruebas.'], p: 2, sp: 5, r: 'M', bv: 55, va: 'Architectural' });
s('X', 'Diseño responsivo en celular y tableta', DEV, 'asegurar que las pantallas funcionen en celular y tableta', 'que el personal opere desde cualquier dispositivo', { rs: 'RS-RNF-12', clar: ['37'], fp: ['Definir puntos de quiebre.', 'Probar pantallas críticas en dispositivos objetivo.'], ca: ['Dadas las pantallas de agenda, venta, caja y consulta, entonces son operables en 360 px y 768 px de ancho sin desplazamiento horizontal.'], p: 2, sp: 5, r: 'M', bv: 50, va: 'Architectural' });

// ───────────────────────── Generación del CSV ─────────────────────────
const esc = v => {
  const str = v == null ? '' : String(v);
  return /[",\r\n]/.test(str) ? '"' + str.replace(/"/g, '""') + '"' : str;
};
const li = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
const ol = a => '<ol>' + a.map(x => `<li>${x}</li>`).join('') + '</ol>';
const clarList = c => li(c.map(k => `CLAR-${k}: ${CLAR[k]}`));

const COLS = ['ID', 'Work Item Type', 'Title 1', 'Title 2', 'Title 3', 'Title 4', 'Description', 'Acceptance Criteria', 'Priority', 'Story Points', 'Business Value', 'Value Area', 'Risk', 'Activity', 'Remaining Work', 'Tags'];
const rows = [];
const row = o => rows.push(COLS.map(c => esc(o[c])));

const DOD = 'Código revisado, pruebas de criterios de aceptación aprobadas, políticas RLS verificadas, bitácora registrada, sin errores en celular y escritorio, y documentación actualizada.';
const counts = { Epic: 0, Feature: 0, 'User Story': 0, Task: 0 };

// Azure exige Priority en todos los niveles: la feature toma la más alta de sus historias y la épica la de sus features
for (const e of epics) {
  for (const f of e.features) f.p = Math.min(...f.stories.map(st => st.p));
  e.p = Math.min(...e.features.map(f => f.p));
}

for (const e of epics) {
  counts.Epic++;
  row({ 'Work Item Type': 'Epic', 'Title 1': e.t, Description: `<p>${e.d}</p>`, 'Acceptance Criteria': li(e.ca), Priority: e.p, 'Business Value': e.o.bv, 'Value Area': 'Business', Risk: RISK[e.o.r], Tags: 'Épica; v1' });
  for (const f of e.features) {
    counts.Feature++;
    row({ 'Work Item Type': 'Feature', 'Title 2': f.t, Description: `<p>${f.d}</p><p><b>Trazabilidad:</b> ${f.o.ru}</p><p><b>Definición de terminado:</b> ${DOD}</p>`, 'Acceptance Criteria': li(f.ca), Priority: f.p, 'Value Area': f.o.va || 'Business', Tags: [f.t.split(' ')[0], f.o.ru].join('; ') });
    for (const st of f.stories) {
      counts['User Story']++;
      const clar = st.clar || [];
      let d = `<p><b>Historia:</b> Como ${st.rol}, quiero ${st.quiero}, para ${st.para}.</p>`;
      d += `<p><b>Trazabilidad:</b> ${[st.ru, st.rs].filter(Boolean).join(' · ')}</p>`;
      d += `<p><b>Flujo principal:</b></p>${ol(st.fp)}`;
      if (st.fa) d += `<p><b>Flujos alternos y de excepción:</b></p>${li(st.fa)}`;
      if (st.rn) d += `<p><b>Reglas de negocio:</b></p>${li(st.rn)}`;
      if (clar.length) d += `<p><b>Pendientes de clarificación (bloquean el cierre):</b></p>${clarList(clar)}`;
      d += `<p><b>Tipo:</b> ${KIND_TAG[st.k]} · <b>Rol principal:</b> ${st.rol}</p>`;
      const tags = [KIND_TAG[st.k], f.t.split(' ')[0], ...(st.ru ? st.ru.split(/,\s*/) : []), ...(st.rs ? st.rs.split(/,\s*/) : []), ...clar.map(k => 'CLAR-' + k), ...(clar.length ? ['Pendiente-CLAR'] : []), ...(st.tags || [])];
      row({ 'Work Item Type': 'User Story', 'Title 3': st.t, Description: d, 'Acceptance Criteria': li(st.ca), Priority: st.p, 'Story Points': st.sp, 'Business Value': st.bv, 'Value Area': st.va || f.o.va || 'Business', Risk: RISK[st.r], Tags: [...new Set(tags)].join('; ') });
      const hours = st.sp * 6;
      for (const [pref, act, frac] of TASKS[st.k]) {
        counts.Task++;
        row({ 'Work Item Type': 'Task', 'Title 4': `${pref} — ${st.t}`, Description: `<p>${pref} para la historia «${st.t}» (${st.rs || st.ru}).</p>`, Activity: act, 'Remaining Work': Math.max(1, Math.round(hours * frac)), Priority: st.p, Tags: f.t.split(' ')[0] });
      }
    }
  }
}

const out = path.join(__dirname, '07_backlog_azure_boards.csv');
fs.writeFileSync(out, '﻿' + [COLS.join(','), ...rows.map(r => r.join(','))].join('\r\n') + '\r\n', 'utf8');
console.log(out, counts, 'total', rows.length);

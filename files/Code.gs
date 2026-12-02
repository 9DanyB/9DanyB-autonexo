/* AUTONEXO - Control vehicular (versión corregida) */
const CFG = { HOJA_VEHICULOS:"Hoja 2", HOJA_HISTORIAL:"Historial_Mantenimiento", CARPETA_DRIVE:"Mi_Garaje_Documentos", MAX_FILE_BYTES:10*1024*1024 };
const VEHICLE_HEADERS = ["ID","Vehiculo","Detalle","Odometro","Prox_Servicio_Km","Presupuesto_Anual","Gastado_Actual","SOAT_Vence","RevTec_Vence","PIN_Tarjeta","Info_Tarjeta","Prox_Tarea","Prox_Fecha","URL_Tarjeta","URL_SOAT","URL_RevTec","Pauta_JSON"];
const HISTORY_HEADERS = ["Registro_ID","Vehiculo_ID","Vehiculo","Fecha","Odometro","Tipo","Trabajo","Taller","Costo","Observaciones","Comprobante_URL"];
const K5="Cada 5,000 km / 6 meses", K10="Cada 10,000 km / 12 meses";
const PAUTA_MAZDA_OFICIAL = [
{regla:"CADA_5K",km:K5,categoria:"CAMBIO",accion:"Aceite de motor (SAE 5W-30 / 10W-30 API SM o 0W-20 Skyactiv)."},
{regla:"CADA_5K",km:K5,categoria:"CAMBIO",accion:"Filtro de aceite de motor original."},
{regla:"CADA_5K",km:K5,categoria:"CAMBIO",accion:"Arandela de tapón de cárter."},
{regla:"CADA_10K",km:K10,categoria:"CAMBIO",accion:"Filtro de aire de motor."},
{regla:"CADA_20K",km:"Cada 20,000 km / 24 meses",categoria:"CAMBIO",accion:"Filtro de aire de cabina (aire acondicionado)."},
{regla:"CADA_20K",km:"Cada 20,000 km / 24 meses",categoria:"CAMBIO",accion:"Filtro de combustible (según corresponda al modelo)."},
{regla:"CADA_30K",km:"Cada 30,000 km / 36 meses",categoria:"CAMBIO",accion:"Líquido de frenos / embrague (DOT 4)."},
{regla:"CADA_40K",km:"Cada 40,000 km / 48 meses",categoria:"CAMBIO",accion:"Inspección / Cambio de aceite de transmisión (ATF FZ según modelo)."},
{regla:"CADA_50K",km:"Cada 50,000 km / 60 meses",categoria:"CAMBIO",accion:"Correa de accesorios."},
{regla:"CADA_70K",km:"Cada 70,000 km / 84 meses",categoria:"CAMBIO",accion:"Bujías de encendido (motor a gasolina)."},
{regla:"CADA_5K",km:K5,categoria:"APLICACION",accion:"Solvente para limpieza de frenos."},
{regla:"CADA_5K",km:K5,categoria:"APLICACION",accion:"Champú limpiador de parabrisas (agua desmineralizada)."},
{regla:"CADA_10K",km:K10,categoria:"APLICACION",accion:"Líquido limpia-inyectores (frasco)."},
{regla:"CADA_5K",km:K5,categoria:"OPERACION",accion:"Limpieza y regulación de frenos + regular freno de estacionamiento."},
{regla:"CADA_5K",km:K5,categoria:"OPERACION",accion:"Lubricar bisagras de cada puerta y nivelar/alinear luces principales."},
{regla:"CADA_5K",km:K5,categoria:"OPERACION",accion:"Ajuste de ruedas al torque especificado por fábrica."},
{regla:"IMPAR_5K",km:"Cada 10,000 km (5k, 15k, 25k...)",categoria:"OPERACION",accion:"Rotación de neumáticos."},
{regla:"CADA_10K",km:K10,categoria:"OPERACION",accion:"Limpiar inyectores conectando aditivo líquido al sistema."},
{regla:"CADA_10K",km:K10,categoria:"OPERACION",accion:"Limpieza de válvula y ductos de sistema EGR (si corresponde)."},
{regla:"CADA_5K",km:K5,categoria:"INSPECCION",accion:"Seguros de puertas, luces de tablero, luces interiores y exteriores."},
{regla:"CADA_5K",km:K5,categoria:"INSPECCION",accion:"Juego libre de pedal de freno (y embrague si corresponde)."},
{regla:"CADA_5K",km:K5,categoria:"INSPECCION",accion:"Líneas y mangueras de freno, dirección y articulaciones."},
{regla:"CADA_5K",km:K5,categoria:"INSPECCION",accion:"Suspensión delantera y trasera: rótulas, bocinas, guardapolvos y cojinetes."},
{regla:"CADA_5K",km:K5,categoria:"INSPECCION",accion:"Presión y estado de neumáticos + bornes de batería y nivel de electrólito."},
{regla:"CADA_5K",km:K5,categoria:"INSPECCION",accion:"Niveles de refrigerante, aceite de dirección y transmisión."},
{regla:"IMPAR_5K",km:"Cada 10,000 km (5k, 15k, 25k...)",categoria:"INSPECCION",accion:"Inspección de filtro de aire de motor."},
{regla:"IMPAR_10K",km:"Cada 20,000 km (10k, 30k, 50k...)",categoria:"INSPECCION",accion:"Inspección de filtro de aire de cabina."}
];
const LUBRICANTES_MAZDA = [
{componente:"Motor a Gasolina",especificacion:"SAE 5W-30 / 10W-30 / 5W-40 / 10W-40 (API SM) • 0W-20 Skyactiv-G"},
{componente:"Motor Diésel",especificacion:"SAE 10W-30 / 10W-40 / 15W-40 (API > CH-4)"},
{componente:"Transmisión Automática",especificacion:"ATF FZ genuino MAZDA / ATF JWS3309 / ATF M-V (según modelo)"},
{componente:"Transmisión Mecánica",especificacion:"SAE 75W-80 (API GL-4) / SAE 80W-90 (API GL-5) / BOT350-M3"},
{componente:"Diferencial Delantero / Trasero",especificacion:"SAE 75W-90 (API GL-5) / SAE 80W-90 (API GL-5)"},
{componente:"Caja de Transferencia",especificacion:"SAE 80W-90 (API GL-5) / MERCON LV (BT-50) / SAE 75W-140 (CX-9)"},
{componente:"Sistema de Frenos y Embrague",especificacion:"DOT 4"},
{componente:"Dirección Hidráulica",especificacion:"ATF 220 DEXTRON III"},
{componente:"Engrase de Rodajes / Crucetas",especificacion:"Grasa en base a litio"},
{componente:"Refrigerante de Motor",especificacion:"Certificado libre de boricato y silicato (Mazda FL-22)"},
{componente:"Agua Desmineralizada",especificacion:"Para relleno de sistema de refrigeración y lavaparabrisas"}
];
const PUNTOS_CRITICOS = [
"Verificar nivel de aceite en superficie plana sin superar la marca MAX y confirmar arandela nueva en tapón.",
"Lubricar pines deslizantes de mordazas de freno y medir espesor restante de pastillas en milímetros.",
"Medir corriente de arranque en frío (CCA) de batería y carga de alternador.",
"Revisar desgaste interno de neumáticos traseros y calibrar presión en frío según etiqueta de puerta.",
"Escanear códigos pendientes OBD-II y reiniciar indicador de mantenimiento en pantalla."
];
function calcularSiguiente5000_(km){const n=Math.max(0,Number(km)||0);return (Math.floor(n/5000)+1)*5000;}
const kmTxt_=n=>Number(n).toLocaleString("es-PE");

function doGet(){
  return HtmlService.createHtmlOutputFromFile("Index").setTitle("AutoNexo | Tu vehículo bajo control")
    .addMetaTag("viewport","width=device-width, initial-scale=1");
}

/* SHEETS */
function getSpreadsheet_(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  if(!ss) throw new Error("No se encontró Google Sheets. Abre Apps Script desde Extensiones > Apps Script.");
  return ss;
}
function getVehicleSheet_(){
  const ss=getSpreadsheet_();
  let sh=ss.getSheetByName(CFG.HOJA_VEHICULOS);
  const isNew=!sh;
  if(!sh) sh=ss.insertSheet(CFG.HOJA_VEHICULOS);
  if(sh.getLastRow()===0){
    sh.getRange(1,1,1,VEHICLE_HEADERS.length).setValues([VEHICLE_HEADERS]).setFontWeight("bold").setBackground("#dceeff");
    sh.setFrozenRows(1);
  }
  if(isNew && sh.getLastRow()===1){
    sh.appendRow(["V1","Mazda CX-30","2024 • 2.0L Skyactiv-G • Polymetal Gray",18450,20000,3000,1250,"20/05/2027","15/08/2027","","Tarjeta de Identificación Vehicular • Mazda CX-30","Mantenimiento 20,000 km","","","","",""]);
  }
  hideDataSheetIfPossible_(sh);
  return sh;
}
function getHistorySheet_(){
  const ss=getSpreadsheet_();
  let sh=ss.getSheetByName(CFG.HOJA_HISTORIAL);
  if(!sh) sh=ss.insertSheet(CFG.HOJA_HISTORIAL);
  if(sh.getLastRow()===0){
    sh.getRange(1,1,1,HISTORY_HEADERS.length).setValues([HISTORY_HEADERS]).setFontWeight("bold").setBackground("#d9f5eb");
    sh.setFrozenRows(1);
  }
  hideDataSheetIfPossible_(sh);
  return sh;
}
function hideDataSheetIfPossible_(s){
  const vis=getSpreadsheet_().getSheets().filter(x=>!x.isSheetHidden());
  if(vis.length>1 && !s.isSheetHidden()) s.hideSheet();
}

/* FECHAS Y CALENDAR */
function normalizarFecha_(valor){
  if(valor===null||valor===undefined||valor==="") return "";
  if(valor instanceof Date && !isNaN(valor.getTime())) return Utilities.formatDate(valor,Session.getScriptTimeZone(),"dd/MM/yyyy");
  const s=String(valor).trim();
  let dia,mes,anio,m;
  if((m=s.match(/^(\d{4})-(\d{2})-(\d{2})$/))){anio=+m[1];mes=+m[2];dia=+m[3];}
  else if((m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/))){dia=+m[1];mes=+m[2];anio=+m[3];}
  else throw new Error("Fecha inválida. Selecciona una fecha del calendario.");
  const d=new Date(anio,mes-1,dia);
  if(d.getFullYear()!==anio||d.getMonth()!==mes-1||d.getDate()!==dia) throw new Error("La fecha no existe.");
  return String(dia).padStart(2,"0")+"/"+String(mes).padStart(2,"0")+"/"+anio;
}
function fechaDMYToDate_(t){
  const n=normalizarFecha_(t); if(!n) return null;
  const p=n.split("/"); return new Date(+p[2],+p[1]-1,+p[0]);
}
function fechaSegura_(t){try{return fechaDMYToDate_(t);}catch(e){return null;}}
function formatearFecha(v){
  if(v===null||v===undefined||v==="") return "Sin fecha";
  try{return normalizarFecha_(v);}catch(e){return String(v);}
}
function fechaMasMeses_(f,meses){
  const dia=f.getDate();
  const r=new Date(f.getFullYear(),f.getMonth()+meses,1);
  const ult=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();
  r.setDate(Math.min(dia,ult)); return r;
}
function crearEventoTodoElDia_(titulo,fecha,desc){
  if(!fecha||isNaN(fecha.getTime())) return false;
  try{
    const cal=CalendarApp.getDefaultCalendar();
    if(cal.getEventsForDay(fecha).some(e=>e.getTitle()===titulo)) return true;
    cal.createAllDayEvent(titulo,fecha,{description:desc||"Recordatorio creado desde AutoNexo."}).addPopupReminder(720);
    return true;
  }catch(e){console.log("Error Calendar: "+e.message);return false;}
}
function agendarRecordatorioCalendar(fila,datos){
  const sh=validarFila_(fila); datos=datos||{};
  const fechaTexto=normalizarFecha_(datos.fecha);
  if(!fechaTexto) throw new Error("Selecciona una fecha para agendar.");
  const fechaDate=fechaDMYToDate_(fechaTexto);
  const nombre=String(sh.getRange(fila,2).getValue());
  const proxKm=Number(sh.getRange(fila,5).getValue())||calcularSiguiente5000_(sh.getRange(fila,4).getValue());
  const titulo=String(datos.titulo||("Mantenimiento "+kmTxt_(proxKm)+" km")).trim();
  const notas=String(datos.notas||"").trim();
  sh.getRange(fila,12).setValue(titulo);
  sh.getRange(fila,13).setValue(fechaTexto);
  SpreadsheetApp.flush();
  const creado=crearEventoTodoElDia_("🚘 "+titulo+" - "+nombre,fechaDate,
    "Recordatorio desde AutoNexo.\nVehículo: "+nombre+"\nHito objetivo: "+kmTxt_(proxKm)+" km"+(notas?"\nNotas: "+notas:""));
  return {vehiculos:obtenerDatosApp(),creadoEnCalendar:creado,
    mensaje:creado?"Agendado en Google Calendar para el "+fechaTexto:"Fecha guardada ("+fechaTexto+"). Autoriza Calendar en Apps Script para sincronizar."};
}

/* VEHÍCULOS */
function obtenerDatosApp(){
  const sh=getVehicleSheet_(), last=sh.getLastRow();
  if(last<2) return [];
  const rows=sh.getRange(2,1,last-1,VEHICLE_HEADERS.length).getValues();
  return rows.map((r,i)=>{
    if(!r[0]) return null;
    const km=Number(r[3])||0, prox=Number(r[4])>0?Number(r[4]):calcularSiguiente5000_(km);
    return {
      fila:i+2,id:String(r[0]),nombre:String(r[1]||"Vehículo"),detalle:String(r[2]||""),odometro:km,proxServicioKm:prox,
      presupuesto:Number(r[5])||0,gastado:Number(r[6])||0,soatVence:formatearFecha(r[7]),revTecVence:formatearFecha(r[8]),
      infoTarjeta:String(r[10]||"Tarjeta de Identificación Vehicular"),
      proxTarea:String(r[11]||("Mantenimiento "+kmTxt_(prox)+" km")),proxFecha:formatearFecha(r[12]),
      urlTarjeta:String(r[13]||""),urlSoat:String(r[14]||""),urlRevTec:String(r[15]||""),
      pauta:PAUTA_MAZDA_OFICIAL,lubricantes:LUBRICANTES_MAZDA,puntosCriticos:PUNTOS_CRITICOS
    };
  }).filter(Boolean);
}
function validarFila_(fila){
  const sh=getVehicleSheet_(), n=Number(fila);
  if(!Number.isInteger(n)||n<2||n>sh.getLastRow()) throw new Error("No se encontró el vehículo seleccionado.");
  if(!sh.getRange(n,1).getValue()) throw new Error("El registro del vehículo está vacío.");
  return sh;
}
function agregarNuevoVehiculo(datos){
  const sh=getVehicleSheet_(); datos=datos||{};
  const nombre=String(datos.nombre||"").trim();
  if(!nombre) throw new Error("Ingresa la marca y modelo del vehículo.");
  const km=Number(datos.odometro)||0, pres=Number(datos.presupuesto)||0;
  if(km<0) throw new Error("El kilometraje no es válido.");
  if(pres<0) throw new Error("El presupuesto no es válido.");
  const sig=calcularSiguiente5000_(km);
  sh.appendRow(["V"+Utilities.getUuid().slice(0,8),nombre,String(datos.detalle||"Vehículo registrado"),km,sig,pres,0,"","","",
    "Tarjeta de Identificación Vehicular • "+nombre,"Mantenimiento "+kmTxt_(sig)+" km","","","","",""]);
  return obtenerDatosApp();
}
function eliminarVehiculo(fila){
  const sh=validarFila_(fila), row=Number(fila);
  const id=String(sh.getRange(row,1).getValue());
  const h=getHistorySheet_(), hl=h.getLastRow();
  if(hl>=2){
    const ids=h.getRange(2,2,hl-1,1).getValues();
    for(let i=ids.length-1;i>=0;i--) if(String(ids[i][0])===id) h.deleteRow(i+2);
  }
  sh.deleteRow(row);
  return obtenerDatosApp();
}

/* KILOMETRAJE */
function guardarOdometro(fila,nuevoKm){
  const sh=validarFila_(fila), km=Number(nuevoKm);
  if(!Number.isFinite(km)||km<0) throw new Error("Introduce un kilometraje válido.");
  sh.getRange(fila,4).setValue(km);
  if((Number(sh.getRange(fila,5).getValue())||0)<=0){
    const sig=calcularSiguiente5000_(km);
    sh.getRange(fila,5).setValue(sig);
    sh.getRange(fila,12).setValue("Mantenimiento "+kmTxt_(sig)+" km");
  }
  SpreadsheetApp.flush();
  return obtenerDatosApp();
}

/* HISTORIAL (el gasto se ajusta por diferencia: conserva el gasto previo sin detalle) */
function ajustarGasto_(sh,fila,delta){
  const a=Number(sh.getRange(fila,7).getValue())||0;
  sh.getRange(fila,7).setValue(Math.max(0,a+delta));
}
function conLock_(fn){
  const lock=LockService.getScriptLock(); lock.waitLock(20000);
  try{return fn();}finally{lock.releaseLock();}
}
function registrarMantenimiento(fila,registro){
  return conLock_(()=>{
    const sh=validarFila_(fila); registro=registro||{};
    const kmHoja=Number(sh.getRange(fila,4).getValue())||0;
    const proxActual=Number(sh.getRange(fila,5).getValue())||calcularSiguiente5000_(kmHoja);
    const km=(registro.km===""||registro.km===undefined)?kmHoja:Number(registro.km);
    const costo=Number(registro.costo)||0;
    if(!Number.isFinite(km)||km<0) throw new Error("Kilometraje inválido.");
    if(costo<0) throw new Error("El costo no es válido.");
    const fechaServicio=normalizarFecha_(registro.fecha||new Date());
    const proxFecha=fechaMasMeses_(fechaDMYToDate_(fechaServicio),6);
    const proxFechaTxt=Utilities.formatDate(proxFecha,Session.getScriptTimeZone(),"dd/MM/yyyy");
    const kmMayor=Math.max(km,kmHoja);
    const proximoKm=Math.max(proxActual+5000,calcularSiguiente5000_(kmMayor));
    const tarea="Mantenimiento "+kmTxt_(proximoKm)+" km";
    const id=String(sh.getRange(fila,1).getValue()), nombre=String(sh.getRange(fila,2).getValue());
    getHistorySheet_().appendRow(["M"+Utilities.getUuid().slice(0,10),id,nombre,fechaServicio,km,
      String(registro.tipo||"Mantenimiento preventivo"),String(registro.trabajo||("Mantenimiento "+kmTxt_(proxActual)+" km")),
      String(registro.taller||""),costo,String(registro.observaciones||""),String(registro.comprobanteUrl||"")]);
    ajustarGasto_(sh,fila,costo);
    sh.getRange(fila,4).setValue(kmMayor);
    sh.getRange(fila,5).setValue(proximoKm);
    sh.getRange(fila,12).setValue(tarea);
    sh.getRange(fila,13).setValue(proxFechaTxt);
    crearEventoTodoElDia_("🔧 "+tarea+" - "+nombre,proxFecha,"Próximo mantenimiento programado desde AutoNexo.\nHito objetivo: "+kmTxt_(proximoKm)+" km.");
    SpreadsheetApp.flush();
    return {vehiculos:obtenerDatosApp(),historial:obtenerHistorialGastos(fila),nuevoHitoKm:proximoKm};
  });
}
function buscarRegistro_(hist,registroId,vehicleId){
  const last=hist.getLastRow(); if(last<2) return -1;
  const rows=hist.getRange(2,1,last-1,2).getValues();
  for(let i=rows.length-1;i>=0;i--) if(String(rows[i][0])===String(registroId)&&String(rows[i][1])===vehicleId) return i+2;
  return -1;
}
function editarMantenimiento(fila,registroId,registro){
  return conLock_(()=>{
    const sh=validarFila_(fila), id=String(sh.getRange(fila,1).getValue()), hist=getHistorySheet_();
    const r=buscarRegistro_(hist,registroId,id);
    if(r<0) throw new Error("No se encontró el registro seleccionado.");
    const km=Number(registro.km)||0, costo=Number(registro.costo)||0;
    if(km<0) throw new Error("El kilometraje no puede ser negativo.");
    if(costo<0) throw new Error("El costo no puede ser negativo.");
    const anterior=Number(hist.getRange(r,9).getValue())||0;
    hist.getRange(r,4,1,7).setValues([[normalizarFecha_(registro.fecha||new Date()),km,
      String(registro.tipo||"Mantenimiento preventivo"),String(registro.trabajo||""),String(registro.taller||""),costo,String(registro.observaciones||"")]]);
    ajustarGasto_(sh,fila,costo-anterior);
    SpreadsheetApp.flush();
    return {vehiculos:obtenerDatosApp(),historial:obtenerHistorialGastos(fila)};
  });
}
function eliminarMantenimiento(fila,registroId){
  return conLock_(()=>{
    const sh=validarFila_(fila), id=String(sh.getRange(fila,1).getValue()), hist=getHistorySheet_();
    const r=buscarRegistro_(hist,registroId,id);
    if(r>0){
      const costo=Number(hist.getRange(r,9).getValue())||0;
      hist.deleteRow(r);
      ajustarGasto_(sh,fila,-costo);
    }
    SpreadsheetApp.flush();
    return {vehiculos:obtenerDatosApp(),historial:obtenerHistorialGastos(fila)};
  });
}
function obtenerHistorialGastos(fila){
  const vs=validarFila_(fila);
  const id=String(vs.getRange(fila,1).getValue()), nombre=String(vs.getRange(fila,2).getValue());
  const presupuesto=Number(vs.getRange(fila,6).getValue())||0, gastado=Number(vs.getRange(fila,7).getValue())||0;
  const hist=getHistorySheet_(), last=hist.getLastRow(), mov=[];
  if(last>=2){
    hist.getRange(2,1,last-1,HISTORY_HEADERS.length).getValues().forEach(r=>{
      if(String(r[1])!==id) return;
      mov.push({id:String(r[0]),fecha:formatearFecha(r[3]),km:Number(r[4])||0,tipo:String(r[5]||""),trabajo:String(r[6]||""),
        taller:String(r[7]||""),costo:Number(r[8])||0,observaciones:String(r[9]||""),comprobanteUrl:String(r[10]||"")});
    });
  }
  mov.sort((a,b)=>{const da=fechaSegura_(a.fecha),db=fechaSegura_(b.fecha);return (db?db.getTime():0)-(da?da.getTime():0);});
  const suma=mov.reduce((s,m)=>s+m.costo,0);
  return {vehiculoId:id,vehiculo:nombre,presupuesto:presupuesto,gastado:gastado,saldo:presupuesto-gastado,movimientos:mov,
    sumaDetallada:suma,anteriorSinDetalle:Math.max(0,gastado-suma)};
}
function obtenerHistorialMantenimiento(fila){return obtenerHistorialGastos(fila);}

/* CONFIGURACIÓN */
function guardarConfiguracion(fila,cfg){
  const sh=validarFila_(fila); cfg=cfg||{};
  let nombre=String(sh.getRange(fila,2).getValue());
  if(cfg.nombre!==undefined){
    const n=String(cfg.nombre).trim();
    if(!n) throw new Error("El nombre del vehículo es obligatorio.");
    sh.getRange(fila,2).setValue(n); nombre=n;
  }
  if(cfg.detalle!==undefined) sh.getRange(fila,3).setValue(String(cfg.detalle).trim());
  if(cfg.proxServicioKm!==undefined&&cfg.proxServicioKm!==""){
    const km=Number(cfg.proxServicioKm);
    if(!Number.isFinite(km)||km<0) throw new Error("Kilometraje próximo inválido.");
    sh.getRange(fila,5).setValue(km);
    sh.getRange(fila,12).setValue("Mantenimiento "+kmTxt_(km)+" km");
  }
  if(cfg.presupuesto!==undefined&&cfg.presupuesto!==""){
    const p=Number(cfg.presupuesto);
    if(!Number.isFinite(p)||p<0) throw new Error("Presupuesto inválido.");
    sh.getRange(fila,6).setValue(p);
  }
  const fechas=[["proxFecha",13,null,"Recordatorio programado desde AutoNexo."],
    ["soatVence",8,"🛡️ Vencimiento SOAT","Renovar SOAT antes del vencimiento (AutoNexo)."],
    ["revTecVence",9,"📋 Vencimiento Revisión Técnica","Realizar Revisión Técnica Vehicular (AutoNexo)."]];
  fechas.forEach(([campo,col,titulo,desc])=>{
    if(cfg[campo]===undefined) return;
    const f=cfg[campo]?normalizarFecha_(cfg[campo]):"";
    sh.getRange(fila,col).setValue(f);
    if(f){
      const t=titulo||("🔧 "+String(sh.getRange(fila,12).getValue()||"Próximo mantenimiento"));
      crearEventoTodoElDia_(t+" - "+nombre,fechaDMYToDate_(f),desc);
    }
  });
  SpreadsheetApp.flush();
  return obtenerDatosApp();
}

/* DOCUMENTOS EN DRIVE */
function getDocumentsFolder_(){
  const it=DriveApp.getFoldersByName(CFG.CARPETA_DRIVE);
  return it.hasNext()?it.next():DriveApp.createFolder(CFG.CARPETA_DRIVE);
}
function subirDocumentoDrive(fila,tipoDoc,base64Data,mimeType,fileName,nuevaFecha){
  const sh=validarFila_(fila);
  if(!["TARJETA","SOAT","REVTEC"].includes(tipoDoc)) throw new Error("Tipo de documento no válido.");
  if(!["application/pdf","image/jpeg","image/png","image/webp"].includes(mimeType)) throw new Error("Formato no permitido. Usa PDF, JPG, PNG o WEBP.");
  if(!base64Data||!fileName) throw new Error("No se recibió el archivo.");
  const bytes=Utilities.base64Decode(base64Data);
  if(bytes.length>CFG.MAX_FILE_BYTES) throw new Error("El archivo supera el tamaño máximo de 10 MB.");
  const fecha=nuevaFecha?normalizarFecha_(nuevaFecha):"";
  const limpio=s=>String(s).replace(/[\\/:*?"<>|]/g,"_");
  const nombre=String(sh.getRange(fila,2).getValue());
  const file=getDocumentsFolder_().createFile(Utilities.newBlob(bytes,mimeType,tipoDoc+"_"+limpio(nombre)+"_"+limpio(fileName)));
  const url="https://drive.google.com/file/d/"+file.getId()+"/preview";
  const cfg={TARJETA:{col:14},SOAT:{col:15,fcol:8,t:"🛡️ Vencimiento SOAT",d:"Vencimiento de SOAT registrado en AutoNexo."},
    REVTEC:{col:16,fcol:9,t:"📋 Vencimiento Revisión Técnica",d:"Vencimiento de Revisión Técnica registrado en AutoNexo."}}[tipoDoc];
  sh.getRange(fila,cfg.col).setValue(url);
  if(cfg.fcol&&fecha){
    sh.getRange(fila,cfg.fcol).setValue(fecha);
    crearEventoTodoElDia_(cfg.t+" - "+nombre,fechaDMYToDate_(fecha),cfg.d);
  }
  SpreadsheetApp.flush();
  return obtenerDatosApp();
}

/* ===== API para la app instalable (GitHub Pages) ===== */
const API_TOKEN = "CAMBIA_ESTA_CLAVE";
function doPost(e){
  const salida=o=>ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  try{
    const r=JSON.parse(e.postData.contents);
    if(r.token!==API_TOKEN) throw new Error("No autorizado.");
    const permitidas={obtenerDatosApp,agendarRecordatorioCalendar,agregarNuevoVehiculo,eliminarVehiculo,guardarOdometro,registrarMantenimiento,editarMantenimiento,eliminarMantenimiento,obtenerHistorialGastos,obtenerHistorialMantenimiento,guardarConfiguracion,subirDocumentoDrive};
    const fn=permitidas[r.fn];
    if(!fn) throw new Error("Función no permitida.");
    return salida({ok:true,data:fn.apply(null,r.args||[])});
  }catch(err){return salida({ok:false,error:String(err.message||err)});}
}

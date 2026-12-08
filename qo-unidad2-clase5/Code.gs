/**
 * UNIVERSIDAD UTE · QUÍMICA ORGÁNICA · U2 C4
 * Receptor Apps Script independiente para "Detectives de halogenuros".
 * Publicar como Aplicación web: Ejecutar como propietario, acceso Cualquier persona.
 * No pegar en el proyecto Apps Script de otra actividad, salvo adaptar sus rutas.
 */
const QO_ID='1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o';
const ACTIVITY='qo-unidad2-clase5';
const TITLE='Detectives de halogenuros';
const CLASS='Química orgánica · Unidad 2 · Clase 5';
const VERSION='qo-u2c5-v1';
const BANK=[["Fundamentos","¿Cuáles son los cuatro halógenos más habituales en los halogenuros orgánicos?",["F, Cl, Br e I","C, H, O y N","Na, K, Ca y Mg","S, P, O y N"],0,"Los halógenos que sustituyen hidrógenos en estas moléculas son flúor, cloro, bromo y yodo."],["Identificación","¿Cuál de las fórmulas corresponde a un halogenuro de alquilo?",["CH₃–OH","CH₃–CH₂–Cl","CH₂=CH₂","C₆H₆"],1,"En el cloroetano, Cl está unido a un carbono saturado de una cadena alquilo."],["Nomenclatura IUPAC","¿Cómo se nombra CH₃–CH₂–F?",["Fluorometano","Fluoropropano","Fluoroetano","Fluorobenceno"],2,"La cadena tiene dos carbonos y el sustituyente fluoro: fluoroetano."],["Nomenclatura IUPAC","¿Cuál es el nombre IUPAC de CH₃–CH(Br)–CH₃?",["1-bromopropano","2-bromobutano","Bromoetano","2-bromopropano"],3,"El bromo ocupa el carbono central de una cadena de tres carbonos."],["Clasificación","En CH₃–CH₂–Br, ¿cómo se clasifica el carbono unido al bromo?",["Primario","Secundario","Terciario","Cuaternario"],0,"El carbono que tiene Br está unido a un solo carbono; es primario."],["Clasificación","En (CH₃)₃C–Cl, ¿qué tipo de halogenuro de alquilo hay?",["Primario","Secundario","Terciario","De vinilo"],2,"El carbono unido al cloro está enlazado con otros tres carbonos; es terciario."],["Diferenciación","En CH₂=CH–Cl, el cloro está unido directamente a un carbono del doble enlace. ¿Qué tipo es?",["Haluro de arilo","Haluro de vinilo","Haluro de alquilo primario","Haluro de alquilo terciario"],1,"El Cl se encuentra unido a un carbono vinílico del C=C."],["Propiedades","Al comparar haluros de n-butilo con F, Cl, Br e I, ¿cuál presenta el mayor punto de ebullición según la clase?",["Fluoruro de n-butilo","Cloruro de n-butilo","Bromuro de n-butilo","Yoduro de n-butilo"],3,"La clase muestra un aumento del punto de ebullición en el orden F, Cl, Br e I."],["Ramificación","¿Qué ocurre normalmente con el punto de ebullición al aumentar la ramificación de haloalcanos isómeros?",["Disminuye","Se duplica","No cambia","Aumenta siempre"],0,"Mayor ramificación disminuye el área de contacto y reduce las fuerzas de dispersión."],["Medio ambiente","¿Qué problema ambiental se asocia a los CFC que contienen cloro?",["Aumento del oxígeno atmosférico","Disminución de la salinidad marina","Destrucción del ozono estratosférico","Neutralización del dióxido de carbono"],2,"Los CFC pueden liberar cloro en la estratósfera, donde contribuye a destruir el ozono."]];
function clean_(x,n){const s=String(x==null?'':x).replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n);return /^[=+@-]/.test(s)?"'"+s:s;}
function sheets_(){
 const s=SpreadsheetApp.openById(QO_ID),a=s.getSheetByName('INTENTOS'),d=s.getSheetByName('RESPUESTAS');
 if(!a||!d)throw Error('QO necesita las pestañas INTENTOS y RESPUESTAS');
 return {a,d};
}
function find_(sheet,id){
 if(sheet.getLastRow()<2)return null;
 return sheet.getRange(2,1,sheet.getLastRow()-1,1).createTextFinder(id).matchEntireCell(true).findNext();
}
function expand_(sh,n){if(sh.getMaxRows()<n)sh.insertRowsAfter(sh.getMaxRows(),n-sh.getMaxRows()+10);}
function validate_(p){
 if(!p||p.activity!==ACTIVITY||!/^[0-9a-f-]{30,50}$/i.test(String(p.id||''))||
 !Array.isArray(p.answers)||p.answers.length!==BANK.length||p.answers.some(v=>!Number.isInteger(v)||v<0||v>3)||
 !String(p.student_name||'').trim()||!String(p.student_code||'').trim()||!String(p.group||'').trim())
 throw Error('Entrega inválida');
}
function doPost(e){
 const lock=LockService.getScriptLock();
 try{
  const raw=e&&e.parameter&&e.parameter.payload;
  if(!raw||raw.length>15000)throw Error('Datos faltantes');
  const p=JSON.parse(raw);validate_(p);
  lock.waitLock(28000);
  const {a,d}=sheets_();
  if(find_(a,p.id))return ContentService.createTextOutput('Duplicado');
  // Ante un intento parcial anterior, borrar únicamente filas de detalles con el MISMO ID y actividad.
  if(d.getLastRow()>1){
   const hit=d.getRange(2,1,d.getLastRow()-1,1).createTextFinder(p.id).matchEntireCell(true).findAll();
   if(hit.some(c=>d.getRange(c.getRow(),3).getValue()!==ACTIVITY))throw Error('ID reservado para otra actividad');
   hit.sort((x,y)=>y.getRow()-x.getRow()).forEach(c=>d.deleteRow(c.getRow()));
  }
  const date=new Date().toISOString();
  const name=clean_(p.student_name,120),idcode=clean_(p.student_code,80),group=clean_(p.group,80);
  const hits=p.answers.reduce((n,v,i)=>n+(v===BANK[i][3]?1:0),0);
  const details=BANK.map((q,i)=>[p.id,date,ACTIVITY,idcode,name,i+1,'U2C5-'+(i+1),q[1],q[2][p.answers[i]],q[2][q[3]],p.answers[i]===q[3]?'Sí':'No',q[0]]);
  expand_(d,d.getLastRow()+details.length);
  d.getRange(d.getLastRow()+1,1,details.length,12).setValues(details);
  expand_(a,a.getLastRow()+1);
  a.appendRow([p.id,date,CLASS,ACTIVITY,TITLE,idcode,name,group,hits,BANK.length,Math.round(1000*hits/BANK.length)/10,Math.round(100*hits/BANK.length)/10,VERSION,clean_(p.origin,200),'']);
  SpreadsheetApp.flush();
  return ContentService.createTextOutput('Registrado');
 }catch(error){console.error(error);return ContentService.createTextOutput('No registrado');}
 finally{if(lock.hasLock())lock.releaseLock();}
}
function doGet(e){
 const p=e&&e.parameter||{};
 let out={ok:false,activity:ACTIVITY,estado:'pendiente'};
 if(p.action==='ping')out={ok:true,activity:ACTIVITY,estado:'disponible'};
 if(p.action==='status'&&p.activity===ACTIVITY&&/^[0-9a-f-]{30,50}$/i.test(String(p.id||''))){
  const {a}=sheets_(),found=find_(a,p.id);
  if(found&&a.getRange(found.getRow(),4).getValue()===ACTIVITY){
   out={ok:true,activity:ACTIVITY,id:p.id,estado:'guardado',correct:a.getRange(found.getRow(),9).getValue(),total:BANK.length};
  }
 }
 const callback=String(p.callback||'');
 if(callback&&!/^[A-Za-z_$][A-Za-z0-9_$]{0,70}$/.test(callback))return ContentService.createTextOutput('Callback inválido');
 return ContentService.createTextOutput(callback?callback+'('+JSON.stringify(out)+');':JSON.stringify(out))
  .setMimeType(callback?ContentService.MimeType.JAVASCRIPT:ContentService.MimeType.JSON);
}
function verificarQO(){const {a,d}=sheets_();console.log('QO conectado: '+a.getName()+', '+d.getName());}

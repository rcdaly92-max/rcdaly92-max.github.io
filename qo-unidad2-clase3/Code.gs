/**
 * Química Orgánica — Unidad 2, Clase 3. Actividad breve de 10 preguntas.
 * Apps Script independiente, conectado al archivo privado QO.
 * Para activar: implementar como Aplicación web (Ejecutar como propietario),
 * permisos "Cualquier persona", pegar URL /exec en config.js.
 *
 * No sustituir el doPost/doGet de otras actividades de la UTE.
 */
const QO_ID='1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o';
const ACTIVITY='qo-unidad2-clase3';
const ACTIVITY_NAME='Detectives de hidrocarburos';
const CLASS_NAME='Química orgánica · Unidad 2 · Clase 3';
const VER='qo-u2c3-v1';
// [tema, enunciado, [A, B, C, D], índice correcto 0-3, explicación]
const ITEMS=[
 ['Repaso · alcanos','En los alcanos de cadena abierta, ¿qué fórmula corresponde al butano?',['C₄H₆','C₄H₈','C₄H₁₀','C₄H₁₂'],2,'La fórmula de un alcano acíclico saturado es CnH(2n+2). Para n=4 se obtiene C₄H₁₀.'],
 ['Repaso · cicloalcanos','Un anillo saturado de cinco carbonos, sin sustituyentes, se llama…',['Ciclobutano','Ciclohexano','Cicloheptano','Ciclopentano'],3,'El prefijo pent- indica cinco átomos de carbono y ciclo- señala un anillo.'],
 ['Alquenos · estructura','¿Qué nombre corresponde a CH₃–CH=CH₂?',['Propano','Propino','Propeno','Buteno'],2,'Tres carbonos dan prop-; un doble enlace C=C se indica con el sufijo -eno.'],
 ['Alquenos · IUPAC','¿Qué nombre corresponde a CH₃–CH=CH–CH₃?',['But-1-eno','But-2-eno','But-1-ino','But-2-ino'],1,'El doble enlace está entre los carbonos 2 y 3 de una cadena de cuatro carbonos.'],
 ['Alquenos · isomería','¿Cuál de estas condiciones permite la isomería cis-trans alrededor de un doble enlace?',['Cada C del doble enlace posee dos grupos distintos','Un C del doble enlace posee dos grupos iguales','Cada C del doble enlace posee dos H idénticos','El doble enlace gira libremente alrededor del eje'],0,'Cada carbono del C=C debe portar dos sustituyentes diferentes; la rotación está restringida.'],
 ['Alquenos · aplicación','¿Qué proceso natural se menciona en clase como efecto del etileno en las frutas?',['Favorece la maduración de las frutas','Retrasa la maduración de las frutas','Bloquea la respiración de las frutas','Impide el envejecimiento de las frutas'],0,'El etileno es una hormona vegetal que participa en la maduración de numerosos frutos.'],
 ['Alquinos · fórmula','¿Cuál es la fórmula molecular del propino, con un único triple enlace?',['C₃H₈','C₃H₆','C₃H₄','C₃H₂'],2,'Un alquino acíclico con un triple enlace obedece CnH(2n−2); para n=3 resulta C₃H₄.'],
 ['Alquinos · IUPAC','¿Qué nombre corresponde a CH₃–C≡C–CH₃?',['But-1-ino','But-2-ino','But-1-eno','But-2-eno'],1,'La cadena tiene cuatro carbonos; el triple enlace comienza en el carbono 2.'],
 ['Alquinos · geometría','¿Cuál es la geometría local de los carbonos de un enlace triple C≡C?',['Lineal','Angular','Tetraédrica','Trigonal plana'],0,'El carbono del triple enlace tiene hibridación sp y geometría lineal, aproximadamente 180°.'],
 ['Alquinos · acidez','Entre estas familias, ¿cuál posee el enlace C–H más ácido en un compuesto simple?',['Alcano acíclico','Alqueno terminal','Alquino terminal','Cicloalcano simple'],2,'El H unido al carbono sp de un alquino terminal es más ácido que el H unido a carbonos sp² o sp³.']
];
function clean_(value,n) {
  const t=String(value==null?'':value).replace(/[\u0000-\u001f\u007f]/g,' ').trim().slice(0,n);
  return /^[=+@-]/.test(t)?"'"+t:t;
}
function ss_(){return SpreadsheetApp.openById(QO_ID);}
function sheet_(ss,name){const sh=ss.getSheetByName(name);if(!sh)throw Error('Falta pestaña '+name);return sh;}
function fit_(sh,lastNeeded){const max=sh.getMaxRows();if(lastNeeded>max)sh.insertRowsAfter(max,lastNeeded-max+20);}
function find_(sh,id){const n=sh.getLastRow();if(n<2)return null;return sh.getRange(2,1,n-1,1).createTextFinder(id).matchEntireCell(true).findNext();}
function valid_(p) {
  if(!p || p.activity!==ACTIVITY || !/^[0-9a-f-]{30,50}$/i.test(String(p.id||'')) ||
     !Array.isArray(p.answers) || p.answers.length!==ITEMS.length ||
     p.answers.some(x=>!Number.isInteger(x)||x<0||x>3) ||
     !String(p.student_name||'').trim() || !String(p.student_code||'').trim() ||
     !String(p.group||'').trim())throw Error('Intento incompleto');
}
function doPost(e){
  const lock=LockService.getScriptLock();
  try{
    const raw=e&&e.parameter&&e.parameter.payload;
    if(!raw||raw.length>13000)throw Error('Payload inválido');
    const p=JSON.parse(raw);valid_(p);
    lock.waitLock(25000);
    const ss=ss_(), h=sheet_(ss,'INTENTOS'),d=sheet_(ss,'RESPUESTAS');
    if(find_(h,p.id))return ContentService.createTextOutput('Ya registrado');
    // Si hubo una interrupción antes de grabar el resumen, eliminar solo los detalles parciales de este intento.
    const n=d.getLastRow();
    if(n>1) {
      const cells=d.getRange(2,1,n-1,1).createTextFinder(p.id).matchEntireCell(true).findAll();
      if(cells.some(c=>d.getRange(c.getRow(),3).getValue()!==ACTIVITY))throw Error('Identificador en uso');
      cells.sort((a,b)=>b.getRow()-a.getRow()).forEach(c=>d.deleteRow(c.getRow()));
    }
    const now=new Date().toISOString();
    const correct=p.answers.reduce((sum,a,i)=>sum+(a===ITEMS[i][3]?1:0),0);
    const name=clean_(p.student_name,120), code=clean_(p.student_code,80), group=clean_(p.group,80);
    const rows=ITEMS.map((q,i)=>[p.id,now,ACTIVITY,code,name,i+1,'U2C3-'+(i+1),
      q[1],q[2][p.answers[i]],q[2][q[3]],p.answers[i]===q[3]?'Sí':'No',q[0]]);
    fit_(d,d.getLastRow()+rows.length);d.getRange(d.getLastRow()+1,1,rows.length,12).setValues(rows);
    fit_(h,h.getLastRow()+1);h.appendRow([p.id,now,CLASS_NAME,ACTIVITY,ACTIVITY_NAME,code,name,group,
      correct,ITEMS.length,Math.round(1000*correct/ITEMS.length)/10,
      Math.round(100*correct/ITEMS.length)/10,VER,clean_(p.origin,200),'']);
    SpreadsheetApp.flush();
    return ContentService.createTextOutput('Registrado');
  }catch(err){console.error(err);return ContentService.createTextOutput('No registrado');}
  finally{if(lock.hasLock())lock.releaseLock();}
}
function doGet(e){
  const p=e&&e.parameter||{};
  let out={ok:false,activity:ACTIVITY,estado:'pendiente'};
  if(p.action==='ping')out={ok:true,activity:ACTIVITY,estado:'disponible'};
  if(p.action==='status' && p.activity===ACTIVITY &&
     /^[0-9a-f-]{30,50}$/i.test(String(p.id||''))){
     const h=sheet_(ss_(),'INTENTOS'),found=find_(h,p.id);
     if(found && h.getRange(found.getRow(),4).getValue()===ACTIVITY){
       out={ok:true,activity:ACTIVITY,id:p.id,estado:'guardado',
            correct:h.getRange(found.getRow(),9).getValue(),total:ITEMS.length};
     }
  }
  const callback=String(p.callback||'');
  if(callback && !/^[A-Za-z_$][A-Za-z0-9_$]{0,70}$/.test(callback))
    return ContentService.createTextOutput('Callback inválido');
  return ContentService.createTextOutput(callback?callback+'('+JSON.stringify(out)+');':JSON.stringify(out))
    .setMimeType(callback?ContentService.MimeType.JAVASCRIPT:ContentService.MimeType.JSON);
}
function verificarQO(){
  const ss=ss_();sheet_(ss,'INTENTOS');sheet_(ss,'RESPUESTAS');
  console.log('Conexión preparada con QO: '+ss.getUrl());
}
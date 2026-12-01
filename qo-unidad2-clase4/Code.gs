/**
 * UNIVERSIDAD UTE · QUÍMICA ORGÁNICA · U2 C4
 * Receptor Apps Script independiente para "Detectives del benceno".
 * Publicar como Aplicación web: Ejecutar como propietario, acceso Cualquier persona.
 * No pegar en el proyecto Apps Script de otra actividad, salvo adaptar sus rutas.
 */
const QO_ID='1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o';
const ACTIVITY='qo-unidad2-clase4';
const TITLE='Detectives del benceno';
const CLASS='Química orgánica · Unidad 2 · Clase 4';
const VERSION='qo-u2c4-v1';
const BANK=[["Repaso · cicloalcanos","¿Cómo se llama un anillo saturado de cinco carbonos?",["Ciclobutano","Ciclopentano","Ciclohexano","Cicloheptano"],1,"Un cicloalcano de cinco carbonos recibe el nombre de ciclopentano."],["Repaso · alquenos","¿Qué nombre corresponde a CH₃–CH=CH₂?",["Propano","Propino","Propeno","Buteno"],2,"La cadena tiene tres carbonos y un enlace doble: propeno."],["Benceno · fórmula","¿Cuál es la fórmula molecular del benceno?",["C₆H₁₂","C₆H₁₄","C₆H₁₀","C₆H₆"],3,"El benceno posee seis carbonos y seis hidrógenos: C₆H₆."],["Aromaticidad","¿Qué afirmación describe mejor las dos estructuras de Kekulé del benceno?",["Son dos formas de representar el mismo compuesto","Son dos sustancias químicas con distinta fórmula","Son dos isómeros cis-trans del anillo","Son dos alcanos cíclicos independientes"],0,"Las representaciones de Kekulé no son dos moléculas distintas; describen el mismo benceno."],["Nomenclatura · tolueno","¿Cómo se llama el benceno con un grupo –CH₃?",["Etilbenceno","Metilbenceno","Propilbenceno","Clorobenceno"],1,"La unión de un grupo metilo al anillo produce metilbenceno, también llamado tolueno."],["Nomenclatura · etilo","¿Cómo se llama el benceno con un grupo –CH₂–CH₃?",["Etilbenceno","Metilbenceno","Vinilbenceno","Bromobenceno"],0,"El sustituyente –CH₂–CH₃ es etilo; el compuesto es etilbenceno."],["Disustitución · orto","En un benceno disustituido, ¿qué posiciones corresponden a orto (o-)?",["1,3","1,4","1,5","1,2"],3,"En orto los sustituyentes ocupan carbonos vecinos: 1,2."],["Disustitución · meta","En un benceno disustituido, ¿qué posiciones corresponden a meta (m-)?",["1,2","1,3","1,4","1,6"],1,"En meta los sustituyentes están en las posiciones 1,3."],["Disustitución · para","En un benceno disustituido, ¿qué posiciones corresponden a para (p-)?",["1,2","1,3","1,4","1,5"],2,"En para los sustituyentes están en las posiciones opuestas 1,4."],["Reactividad del benceno","¿Qué tipo de reacción caracteriza la halogenación del benceno en condiciones apropiadas?",["Adición al triple enlace","Rotura total del anillo","Hidrogenación espontánea","Sustitución en el anillo"],3,"El benceno suele reaccionar por sustitución electrofílica aromática, que conserva el sistema aromático."]];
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
  const details=BANK.map((q,i)=>[p.id,date,ACTIVITY,idcode,name,i+1,'U2C4-'+(i+1),q[1],q[2][p.answers[i]],q[2][q[3]],p.answers[i]===q[3]?'Sí':'No',q[0]]);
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

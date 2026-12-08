/**
 * UNIVERSIDAD UTE · QUÍMICA ORGÁNICA · U2 C6
 * Receptor Apps Script independiente para "Detectives de aminas".
 * Publicar como Aplicación web: Ejecutar como propietario, acceso Cualquier persona.
 * No pegar en el proyecto Apps Script de otra actividad, salvo adaptar sus rutas.
 */
const QO_ID='1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o';
const ACTIVITY='qo-unidad2-clase6';
const TITLE='Detectives de aminas';
const CLASS='Química orgánica · Unidad 2 · Clase 6';
const VERSION='qo-u2c6-v1';
const BANK=[["Fundamentos","¿De qué compuesto inorgánico derivan estructuralmente las aminas?",["Amoníaco (NH₃)","Agua (H₂O)","Metano (CH₄)","Dióxido de carbono (CO₂)"],0,"Las aminas se consideran derivados del amoníaco: uno o más de sus H son reemplazados por grupos alquilo o arilo."],["Clasificación","La estructura CH₃–NH–CH₂–CH₃ corresponde a una amina…",["Primaria","Secundaria","Terciaria","Cuaternaria"],1,"El nitrógeno está unido a dos grupos carbonados y conserva un hidrógeno; es una amina secundaria."],["Clasificación","¿Cómo se clasifica la trimetilamina, (CH₃)₃N?",["Primaria","Secundaria","Terciaria","Sal de amonio cuaternario"],2,"El nitrógeno está unido a tres grupos metilo y no tiene enlaces N–H."],["Amonio cuaternario","¿Qué caracteriza a un ion de amonio cuaternario?",["Tiene dos grupos orgánicos en el nitrógeno","Posee un enlace N–H","Tiene tres grupos orgánicos y carga neutra","Tiene cuatro grupos orgánicos y carga positiva"],3,"El nitrógeno enlazado a cuatro grupos orgánicos posee carga positiva."],["Aminas aromáticas","¿Cuál es el nombre común de C₆H₅–NH₂?",["Anilina","Piperidina","Etilamina","Pirrolidina"],0,"La fenilamina, C₆H₅NH₂, se conoce históricamente como anilina."],["Nomenclatura","¿Cuál es el nombre IUPAC de CH₃–CH(NH₂)–CH₂–CH₃?",["Butan-1-amina","Butan-2-amina","Propan-2-amina","2-metilpropan-1-amina"],1,"La cadena principal contiene cuatro carbonos y el grupo –NH₂ está en el carbono 2."],["Nomenclatura","¿Qué indica el prefijo N- en N-metilbutan-2-amina?",["Un sustituyente en el carbono 1","Un enlace doble con nitrógeno","Un metilo unido directamente al nitrógeno","Un grupo amino en el carbono 4"],2,"El símbolo N- señala que el sustituyente está unido directamente al átomo de nitrógeno."],["Propiedades físicas","¿Por qué una amina terciaria pura no forma puentes de hidrógeno entre sus propias moléculas?",["Carece de par de electrones en N","No tiene enlaces C–N","Sus moléculas son siempre apolares","No posee enlaces N–H"],3,"Sin enlaces N–H, no tiene hidrógenos unidos a N para donar puentes de hidrógeno a otras aminas terciarias."],["Propiedades físicas","¿Qué ocurre generalmente con la solubilidad en agua de una amina al aumentar mucho su cadena hidrocarbonada?",["Disminuye","Aumenta indefinidamente","Se vuelve idéntica a la del agua","No depende del tamaño carbonado"],0,"La porción hidrocarbonada hidrófoba gana importancia y reduce la solubilidad acuosa."],["Sales de aminas","Cuando una amina acepta un protón (H⁺) de un ácido, ¿qué se forma?",["Un alcohol","Un ion amonio y su sal correspondiente","Un alqueno","Un éter"],1,"La protonación del nitrógeno produce un ion amonio; en presencia del contraión se obtiene una sal de amina."]];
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
  const details=BANK.map((q,i)=>[p.id,date,ACTIVITY,idcode,name,i+1,'U2C6-'+(i+1),q[1],q[2][p.answers[i]],q[2][q[3]],p.answers[i]===q[3]?'Sí':'No',q[0]]);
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

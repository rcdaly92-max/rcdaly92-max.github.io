# Detectives de halogenuros · Unidad 2 · Clase 5
Actividad individual de Química Orgánica — Medicina Veterinaria UTE.

Página del alumnado: https://rcdaly92-max.github.io/qo-unidad2-clase5/

**10 preguntas**, 4 opciones cada una, 1 punto por acierto (nota /10). El contenido proviene de la presentación Clase 5: halogenuros de alquilo, nomenclatura, diferencias entre haluros de alquilo/vinilo/arilo, clasificación primario/secundario/terciario, puntos de ebullición, ramificación y CFC.

## Registro en QO
Archivo: https://docs.google.com/spreadsheets/d/1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o/edit

Pestaña INTENTOS: una fila por envío con nota. Pestaña RESPUESTAS: 10 filas por envío con detalle. Actividad exclusiva: `qo-unidad2-clase5`. La función de Apps Script valida identificador y calcula la nota en el servidor. No cambia otras calificaciones. Un mismo identificador no se registra dos veces.

## Activación (paso imprescindible)
1. En Chrome con *Sitio para computadoras*, crear un **nuevo proyecto** en https://script.google.com/home/projects/create con la cuenta que administra QO.
2. Copiar íntegramente `Code.gs`, guardar y ejecutar `verificarQO` para autorizar.
3. **Implementar → Nueva implementación → Aplicación web**, Ejecutar como **Yo**, acceso **Cualquier persona**.
4. Copiar la URL `/exec` del nuevo receptor y escribirla en `config.js` como `window.QO_UNIDAD2_CLASE5_ENDPOINT`.
5. Completar una entrega de prueba identificada y comprobar una fila en INTENTOS y diez en RESPUESTAS. La página confirma la persistencia consultando el servidor.

**No reutilizar URLs /exec de Clase 3 ni Clase 4:** sus receptores rechazan otro ID de actividad. Mientras la variable ENDPOINT esté vacía, la página funciona en modo práctica y **NO guarda notas**.

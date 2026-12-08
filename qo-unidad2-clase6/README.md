# Detectives de aminas — UTE · Química Orgánica · U2 Clase 6

Actividad: https://rcdaly92-max.github.io/qo-unidad2-clase6/

Diez preguntas de selección múltiple, cuatro opciones y 1 punto por acierto (nota sobre 10). Preguntas basadas en la Clase 6 de aminas: derivados del amoníaco, clasificación, amonio cuaternario, anilina, nomenclatura IUPAC, puentes de hidrógeno, solubilidad y sales de aminas.

## Registro en el Google Sheet QO
https://docs.google.com/spreadsheets/d/1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o/edit

- INTENTOS: una fila con datos, fecha, actividad y calificación sobre 10.
- RESPUESTAS: diez filas con respuestas detalladas.
- Identificador único: `qo-unidad2-clase6`. No sobrescribe filas previas.
- El script recalcula la nota en el servidor y exige confirmación de persistencia para mostrar entrega guardada.

## Activación necesaria
1. Crear un **nuevo proyecto** en Google Apps Script desde la cuenta que gestiona QO.
2. Copiar el contenido completo de `Code.gs` y ejecutar la función `verificarQO` para conceder permisos.
3. Implementar como **Aplicación web**, ejecutada como **Yo**, acceso **Cualquier persona**.
4. Copiar la URL `https://script.google.com/macros/s/.../exec` resultante.
5. Editar `config.js` y asignar esa URL a `window.QO_UNIDAD2_CLASE6_ENDPOINT`.
6. Hacer una entrega de prueba y verificar una nueva fila en INTENTOS y diez en RESPUESTAS.

**No reutilices Apps Script de clases anteriores**: sus receptores están restringidos a otros identificadores. Si `config.js` no tiene URL, el quiz está en **modo práctica** y no registra notas.

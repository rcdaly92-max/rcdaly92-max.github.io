# Actividad breve · Química Orgánica UTE · Unidad 2 Clase 3

**Página de estudiantes:** https://rcdaly92-max.github.io/qo-unidad2-clase3/

Cuestionario individual de **10 preguntas**: 2 de repaso (alcanos/cicloalcanos), 4 de alquenos y 4 de alquinos. Valoración sobre **10 puntos**, sin revelar soluciones hasta finalizar. Registro de nombre, código y paralelo.

## Estado de la conexión

La página fue publicada en GitHub Pages, pero en `config.js` el receptor está **sin activar** para no confundir una práctica con una calificación registrada. El archivo de destino ya existe: [QO](https://docs.google.com/spreadsheets/d/1jU-eKdBcRkboBzaMkICY80xr0mgxGewIpEvC6XclS_o/edit), con las pestañas **INTENTOS** y **RESPUESTAS**.

## Activación: una vez por actividad

1. Abrir [Google Apps Script](https://script.google.com/home/projects/create) con la cuenta que puede editar el archivo QO.
2. Crear un **proyecto independiente**, copiar íntegramente `Code.gs` de esta carpeta y guardar. **No reemplazar** las funciones `doPost` / `doGet` de otras actividades.
3. Ejecutar `verificarQO()` y conceder los permisos solicitados para acceder al spreadsheet QO.
4. Seleccionar **Implementar → Nueva implementación → Aplicación web**. Configurar: ejecutar **como el propietario**, acceso **Cualquier persona**. Copiar la URL que termina en `/exec`.
5. En GitHub, editar el archivo `config.js` de esta carpeta y poner la URL recibida como valor de `window.QO_UNIDAD2_CLASE3_ENDPOINT`.
6. Abrir la página de estudiantes, enviar un **intento de prueba con nombre y código PRUEBA TÉCNICA**, y comprobar la confirmación en pantalla. Verificar una fila nueva en **INTENTOS** y diez filas nuevas en **RESPUESTAS**. Una vez validado, eliminar exclusivamente las filas de la prueba si se desea.
7. Compartir el enlace con el alumnado. Mantener el documento QO **privado**.

## Datos grabados

- **INTENTOS:** EnvioID, FechaUTC, Clase, ActividadID, Actividad, EstudianteCodigo, EstudianteNombre, Grupo, Aciertos, Total, Porcentaje, Nota10, Version, Origen y Reflexiones (vacía).
- **RESPUESTAS:** 10 registros por intento, uno por pregunta, con respuesta elegida y esperada, correcta sí/no, tema.

La calificación se calcula **en el servidor**, no a partir de una nota enviada por el navegador. El identificador UUID evita duplicar intentos al reintentar un envío. Para preservar los registros existentes se anexan filas sin alterar los datos previos.

**Precaución:** hasta completar los pasos anteriores, el sitio muestra claramente que está en **modo práctica** y no se registran notas. Una URL /exec de otra actividad QO podría rechazar entregas; usar el receptor específico de esta carpeta.
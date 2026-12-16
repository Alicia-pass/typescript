# Modelo de datos del módulo 2

# Dominios

El modelo tiene que representar a un estudiante, una asignatura y el estado de su matrícula.
"Estudiante" y "Asignatura" están declarados como `interface´ ya que en ella podemos poner las propiedades de manera expícita y erá mucho más sencillo controlarlo y realizar cambios.

Hemos usado el identificador `readonly´ para los identificadores cuando se crea el objeto.

# Estados de Matrícula

"estadoMatricula" es un `type´ que combina tres interfaces y luego las une:
- "matriculaActiva" : contiene las asignaturas en las que están inscritas.
- "matriculaSuspendida" : contiene el motivo de la suspensión.
- "matriculaFinalizada" : contiene la nota media del curso.

En cada interfaz se ha incluido una propiedad `tipo´ con valores distintos para comprobar el valor y ver que campos estan disponibles en cada caso, así evitamos mostrar datos incompletos. También se usan interfaces para cada objeto y un ´type´ para unirlas todas.

# Respuesta genérica de la API

"RespuestaAPI<T>" define un formato común de respuesta, junto con el párametro génerico "T" que representa los datos concretos,  así podemos reutilizar la misma lógica de consultas sin perder la información de los tipos.

# Cliente de datos simulado

"ApiClient.obtenerRecurso<T>" devuelve una promesa y usamos "setTimeout" para simular la demora de la consulta. También comprobamos que el endpoint no esté vacío y que exista en la base de datos simulada. Despúes, construye una respuesta con el formato "RespuestaAPI".

La conversión "as T" indica al compilador el tio de espera, pero no valida los datos en la ejecución. Por eso, comprobamos que  los valores guardados en la base de datos simulada coincidan con las interfaces.

# Coherencia de los datos

Los tipos del modelo deben coincidir con la base simulada. En este caso "edad" y "creditos" están declaradas como números por eso, en los ejemplos hemos usado los valores sin comillas. 





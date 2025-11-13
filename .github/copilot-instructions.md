# Guía para Agentes de IA en este Código Base

## Panorama General de la Arquitectura

Esta es una aplicación web Full-Stack que utiliza el stack MERN (MongoDB, Express, React, Node.js), con un enfoque en la simplicidad y la separación de conceptos. La aplicación gestiona una entidad principal: `Persona`.

- **Frontend**: Una aplicación de una sola página (SPA) ubicada en el directorio `public/`. El archivo `index.html` es el punto de entrada, y `app.js` contiene la lógica para interactuar con el backend.
- **Backend**: Una API RESTful construida con Node.js y Express. El punto de entrada es `server.js`, que configura el servidor, la conexión a la base de datos y las rutas.
- **Base de Datos**: MongoDB se utiliza como base de datos. La conexión es gestionada por Mongoose en `src/infrastructure/database.js`.

La estructura del backend sigue una arquitectura por capas:

- **`src/domain/models/`**: Contiene los esquemas de Mongoose que definen los modelos de datos. Por ejemplo, `personaModel.js` define la estructura de una "Persona".
- **`src/app/controllers/`**: Implementa la lógica de negocio para cada ruta. Por ejemplo, `personaController.js` maneja las operaciones CRUD para las personas.
- **`src/app/routes/`**: Define los endpoints de la API. `personaRoutes.js` mapea las rutas HTTP (ej. `/api/personas`) a las funciones del controlador correspondientes.
- **`src/infrastructure/`**: Gestiona servicios externos y conexiones, como la conexión a la base de datos en `database.js`.

## Flujos de Trabajo Críticos del Desarrollador

### Ejecución de la Aplicación

Para iniciar el servidor en modo de desarrollo, utiliza:

```bash
npm run dev
```

Esto utiliza `nodemon` para reiniciar automáticamente el servidor cuando se detectan cambios en los archivos.

### Configuración del Entorno

La configuración se gestiona a través de variables de entorno. Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:

```
MONGO_URI=mongodb://tu_uri_de_conexion
PORT=3000
```

### Pruebas

Actualmente no hay un framework de pruebas configurado.

## Convenciones y Patrones Específicos del Proyecto

### Validación de Entrada

La validación de los datos de entrada se realiza en los archivos de rutas (ej. `src/app/routes/personaRoutes.js`) utilizando `express-validator`. Esto mantiene los controladores limpios y enfocados en la lógica de negocio.

**Ejemplo de `src/app/routes/personaRoutes.js`:**

```javascript
router.post('/',
    [
        body('nombre').notEmpty().withMessage('Nombre is required'),
        body('edad').isInt({ min: 0 }).withMessage('Edad must be a positive integer'),
        body('email').isEmail().withMessage('Email is not valid')
    ],
    personaController.createPersona
);
```

### Manejo de Errores

El manejo de errores se realiza principalmente dentro de los controladores usando bloques `try...catch`. Los errores se devuelven como respuestas JSON con un código de estado apropiado.

### Estructura de la API

Todas las rutas de la API están prefijadas con `/api`. Por ejemplo, las operaciones para "Persona" se encuentran en `/api/personas`.

## Dependencias Externas Clave

- **`express`**: Framework web para construir la API.
- **`mongoose`**: ODM (Object Data Modeling) para interactuar con MongoDB.
- **`dotenv`**: Para cargar variables de entorno desde un archivo `.env`.
- **`express-validator`**: Para la validación de datos en las solicitudes.

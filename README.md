# 🎨 Gestión de Personas - Nuxt.js con Glassmorphism

Una aplicación moderna CRUD de gestión de personas construida con **Nuxt 3**, **Vue.js**, **Tailwind CSS** y **MongoDB**, con un impresionante diseño **Glassmorphism**.

## ✨ Características

- 🎨 **Diseño Glassmorphism** moderno y elegante
- 🌈 **Animaciones fluidas** y transiciones suaves
- 📱 **Completamente responsive** - se adapta a cualquier dispositivo
- ⚡ **Vue 3 Composition API** con Nuxt 3
- 🎭 **Efectos visuales avanzados** - orbs animados, blur effects
- 📊 **Estadísticas en tiempo real** - edad promedio, rango de edades
- 🔄 **CRUD completo** - Crear, Leer, Actualizar, Eliminar

## 🚀 Tecnologías

### Frontend
- **Nuxt 3** - Framework Vue.js
- **Vue 3** - Composition API
- **Tailwind CSS** - Estilos utility-first
- **Glassmorphism** - Efecto de vidrio moderno

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **MongoDB** - Base de datos NoSQL
- **Mongoose** - ODM para MongoDB

## 📋 Prerequisitos

- Node.js (v18 o superior)
- MongoDB instalado y corriendo
- npm o yarn

## 🛠️ Instalación

### 1. Clonar el repositorio (o usar el actual)

```bash
cd VueEjercicio
```

### 2. Instalar dependencias del backend

```bash
npm install
```

### 3. Instalar dependencias del frontend

```bash
cd frontend
npm install
cd ..
```

### 4. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
MONGO_URI=mongodb://localhost:27017/personas
PORT=3000
```

### 5. Iniciar MongoDB

Asegúrate de que MongoDB esté corriendo:

```bash
# Linux/Mac
sudo systemctl start mongod

# O usando mongod directamente
mongod
```

## 🎮 Uso

### Opción 1: Ejecutar todo simultáneamente (Recomendado)

```bash
npm run dev
```

Esto iniciará:
- Backend API en `http://localhost:3000`
- Frontend Nuxt en `http://localhost:3001`

### Opción 2: Ejecutar por separado

**Terminal 1 - Backend:**
```bash
npm run backend
```

**Terminal 2 - Frontend:**
```bash
npm run frontend
```

## 🌐 Acceso a la aplicación

- **Frontend**: http://localhost:3001
- **API Backend**: http://localhost:3000/api/personas
- **Health Check**: http://localhost:3000/health

## 📁 Estructura del Proyecto

```
VueEjercicio/
├── frontend/                 # Aplicación Nuxt.js
│   ├── pages/
│   │   └── index.vue        # Página principal con glassmorphism
│   ├── assets/
│   │   └── css/
│   │       └── main.css     # Estilos globales
│   ├── nuxt.config.ts       # Configuración de Nuxt
│   └── package.json         # Dependencias frontend
│
├── src/
│   ├── app/
│   │   ├── controllers/     # Lógica de negocio
│   │   │   └── personaController.js
│   │   └── routes/          # Rutas de la API
│   │       └── personaRoutes.js
│   ├── domain/
│   │   └── models/          # Modelos de MongoDB
│   │       └── personaModel.js
│   └── infrastructure/
│       └── database.js      # Conexión a MongoDB
│
├── server.js                # Servidor Express
├── package.json             # Dependencias backend
└── .env                     # Variables de entorno

```

## 🎨 Características de Diseño

### Glassmorphism
- **Backdrop blur** para efecto de vidrio
- **Bordes semi-transparentes** con gradientes
- **Sombras suaves** y profundas
- **Efectos hover** interactivos

### Animaciones
- **Orbs flotantes** con animación continua
- **Transiciones suaves** en cards y botones
- **Efectos de escala** al hacer hover
- **Gradientes animados** en el fondo

### Paleta de Colores
- **Púrpura** - Acento principal
- **Rosa/Pink** - Acento secundario
- **Azul** - Complemento
- **Blanco semi-transparente** - Cards y elementos

## 🔧 API Endpoints

### Personas

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/personas` | Obtener todas las personas |
| POST | `/api/personas` | Crear una nueva persona |
| PUT | `/api/personas/:id` | Actualizar una persona |
| DELETE | `/api/personas/:id` | Eliminar una persona |

### Health Check

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/health` | Estado del servidor y DB |

## 📊 Modelo de Datos

```javascript
{
  "_id": "ObjectId",
  "nombre": "String (requerido)",
  "edad": "Number (requerido, min: 0)",
  "email": "String (requerido, formato email)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## 🐛 Solución de Problemas

### MongoDB no conecta
```bash
# Verificar que MongoDB esté corriendo
sudo systemctl status mongod

# O revisar los logs
tail -f /var/log/mongodb/mongod.log
```

### Error de CORS
Asegúrate de que el backend esté corriendo en el puerto 3000 y el frontend en 3001.

### Puerto en uso
```bash
# Verificar qué está usando el puerto
lsof -i :3000
lsof -i :3001

# Matar el proceso
kill -9 <PID>
```

## 🚀 Despliegue

### Backend
- Heroku, Railway, DigitalOcean
- MongoDB Atlas para la base de datos

### Frontend
- Vercel (Recomendado para Nuxt)
- Netlify
- Cloudflare Pages

## 📝 Licencia

Este proyecto está bajo la licencia ISC.

## 👨‍💻 Autor

Desarrollado con ❤️ usando Vue.js, Nuxt.js y mucha creatividad.

---

## 🎉 ¡Disfruta de la aplicación!

Si te gusta este proyecto, no olvides dar una ⭐

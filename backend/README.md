# 🎮 GameTracker Backend API

## 📋 Descripción
Backend RESTful para GameTracker construido con Express.js y MongoDB Atlas.

## 🚀 Características

### 🔐 Autenticación
- Registro de usuarios con bcrypt
- Login con JWT tokens
- Middleware de autenticación
- Tokens expiran en 7 días

### 🎮 Gestión de Juegos
- CRUD completo para juegos
- Operaciones protegidas por JWT
- Relaciones con usuarios

### ⭐ Sistema de Reseñas
- Crear y leer reseñas
- Relaciones con usuarios y juegos
- Calificación de 1-5 estrellas

### 🛡️ Seguridad
- Helmet para headers de seguridad
- CORS configurado para frontend
- Rate limiting (100 peticiones/15min)
- Validación de datos de entrada
- Manejo de errores global

### 📊 Base de Datos
- MongoDB Atlas con Prisma ORM
- Schema optimizado para rendimiento
- Relaciones bien definidas

## 📁 Estructura del Proyecto

```
backend/
├── server.js          # Servidor Express principal
├── .env              # Variables de entorno
├── package.json        # Dependencias y scripts
└── README.md          # Este archivo
```

## 🔧 Instalación

1. **Instalar dependencias**:
```bash
cd backend
npm install
```

2. **Configurar variables de entorno**:
```bash
cp .env.example .env
# Editar .env con tus credenciales de MongoDB Atlas
```

3. **Iniciar servidor**:
```bash
npm run dev     # Desarrollo con nodemon
npm start      # Producción
```

## 🌐 Endpoints de la API

### Autenticación
- `POST /api/auth/register` - Registro de nuevos usuarios
- `POST /api/auth/login` - Inicio de sesión y generación de token

### Juegos
- `GET /api/games` - Obtener todos los juegos del usuario autenticado
- `POST /api/games` - Crear un nuevo juego
- `PUT /api/games/:id` - Actualizar un juego existente
- `DELETE /api/games/:id` - Eliminar un juego

### Reseñas
- `GET /api/games/:id/reviews` - Obtener todas las reseñas de un juego
- `POST /api/games/:id/reviews` - Crear una nueva reseña

### Sistema
- `GET /api/health` - Salud del servidor

## 🔑 Autenticación

Todas las rutas excepto `/api/health` y `/api/auth` requieren un token JWT en el header:

```
Authorization: Bearer <tu-jwt-token>
```

## 📝 Ejemplos de Uso

### Registro de Usuario
```bash
curl -X POST http://localhost:3001/api/auth/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123",
    "name": "Usuario Ejemplo"
  }'
```

### Login
```bash
curl -X POST http://localhost:3001/api/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "usuario@ejemplo.com",
    "password": "password123"
  }'
```

### Obtener Juegos (con token)
```bash
curl -X GET http://localhost:3001/api/games \\
  -H "Authorization: Bearer <tu-jwt-token>"
```

## 🚀 Deploy

### Opciones de Deploy:
1. **Vercel** - Recomendado para Node.js
2. **Railway** - Bueno para proyectos pequeños
3. **Render** - Opción gratuita disponible
4. **Heroku** - Con plan hobby gratuito

### Variables de Entorno para Producción:
- `NODE_ENV=production`
- `MONGODB_ATLAS_URI` - Tu cadena real de Atlas
- `JWT_SECRET` - Secreto fuerte y único
- `FRONTEND_URL` - URL de tu frontend en producción

## 🔧 Scripts Disponibles

- `npm run dev` - Iniciar servidor de desarrollo
- `npm start` - Iniciar servidor de producción
- `npm test` - Ejecutar pruebas (si aplica)

## 🛠️ Manejo de Errores

El servidor incluye manejo robusto de errores:
- Validación de datos de entrada
- Autenticación de usuarios
- Conexión a base de datos
- Rate limiting
- Logging completo

## 📚 Documentación Adicional

Para más detalles sobre la estructura de la base de datos, revisa el schema de Prisma en el proyecto frontend.

---

**🎮 GameTracker Backend** - Construido con ❤️ por Layla Sarmiento
# 🎮 GameTracker - Tu Biblioteca Personal de Videojuegos

## 📋 Descripción del Proyecto

GameTracker es una aplicación web completa para gestionar tu biblioteca personal de videojuegos, inspirada en el diseño de Netflix pero enfocada en el gaming. Permite organizar, reseñar y explorar tu colección de juegos de manera intuitiva y visualmente atractiva.

## 🚀 Características Principales

### 🎮 Gestión de Juegos
- **Biblioteca personal**: Agrega, edita y elimina juegos
- **Sistema de reseñas**: Escribe reseñas detalladas con calificación de estrellas
- **Estadísticas avanzadas**: Horas jugadas, juegos completados, logros
- **Búsqueda inteligente**: Filtrado por título, género, plataforma y estado
- **Categorías dinámicas**: "Lo Nuevo", "Jugados Recientemente", "Mejor Valorados"

### 🎨 UI/UX Profesional
- **Diseño Netflix**: Interfaz oscura con acentos rojos característicos
- **Carruseles horizontales**: Navegación suave tipo Netflix
- **Bento Box Layout**: Estadísticas visuales en cuadrícula moderna
- **Animaciones fluidas**: Transiciones suaves y efectos hover
- **Responsive Design**: Perfecta adaptación a móviles y escritorio

### 🔧 Características Técnicas
- **Frontend**: Next.js 15, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Node.js, Express, MongoDB Atlas, Prisma ORM
- **Autenticación**: JWT tokens con expiración segura
- **API RESTful**: Endpoints completos para CRUD de juegos y reseñas
- **Base de Datos**: MongoDB Atlas con schema optimizado
- **Deploy**: GitHub Pages para frontend, opciones múltiples para backend

## 📁 Estructura del Proyecto

```
game-tracker/
├── 📂 frontend/                 # Aplicación Next.js
│   ├── src/
│   │   ├── app/             # Páginas y rutas
│   │   │   ├── page.tsx     # Página principal con carruseles
│   │   │   ├── perfil/       # Perfil con estadísticas
│   │   │   └── layout.tsx    # Layout principal
│   │   ├── components/        # Componentes React
│   │   │   ├── ui/          # Componentes shadcn/ui
│   │   │   ├── navbar.tsx   # Navegación tipo Netflix
│   │   │   ├── game-card.tsx # Tarjetas de juegos
│   │   │   ├── game-carousel.tsx # Carruseles horizontales
│   │   │   ├── game-form.tsx # Formulario de juegos
│   │   │   └── game-detail-modal.tsx # Modal de detalles
│   │   ├── lib/              # Utilidades y servicios
│   │   │   ├── api.ts       # Cliente Axios para backend
│   │   │   └── db.ts       # Cliente Prisma
│   │   └── hooks/            # Hooks personalizados
│   │       └── use-toast.ts # Sistema de notificaciones
│   ├── public/              # Imágenes estáticas
│   ├── prisma/             # Schema de base de datos
│   └── package.json        # Dependencias y scripts
│
├── 📂 backend/                  # Servidor Node.js + Express
│   ├── server.js           # Servidor principal con API RESTful
│   ├── .env               # Variables de entorno
│   ├── package.json        # Dependencias de backend
│   └── README.md           # Documentación del backend
│
├── 📂 shared/                   # Tipos y utilidades compartidas
│
├── 📂 scripts/                  # Scripts de utilidad
│   └── setup-atlas.js    # Script de ayuda para configurar Atlas
│
├── 📄 ATLAS_SETUP.md           # Guía detallada para configurar MongoDB Atlas
├── 📄 README.md              # Este archivo
└── 📄 .gitignore              # Archivos ignorados por Git
```

## 🛠️ Stack Tecnológico

### Frontend
- **Framework**: Next.js 15 con App Router
- **Lenguaje**: TypeScript 5
- **Estilos**: Tailwind CSS 4
- **UI Components**: shadcn/ui (New York style)
- **Estado**: React Hooks + Zustand
- **Query Data**: TanStack Query
- **Autenticación**: NextAuth.js (configurado)
- **Íconos**: Lucide React

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Base de Datos**: MongoDB Atlas
- **ORM**: Prisma Client
- **Autenticación**: JWT con bcrypt
- **Validación**: Express-validator
- **Seguridad**: Helmet, CORS, Rate Limiting

### DevOps
- **Control de Versiones**: Git con commits semánticos
- **Frontend Deploy**: GitHub Pages
- **Backend Deploy**: Vercel/Railway/Render
- **Environment**: Variables de entorno configuradas

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+ 
- npm o yarn
- Cuenta en MongoDB Atlas
- Git configurado

### 1. Configurar MongoDB Atlas
```bash
# Ejecutar el script de ayuda
node scripts/setup-atlas.js

# O seguir manualmente la guía en ATLAS_SETUP.md
```

### 2. Instalar Dependencias
```bash
# Frontend
npm install

# Backend
cd backend && npm install
```

### 3. Configurar Variables de Entorno
```bash
# Frontend (.env)
NEXT_PUBLIC_API_URL=http://localhost:3001

# Backend (backend/.env)
MONGODB_ATLAS_URI=tu-cadena-de-conexion
JWT_SECRET=tu-secreto-jwt
```

### 4. Iniciar Aplicación
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd backend && npm run dev
```

## 🌐 Endpoints de la API

### Autenticación
- `POST /api/auth/register` - Registro de usuarios
- `POST /api/auth/login` - Login y generación de token

### Juegos
- `GET /api/games` - Obtener juegos del usuario
- `POST /api/games` - Crear nuevo juego
- `PUT /api/games/:id` - Actualizar juego existente
- `DELETE /api/games/:id` - Eliminar juego

### Reseñas
- `GET /api/games/:id/reviews` - Obtener reseñas de un juego
- `POST /api/games/:id/reviews` - Crear nueva reseña

### Sistema
- `GET /api/health` - Salud del servidor

## 🎯 Flujo de Usuario

1. **Registro**: El usuario crea una cuenta con email y contraseña
2. **Login**: Inicia sesión y recibe un token JWT
3. **Biblioteca**: Agrega juegos a su colección personal
4. **Exploración**: Descubre nuevos juegos en las categorías destacadas
5. **Reseñas**: Escribe y lee reseñas de otros usuarios
6. **Estadísticas**: Visualiza su progreso y logros

## 📱 Características Implementadas

### ✅ Completadas
- [x] UI/UX tipo Netflix con carruseles
- [x] Sistema completo de gestión de biblioteca
- [x] Sistema de reseñas con calificación
- [x] Búsqueda y filtros avanzados
- [x] Estadísticas personales y logros
- [x] Modo oscuro personalizado
- [x] Diseño responsive mobile-first
- [x] Animaciones y transiciones fluidas
- [x] Backend API RESTful completo
- [x] Autenticación con JWT
- [x] MongoDB Atlas integration
- [x] Footer personalizado con créditos

### 🔄 En Progreso
- [ ] Integración completa con MongoDB Atlas
- [ ] Deploy en GitHub Pages
- [ ] Deploy del backend en producción
- [ ] Testing completo y validación

## 🎮 Créditos

**Desarrollado por**: Layla Sarmiento  
**País**: Ecuador  
**Año**: 2024

**Tecnologías utilizadas**:
- Next.js 15, TypeScript, Tailwind CSS
- Node.js, Express, MongoDB Atlas
- Prisma ORM, shadcn/ui
- Lucide React Icons

---

**🎮 GameTracker** - Tu biblioteca personal de videojuegos, construida con ❤️

*Inspired by the best gaming platforms, built for gamers by a gamer.*
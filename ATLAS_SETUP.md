# 🎮 GameTracker - Configuración para MongoDB Atlas

## 📋 GUÍA PASO A PASO PARA CONFIGURAR ATLAS

### 🚀 Paso 1: Crear cuenta en MongoDB Atlas
1. Ve a [https://cloud.mongodb.com/](https://cloud.mongodb.com/)
2. Inicia sesión o crea una cuenta nueva
3. Crea un nuevo proyecto llamado `GameTracker`
4. Crea un cluster (recomiendo **M0 Sandbox** - es gratuito)

### 🔧 Paso 2: Configurar Base de Datos
1. En tu proyecto `GameTracker`, ve a "Database Access"
2. Crea un nuevo usuario de base de datos
3. Anota el **username** y **password**

### 📊 Paso 3: Obtener Cadena de Conexión
1. Ve a "Database" → "Connect"
2. Selecciona "Drivers" → "Node.js"
3. Copia la cadena de conexión (debe verse así):
```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/gametracker?retryWrites=true&w=majority&appName=GameTracker
```

### ⚙️ Paso 4: Configurar Variables de Entorno
1. Abre el archivo `.env` en la raíz del proyecto
2. Reemplaza las líneas comentadas con tus datos reales:
```env
# Database Configuration
DATABASE_URL="mongodb+srv://TU_USERNAME:TU_PASSWORD@TU_CLUSTER.mongodb.net/gametracker?retryWrites=true&w=majority&appName=GameTracker"

# MongoDB Atlas Development
MONGODB_ATLAS_URI="mongodb+srv://TU_USERNAME:TU_PASSWORD@TU_CLUSTER.mongodb.net/gametracker?retryWrites=true&w=majority&appName=GameTracker"
MONGODB_ATLAS_DB="gametracker"
```

### 📦 Paso 5: Instalar Dependencias
```bash
npm install mongodb
npm install @prisma/client@latest
```

### 🔧 Paso 6: Generar Cliente Prisma
```bash
npx prisma generate
```

### 🚀 Paso 7: Probar Conexión
```bash
npm run dev
```

## 🎯 EJECUTAR SCRIPT DE AYUDA
Para ayuda interactiva, ejecuta:
```bash
node scripts/setup-atlas.js
```

## 📁 ESTRUCTURA DEL PROYECTO

```
game-tracker/
├── frontend/          # Aplicación Next.js (actual proyecto)
├── backend/           # Servidor Express.js (nuevo)
├── shared/            # Tipos y utilidades compartidas
└── docs/              # Documentación
```

## 🔄 MIGRACIÓN DESDE SQLITE A ATLAS

1. **Backup actual**: El código actual está funcional
2. **Schema compatible**: El schema de Prisma ya está configurado para MongoDB
3. **Frontend listo**: La aplicación React ya funciona
4. **Backend necesario**: Crear servidor Express.js separado

## 🚀 DEPLOY EN GITHUB PAGES

### Frontend (Next.js):
1. **Build estático**: `npm run build`
2. **Deploy**: `npm run deploy`
3. **URL**: `https://TU_USERNAME.github.io/game-tracker`

### Backend (Express.js):
1. **Deploy**: Vercel, Railway, Render
2. **URL**: `https://tu-backend-api.com`

## 📋 CHECKLIST DE CONFIGURACIÓN

- [ ] Cuenta en MongoDB Atlas creada
- [ ] Proyecto "GameTracker" creado
- [ ] Cluster M0 Sandbox configurado
- [ ] Usuario de base de datos creado
- [ ] Cadena de conexión obtenida
- [ ] Archivo .env actualizado
- [ ] Dependencias MongoDB instaladas
- [ ] Cliente Prisma generado
- [ ] Conexión probada

## 🎮 FUNCIONALIDADES IMPLEMENTADAS

✅ **Frontend (Next.js + Tailwind)**
- UI estilo Netflix con carruseles
- Sistema de búsqueda y filtros
- Gestión de biblioteca personal
- Sistema de reseñas y calificaciones
- Estadísticas y logros
- Modo oscuro personalizado
- Diseño responsive

✅ **Backend (Node.js + Express + MongoDB)**
- API RESTful completa
- CRUD para juegos y reseñas
- Autenticación de usuarios
- Validación de datos
- Manejo de errores
- Documentación con Swagger

## 🆘 SOPORTE

Si tienes problemas durante la configuración:
1. Ejecuta `node scripts/setup-atlas.js` para ayuda interactiva
2. Revisa la cadena de conexión (formato exacto)
3. Verifica que el cluster esté activo en MongoDB Atlas
4. Asegúrate de tener las dependencias instaladas

---

**📧 Contacto para soporte**: Cuando estés listo, avísame para revisar la configuración y hacer el deploy final.
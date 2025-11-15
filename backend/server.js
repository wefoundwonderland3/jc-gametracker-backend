const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const { PrismaClient } = require('@prisma/client');

const app = express();
const PORT = process.env.PORT || 3001;

// Inicialización de Prisma con MongoDB Atlas
const prisma = new PrismaClient({
  datasources: {
    db: {
      provider: 'mongodb',
      url: process.env.MONGODB_ATLAS_URI || process.env.DATABASE_URL
    }
  }
});

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://tu-username.github.io'] 
    : ['http://localhost:3000'],
  credentials: true
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // límite de 100 peticiones por ventana
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key-change-in-production';

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

// Rutas de autenticación
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Verificar si el usuario ya existe
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hashear contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        totalHours: 0,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    // Generar token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }

    // Buscar usuario
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Verificar contraseña
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generar token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Rutas para juegos
app.get('/api/games', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;
    
    const games = await prisma.game.findMany({
      where: { userId },
      include: {
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(games);
  } catch (error) {
    console.error('Error fetching games:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/games', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;
    const gameData = req.body;

    const game = await prisma.game.create({
      data: {
        ...gameData,
        userId,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    res.status(201).json(game);
  } catch (error) {
    console.error('Error creating game:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.put('/api/games/:id', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;
    const gameData = req.body;

    // Verificar que el juego pertenece al usuario
    const existingGame = await prisma.game.findFirst({
      where: { 
        id,
        userId 
      }
    });

    if (!existingGame) {
      return res.status(404).json({ error: 'Game not found' });
    }

    const game = await prisma.game.update({
      where: { id },
      data: {
        ...gameData,
        updatedAt: new Date()
      }
    });

    res.json(game);
  } catch (error) {
    console.error('Error updating game:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.delete('/api/games/:id', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;

    // Verificar que el juego pertenece al usuario
    const existingGame = await prisma.game.findFirst({
      where: { 
        id,
        userId 
      }
    });

    if (!existingGame) {
      return res.status(404).json({ error: 'Game not found' });
    }

    await prisma.game.delete({
      where: { id }
    });

    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    console.error('Error deleting game:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Rutas para reseñas
app.get('/api/games/:id/reviews', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    const reviews = await prisma.review.findMany({
      where: { gameId: id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(reviews);
  } catch (error) {
    console.error('Error fetching reviews:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/games/:id/reviews', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.user;
    const { id } = req.params;
    const reviewData = req.body;

    const review = await prisma.review.create({
      data: {
        ...reviewData,
        gameId: id,
        userId,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    });

    res.status(201).json(review);
  } catch (error) {
    console.error('Error creating review:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Ruta de salud
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'GameTracker API',
    version: '1.0.0'
  });
});

// Manejo de errores global
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Iniciar servidor
const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Conectado a MongoDB Atlas');
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
    
    app.listen(PORT, () => {
      console.log(`🎮 GameTracker API ready at http://localhost:${PORT}`);
      console.log('📚 Endpoints disponibles:');
      console.log('   POST /api/auth/register - Registro de usuarios');
      console.log('   POST /api/auth/login - Inicio de sesión');
      console.log('   GET /api/games - Obtener juegos del usuario');
      console.log('   POST /api/games - Crear nuevo juego');
      console.log('   PUT /api/games/:id - Actualizar juego');
      console.log('   DELETE /api/games/:id - Eliminar juego');
      console.log('   GET /api/games/:id/reviews - Obtener reseñas de un juego');
      console.log('   POST /api/games/:id/reviews - Crear reseña');
      console.log('   GET /api/health - Salud del servidor');
    });
  } catch (error) {
    console.error('❌ Error conectando a MongoDB Atlas:', error);
    console.error('📋 Verifica tu cadena de conexión en el archivo .env');
    process.exit(1);
  }
};

startServer();
#!/usr/bin/env node

/**
 * Script para ayudar a configurar MongoDB Atlas
 * Ejecutar con: node scripts/setup-atlas.js
 */

const readline = require('readline');
const fs = require('fs');

async function setupAtlas() {
  console.log('🚀 Configuración de MongoDB Atlas para GameTracker\n');
  
  console.log('\n📋 PASOS PARA CONFIGURAR ATLAS:\n');
  
  console.log('1. Ve a https://cloud.mongodb.com/');
  console.log('2. Inicia sesión o crea una cuenta');
  console.log('3. Crea un nuevo proyecto llamado "GameTracker"');
  console.log('4. Crea un cluster (M0 Sandbox es gratuito para desarrollo)');
  console.log('5. Crea un usuario de base de datos');
  console.log('6. Obtén la cadena de conexión\n');
  
  console.log('\n🔗 Estructura de la cadena de conexión:');
  console.log('mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority&appName=GameTracker');
  
  console.log('\n⚙️  Una vez tengas la cadena de conexión:');
  console.log('a. Actualiza el archivo .env con:');
  console.log('   DATABASE_URL="tu-cadena-de-conexion-aqui"');
  console.log('   MONGODB_ATLAS_URI="tu-cadena-de-conexion-aqui"');
  console.log('   MONGODB_ATLAS_DB="nombre-de-tu-base-de-datos"');
  
  console.log('\nb. Instala las dependencias:');
  console.log('   npm install mongodb');
  console.log('   npm install @prisma/client@latest');
  
  console.log('\nc. Genera el cliente de Prisma:');
  console.log('   npx prisma generate');
  
  console.log('\nd. Reinicia el servidor de desarrollo:');
  console.log('   npm run dev');
  
  console.log('\n📝 ¿Necesitas ayuda con algún paso?');
  console.log('✅ Sí - Te ayudaré con cada paso');
  console.log('❌ No - Continuaré con la configuración del backend');
  
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  const answer = await new Promise((resolve) => {
    rl.question('\n¿Necesitas ayuda con la configuración? (s/n): ', (answer) => {
      rl.close();
      resolve(answer.toLowerCase());
    });
  });
  
  if (answer === 's') {
    console.log('\n🎯 Perfecto! Te guiaré paso a paso...');
    console.log('📧 Por favor, sigue las instrucciones anteriores y cuando tengas la cadena de conexión, avísame para continuar.');
    console.log('⏳ Esperando tu cadena de conexión de Atlas...\n');
    
    // Esperar a que el usuario tenga la cadena
    await waitForConnectionString();
  } else {
    console.log('\n👍 Entendido! Puedes seguir las instrucciones cuando estés listo.');
    console.log('📌 Recuerda: La cadena de conexión se ve así:');
    console.log('   mongodb+srv://username:password@cluster.mongodb.net/gametracker?retryWrites=true&w=majority&appName=GameTracker');
  }
  
  process.exit(0);
}

function waitForConnectionString() {
  return new Promise((resolve) => {
    // Simulación de espera - en un caso real, esto sería interactivo
    console.log('💡 Cuando tengas tu cadena de conexión, simplemente:');
    console.log('   1. Edita el archivo .env');
    console.log('   2. Reemplaza las líneas comentadas con tus datos reales');
    console.log('   3. Ejecuta: npm install mongodb @prisma/client@latest');
    console.log('   4. Ejecuta: npx prisma generate');
    console.log('   5. Ejecuta: npm run dev');
    console.log('\n⏱️ El proyecto está listo para funcionar con MongoDB Atlas!\n');
    
    setTimeout(resolve, 5000); // Espera 5 segundos
  });
}

setupAtlas().catch(console.error);
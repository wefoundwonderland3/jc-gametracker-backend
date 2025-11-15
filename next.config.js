const nextConfig = {
  output: "standalone",
  /* config options here */
  // 禁用 Next.js 热重载，由 nodemon 处理重编译
  reactStrictMode: false,
  // Configuración de imágenes para permitir dominios externos
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'jw.org',
      },
      {
        protocol: 'https',
        hostname: '**', // Permitir todos los dominios HTTPS
      },
      {
        protocol: 'http',
        hostname: '**', // Permitir todos los dominios HTTP
      }
    ],
    domains: [
      'jw.org',
      'localhost',
    ],
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // 禁用 webpack 的热模块替换
      config.watchOptions = {
        ignored: ["**/*"], // 忽略所有文件变化
      };
    }
    return config;
  },
  eslint: {
    // 构建时忽略ESLint错误
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
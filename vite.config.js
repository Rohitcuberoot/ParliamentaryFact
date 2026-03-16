/* eslint-disable no-undef */
import { defineConfig, transformWithEsbuild } from 'vite';
import react from '@vitejs/plugin-react-swc';
import dotenv from 'dotenv';
import jsconfigPaths from "vite-jsconfig-paths";

export default ({ mode }) => {
  const envFile = `./.env.${mode}`;
  const envResult = dotenv.config({ path: envFile });
  const fileEnv = envResult.parsed || {};

  const getEnv = (key, fallback) =>
    fileEnv[key] ?? process.env[key] ?? fallback;

  const apiTarget = String(getEnv('API_ENDPOINT', 'http://localhost:4001')).replace(/\/+$/, '');
  
  return defineConfig({
    plugins: [
      {
        name: 'treat-js-files-as-jsx',
        async transform(code, id) {
          if (!id.match(/src\/.*\.js$/)) return null;

          // Use the exposed transform from vite, instead of directly
          // transforming with esbuild
          return transformWithEsbuild(code, id, {
            loader: 'jsx',
            jsx: 'automatic',
          });
        },
      },
      react(),
      jsconfigPaths(),
    ],

    define: {
      'process.env': {
        DEBUG: getEnv('DEBUG', process.env.DEBUG) === 'true',
        APP_HOST: getEnv('APP_HOST', process.env.APP_HOST),
        APP_PORT: getEnv('APP_PORT', process.env.APP_PORT),
        API_ENDPOINT: getEnv('API_ENDPOINT', process.env.API_ENDPOINT),
        BACKEND_IMAGE_URL: getEnv('BACKEND_IMAGE_URL', process.env.BACKEND_IMAGE_URL),
      },
    },

    server: {
      host: getEnv('APP_HOST', process.env.APP_HOST),
      port: Number(getEnv('APP_PORT', process.env.APP_PORT)),
      proxy: {
        '/API': {
          target: apiTarget,
          changeOrigin: true,
          secure: false,
        },
        '/admin': {
          target: apiTarget,
          changeOrigin: true,
          secure: false,
        },
      },
    },

    optimizeDeps: {
      force: true,
      esbuildOptions: {
        loader: {
          '.js': 'jsx',
        },
      },
      include: ['@mui/icons-material', '@mui/material', '@emotion/react', '@emotion/styled', '@mui/x-charts/BarChart'],
    },
  });
};

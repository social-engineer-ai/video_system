import {defineConfig} from 'vite';
import motionCanvas from '@motion-canvas/vite-plugin';
import ffmpeg from '@motion-canvas/ffmpeg';

export default defineConfig({
  plugins: [
    motionCanvas.default({
      project: ['./src/project.ts'],
    }),
    ffmpeg.default(),
  ],
  server: {
    port: 9000,
    host: true,
  },
  build: {
    outDir: './output',
  },
});

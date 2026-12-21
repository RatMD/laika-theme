import fs from 'node:fs';
import path from 'node:path';
import vue from '@vitejs/plugin-vue';
import laika from "@rat.md/laika/vite";
import dotenv from 'dotenv';
import laravel from 'laravel-vite-plugin';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(() => {
    const envPath = path.resolve(__dirname, '.env')
    if (fs.existsSync(envPath)) {
        dotenv.config({ path: envPath })
    }

    function env(key: string, defaultValue: unknown = null) {
        if (key in process.env) {
            return process.env[key];
        } else {
            return defaultValue;
        }
    }

    return {
        // October resolves the theme's public path from the manifest at runtime.
        base: './',
        publicDir: false,
        css: {
            preprocessorOptions: {
                scss: {
                    silenceDeprecations: ["global-builtin"],
                },
            },
        },
        plugins: [
            laika(),
            laravel({
                input: [
                    'resources/theme.ts'
                ],
                hotFile: path.join(__dirname, 'assets', '.hot'),
                refresh: {
                    paths: [
                        './**/*',
                    ]
                },
            }),
            vue(),
        ],
        build: {
            manifest: true,
            outDir: path.resolve(__dirname, 'assets/build'),
            emptyOutDir: true,
            rollupOptions: {
                output: {
                    manualChunks: (id: string) => id.includes('node_modules') ? 'vendor' : void 0
                },
            }
        },
        resolve: {
            alias: {
                '@': __dirname,
            },
            dedupe: ["vue", "@vue/runtime-core"],
        },
        server: {
            cors: true,
            host: env('VITE_HOST', '0.0.0.0'),
            hmr: {
                host: env('VITE_HOST', '0.0.0.0'),
            },
            allowedHosts: env('VITE_HOST', null) ? [ env('VITE_HOST') ] : [],
            https: ['true', '1'].includes(String(env('VITE_HTTPS')).toLowerCase()) ? {
                key: fs.readFileSync(env('VITE_HTTPS_KEY') as string, 'utf-8'),
                cert: fs.readFileSync(env('VITE_HTTPS_CERT') as string, 'utf-8'),
            }: void 0
        }
    } as any;
});

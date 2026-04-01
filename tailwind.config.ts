import type { Config } from 'tailwindcss';

const config: Config = {
    darkMode: 'class',
    content: [
        './src/app/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}'
    ],
    theme: {
        extend: {
            colors: {
                bakery: {
                    cream: '#FFF5EE',
                    blush: '#f8d4d6',
                    latte: '#d5b7a8',
                    cocoa: '#8a5a46',
                    sage: '#9bb6a4'
                }
            },
            boxShadow: {
                soft: '0 20px 60px rgba(137, 103, 90, 0.12)'
            }
        }
    },
    plugins: []
};

export default config;

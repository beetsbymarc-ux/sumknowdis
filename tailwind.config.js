/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#0A0A14', // Deep Void
                primary: '#0A0A14',
                accent: '#7B61FF',     // Plasma
                text: '#F0EFF4',       // Ghost
                surface: '#18181B',    // Graphite
            },
            fontFamily: {
                heading: ['Sora', 'sans-serif'],
                drama: ['"Instrument Serif"', 'serif'],
                data: ['"Fira Code"', 'monospace'],
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '3rem',
            },
            animation: {
                'scan': 'scan 3s ease-in-out infinite',
                'pulse-path': 'pulse-path 2s ease-in-out infinite',
            },
            keyframes: {
                scan: {
                    '0%': { top: '0%', opacity: '0.8' },
                    '50%': { top: '90%', opacity: '0.4' },
                    '100%': { top: '0%', opacity: '0.8' },
                },
                'pulse-path': {
                    '0%': { strokeDashoffset: '200' },
                    '50%': { strokeDashoffset: '0' },
                    '100%': { strokeDashoffset: '-200' },
                },
            },
        },
    },
    plugins: [],
}

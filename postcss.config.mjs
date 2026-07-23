const config = {
    theme: {
        extend: {
            // sans: ['Inter', 'sans-serif'],

            // Add the three test fonts
            jost: ['Jost', 'sans-serif'],
            figtree: ['Figtree', 'sans-serif'],
            outfit: ['Outfit', 'sans-serif'],
        },
    },
    plugins: {
        "@tailwindcss/postcss": {},
    },
};

export default config;
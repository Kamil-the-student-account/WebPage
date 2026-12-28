module.exports = {
    darkMode: 'class',
    content: ['./szablony/*.{js,html}', './js/*.js'],
    theme: {
        extend: {
            colors: {
                obsidian: '#0C0C0D',
                surface: '#151516',
                surfaceHover: '#1B1B1D',
                ink: '#EDEDED',
                muted: '#8E8E93',
                coral: '#FF7A59',
                coralHover: '#FF8D70'
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'monospace']
            },
            boxShadow: {
                'coral-glow': '0 0 34px -6px rgba(255, 122, 89, 0.28)',
                'card-elevated': '0 16px 42px -15px rgba(0, 0, 0, 0.72)'
            }
        }
    }
};

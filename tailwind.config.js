/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      colors: {
        nk: {
          black:    '#111111',
          gray90:   '#1c1c1c',
          gray70:   '#4a4a4a',
          gray50:   '#888888',
          gray30:   '#c8c8c8',
          gray15:   '#e8e8e8',
          gray07:   '#f4f4f2',
          white:    '#fafaf8',
          yellow:   '#e8c84a',
          yellowD:  '#c9a82e',
          yellowL:  '#f5df80',
          purple:   '#5b4fcf',
          purpleD:  '#4a3fb8',
        },
      },
      fontFamily: {
        display: ['"DM Serif Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
      keyframes: {
        fadeDown: {
          '0%':   { opacity: '0', transform: 'translateY(-16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        floatPlane: {
          '0%,100%': { transform: 'translateY(0) rotate(-1deg)' },
          '50%':     { transform: 'translateY(-14px) rotate(1deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'fade-down':      'fadeDown 0.6s cubic-bezier(0.16,1,0.3,1) both',
        'fade-up':        'fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s both',
        'fade-up-pill':   'fadeUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.4s both',
        'fade-up-stat1':  'fadeUp 1.0s cubic-bezier(0.16,1,0.3,1) 0.5s both',
        'fade-up-stat2':  'fadeUp 1.0s cubic-bezier(0.16,1,0.3,1) 0.6s both',
        'fade-up-stat3':  'fadeUp 1.0s cubic-bezier(0.16,1,0.3,1) 0.7s both',
        'float-plane':    'floatPlane 5s ease-in-out infinite',
        'marquee':        'marquee 28s linear infinite',
      },
      boxShadow: {
        widget:    '0 8px 40px rgba(0,0,0,.07), 0 1px 3px rgba(0,0,0,.04)',
        purple:    '0 4px 20px rgba(91,79,207,.30)',
        'purple-lg': '0 8px 28px rgba(91,79,207,.40)',
        member:    '0 32px 80px rgba(0,0,0,.40)',
        phone:     '0 32px 80px rgba(0,0,0,.25)',
        card:      '0 16px 48px rgba(0,0,0,.08)',
      },
      backgroundImage: {
        'grid-faint':     'linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px)',
        'grid-faintest':  'linear-gradient(rgba(255,255,255,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.03) 1px,transparent 1px)',
        'dest-phuket':    'linear-gradient(135deg,#1a3a4a,#2b6888,#4a9ab5,#7cc4d4)',
        'dest-chiangmai': 'linear-gradient(135deg,#1e3a22,#2d5e34,#4a8c52,#8ab89a)',
        'dest-hatyai':    'linear-gradient(135deg,#3a2010,#7a4020,#c06030,#e8a060)',
        'dest-krabi':     'linear-gradient(135deg,#0a2848,#104878,#2878b0,#60b0d8)',
        'dest-udon':      'linear-gradient(135deg,#281428,#583868,#806090,#b090c0)',
        'dest-nanjing':   'linear-gradient(135deg,#3a0808,#780018,#b83028,#e06858)',
        'promo-sale':     'linear-gradient(135deg,#c8a020,#e8c84a,#f0d878)',
        'promo-flash':    'linear-gradient(135deg,#1a1a1a,#333333)',
        'promo-member':   'linear-gradient(135deg,#2a2040,#4a3888,#7060b0)',
        'member-card':    'linear-gradient(135deg,#e8c84a,#c9a82e,#b08820)',
        'card-overlay':   'linear-gradient(to top,rgba(0,0,0,.72) 0%,rgba(0,0,0,.1) 55%,transparent 100%)',
        'phone-hero-bg':  'linear-gradient(135deg,#2a1a40,#5040a0)',
      },
      backgroundSize: {
        grid: '48px 48px',
        'grid-lg': '64px 64px',
      },
    },
  },
  plugins: [],
}

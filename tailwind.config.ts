import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FDF6EC',
        peach: '#FCEBD5',
        coral: '#EE5A36',
        coralDark: '#D8431F',
        amber: '#F4A623',
        teal: '#1A9E8F',
        ink: '#1F1B16',
        charcoal: '#2B2B2B',
        bodyGray: '#6B6B6B',
        hairline: '#E7E1D6',
      },
      fontFamily: {
        heading: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      borderRadius: {
        pill: '999px',
        card: '16px',
      },
      backgroundImage: {
        // Shared gradient hero used on both blog pages.
        'hero-gradient':
          'radial-gradient(circle at 10% 20%, #d7f0e6 0%, transparent 40%), radial-gradient(circle at 85% 15%, #fbd9c9 0%, transparent 45%), radial-gradient(circle at 95% 60%, #f7a58f 0%, transparent 35%), #FDF6EC',
      },
      maxWidth: {
        prose: '720px',
        shell: '1180px',
      },
    },
  },
  plugins: [],
};

export default config;

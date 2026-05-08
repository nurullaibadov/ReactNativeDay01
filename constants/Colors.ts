const tintColorLight = '#FF5A33';
const tintColorDark = '#FF8E33';

export default {
  light: {
    text: '#1A1A1A',
    background: '#FDFDFD',
    tint: tintColorLight,
    tabIconDefault: '#C7C7CC',
    tabIconSelected: tintColorLight,
    card: '#FFFFFF',
    border: '#F2F2F7',
    notification: '#FF5A33',
    primary: '#FF5A33',
    secondary: '#8E44AD', // Royal Purple for premium feel
    accent: '#00D2FF',    // Cyber Cyan
    muted: '#8E8E93',
  },
  dark: {
    text: '#FFFFFF',
    background: '#0A0A0A', // Deeper black
    tint: tintColorDark,
    tabIconDefault: '#48484A',
    tabIconSelected: tintColorDark,
    card: '#1C1C1E',
    border: '#38383A',
    notification: '#FF8E33',
    primary: '#FF8E33',
    secondary: '#9B59B6', // Lighter Purple for dark mode
    accent: '#34E89E',    // Neon Green/Seafoam
    muted: '#8E8E93',
  },
};

import { useTheme } from '../context/ThemeContex';

export function ThemePreview() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <p
      style={{
        padding: '16px',
        backgroundColor: isDark ? '#222222' : '#eeeeee',
      }}
    >
      Tema Sekarang : {theme}
    </p>
  );
}

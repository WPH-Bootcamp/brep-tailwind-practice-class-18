import { ThemePreview } from './1-Theme/component/ThemePreview';
import { useTheme } from './1-Theme/context/ThemeContex';
import { ThemeProvider } from './1-Theme/context/ThemeProvider';

import { AuthProvider } from './2-Auth/context/AuthProvider';
import { useAuth } from './2-Auth/context/AuthContext';
import { Profile } from './2-Auth/component/Profile';

export {
  ThemePreview,
  useTheme,
  ThemeProvider,
  AuthProvider,
  useAuth,
  Profile,
};

import { CoounterReducer, FormReducer } from './materi/1-useReducer';
import {
  Profile,
  ThemePreview,
  useTheme,
  useAuth,
} from './materi/2-useContext';

function App() {
  const { toggleTheme } = useTheme();
  const { login, logout } = useAuth();

  return (
    <div>
      {/* Materi 1 - useReducer */}
      <CoounterReducer />
      <FormReducer />

      {/* Materi 2 - useContext */}
      <ThemePreview />
      <Profile />
      <button onClick={toggleTheme}>Ganti Tema</button>

      <button onClick={login}>Login</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default App;

import { useAuth } from '../context/AuthContext';

export function Profile() {
  const { user } = useAuth();

  return <p>Halo, {user?.name ?? 'Guest'}</p>;
}

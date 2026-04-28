import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/lib/store';

export default function LibraryHome() {
  const navigate = useNavigate();
  const currentUser = useAppStore(state => state.currentUser);

  useEffect(() => {
    if (currentUser) {
      navigate('/library/dashboard', { replace: true });
    } else {
      navigate('/library/auth', { replace: true });
    }
  }, [currentUser, navigate]);

  return <div className="flex flex-1 items-center justify-center">Loading Library Module...</div>;
}

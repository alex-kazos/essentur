import { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Define a custom User type to replace the Supabase User type
interface CustomUser {
  id: string;
  email?: string | null;
  username?: string | null;
}

interface AuthContextType {
  user: CustomUser | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CustomUser | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Placeholder for authentication - replace with your preferred auth method
    const checkAuth = () => {
      // For demo, set up a mock user or integrate with a different auth system
      // This simulates a user being logged in or not
      const mockUser = localStorage.getItem('user');
      if (mockUser) {
        try {
          setUser(JSON.parse(mockUser));
        } catch (e) {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    };

    checkAuth();
    
    // No auth state listener in this placeholder
  }, [navigate]);

  const signOut = async () => {
    // Clear user from localStorage
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <AuthContext.Provider value={{ user, loading, signOut }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
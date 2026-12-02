import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Akun bawaan untuk simulasi sebelum tersambung ke database backend
const DEFAULT_USERS = [
  { id: 1, nama: 'Syandana', email: 'syandana@uinjkt.ac.id', password: '123', role: 'Pelapor' },
  { id: 2, nama: 'Pak Rudi (Teknisi)', email: 'petugas@uinjkt.ac.id', password: '123', role: 'Petugas' },
  { id: 3, nama: 'Admin FST', email: 'admin@uinjkt.ac.id', password: '123', role: 'Admin' },
];

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState(DEFAULT_USERS);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('campus_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    const found = accounts.find(
      (acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.password === password
    );
    if (!found) {
      return { success: false, message: 'Email atau password salah!' };
    }
    const { password: _, ...userData } = found;
    setUser(userData);
    localStorage.setItem('campus_user', JSON.stringify(userData));
    return { success: true };
  };

  const register = ({ nama, email, password, role }) => {
    const exists = accounts.some((acc) => acc.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: 'Email sudah terdaftar!' };
    }
    const newAccount = { id: Date.now(), nama, email, password, role };
    setAccounts((prev) => [...prev, newAccount]);

    const { password: _, ...userData } = newAccount;
    setUser(userData);
    localStorage.setItem('campus_user', JSON.stringify(userData));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('campus_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
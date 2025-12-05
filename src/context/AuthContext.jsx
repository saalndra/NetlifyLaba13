import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

// Mock users - можна замінити на GAS API
const MOCK_USERS = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin' },
  { id: 2, username: 'user', password: 'user123', role: 'user' },
  { id: 3, username: 'test', password: 'test123', role: 'user' },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Перевірка збереженого стану при завантаженні
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  // Логін
  const login = async (username, password) => {
    // Симуляція API запиту
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const foundUser = MOCK_USERS.find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      const userData = {
        id: foundUser.id,
        username: foundUser.username,
        role: foundUser.role,
      };
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
      return { success: true, user: userData };
    }

    return { success: false, error: 'Невірний логін або пароль' };
  };

  // Реєстрація
  const register = async (username, password) => {
    // Симуляція API запиту
    await new Promise(resolve => setTimeout(resolve, 500));

    // Перевірка чи користувач вже існує
    const existingUser = MOCK_USERS.find(u => u.username === username);
    if (existingUser) {
      return { success: false, error: 'Користувач з таким ім\'ям вже існує' };
    }

    // Створення нового користувача
    const newUser = {
      id: MOCK_USERS.length + 1,
      username,
      password,
      role: 'user',
    };

    // В реальному додатку тут був би запит до API
    // MOCK_USERS.push(newUser); // Не додаємо до масиву, бо це не зберігається

    const userData = {
      id: newUser.id,
      username: newUser.username,
      role: newUser.role,
    };

    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return { success: true, user: userData };
  };

  // Вихід
  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // Перевірка чи користувач авторизований
  const isAuthenticated = !!user;

  // Перевірка ролі
  const hasRole = (role) => {
    return user?.role === role;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        logout,
        isAuthenticated,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};


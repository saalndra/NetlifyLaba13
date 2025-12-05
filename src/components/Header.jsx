
import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoginModal from './LoginModal';
import RegistrationModal from './RegistrationModal';

function Header() {
  const { isAuthenticated, user, logout } = useAuth();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const handleLogout = () => {
    logout();
  };

  return (
    <>
      <header className="navbar bg-base-100 shadow-lg w-full">
        <div className="container mx-auto">
          <div className="flex-1">
            <a className="btn btn-ghost text-xl">Світлофори</a>
          </div>
          <nav className="flex-none">
            <ul className="menu menu-horizontal px-1 gap-2">
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) => 
                    isActive ? 'btn btn-primary' : 'btn btn-ghost'
                  }
                  end 
                >
                  Головна (Завдання)
                </NavLink>
              </li>
              <li>
                {isAuthenticated ? (
                  <NavLink
                    to="/horizontal"
                    className={({ isActive }) => 
                      isActive ? 'btn btn-primary' : 'btn btn-ghost'
                    }
                  >
                    Горизонтальний світлофор
                  </NavLink>
                ) : (
                  <button
                    className="btn btn-ghost btn-disabled"
                    title="Потрібна авторизація"
                  >
                    Горизонтальний світлофор
                  </button>
                )}
              </li>
              <li>
                {isAuthenticated ? (
                  <NavLink
                    to="/vertical"
                    className={({ isActive }) => 
                      isActive ? 'btn btn-primary' : 'btn btn-ghost'
                    }
                  >
                    Вертикальний світлофор
                  </NavLink>
                ) : (
                  <button
                    className="btn btn-ghost btn-disabled"
                    title="Потрібна авторизація"
                  >
                    Вертикальний світлофор
                  </button>
                )}
              </li>
              {isAuthenticated ? (
                <li className="flex items-center gap-2">
                  <span className="text-sm text-base-content/70">
                    {user?.username}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline btn-error"
                  >
                    Вийти
                  </button>
                </li>
              ) : (
                <>
                  <li>
                    <button
                      onClick={() => setIsLoginOpen(true)}
                      className="btn btn-primary"
                    >
                      Увійти
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setIsRegisterOpen(true)}
                      className="btn btn-outline btn-primary"
                    >
                      Реєстрація
                    </button>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      </header>
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      <RegistrationModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </>
  );
}

export default Header;
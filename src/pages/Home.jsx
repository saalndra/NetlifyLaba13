import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="card bg-base-100 shadow-xl max-w-3xl mx-auto">
      <div className="card-body">
        <h1 className="card-title text-4xl mb-4">Лабораторна робота №13</h1>
        <h2 className="text-2xl font-semibold mb-4">Тема: Авторизація</h2>
        <div className="divider"></div>
        <div className="space-y-4">
          <div className="alert alert-info">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <span>Мета: Реалізація системи авторизації з захищеними маршрутами.</span>
          </div>
          
          {isAuthenticated ? (
            <div className="alert alert-success">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="font-bold">Ви увійшли як: {user?.username}</h3>
                <div className="text-xs">Роль: {user?.role === 'admin' ? 'Адміністратор' : 'Користувач'}</div>
              </div>
            </div>
          ) : (
            <div className="alert alert-warning">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>Для доступу до світлофорів необхідно увійти в систему</span>
            </div>
          )}

          <div className="divider"></div>

          <div className="space-y-2">
            <h3 className="text-xl font-semibold">Доступні сторінки:</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>
                <Link 
                  to="/horizontal" 
                  className={`link ${isAuthenticated ? 'link-primary' : 'link-disabled'}`}
                >
                  Горизонтальний світлофор
                  {!isAuthenticated && ' (потрібна авторизація)'}
                </Link>
              </li>
              <li>
                <Link 
                  to="/vertical" 
                  className={`link ${isAuthenticated ? 'link-primary' : 'link-disabled'}`}
                >
                  Вертикальний світлофор
                  {!isAuthenticated && ' (потрібна авторизація)'}
                </Link>
              </li>
            </ul>
          </div>

          {!isAuthenticated && (
            <div className="mt-4 p-4 bg-base-200 rounded-lg">
              <h4 className="font-semibold mb-2">Тестові облікові записи:</h4>
              <ul className="text-sm space-y-1">
                <li>• Логін: <code className="bg-base-300 px-1 rounded">admin</code> / Пароль: <code className="bg-base-300 px-1 rounded">admin123</code> (Адміністратор)</li>
                <li>• Логін: <code className="bg-base-300 px-1 rounded">user</code> / Пароль: <code className="bg-base-300 px-1 rounded">user123</code> (Користувач)</li>
                <li>• Логін: <code className="bg-base-300 px-1 rounded">test</code> / Пароль: <code className="bg-base-300 px-1 rounded">test123</code> (Користувач)</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
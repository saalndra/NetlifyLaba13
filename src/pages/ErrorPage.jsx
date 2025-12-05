import React from 'react';
import { useRouteError } from 'react-router-dom';

function ErrorPage() {

  const error = useRouteError();
  console.error(error);

  const message = error?.message || error?.statusText || 'Сталася невідома помилка';
  const stack = error?.stack;

  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="card bg-base-100 shadow-xl max-w-2xl w-full">
        <div className="card-body">
          <div className="alert alert-error mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xl font-bold">Помилка</span>
          </div>
          <p className="text-lg"><strong>Повідомлення:</strong> {message}</p>
          {stack && (
            <details className="collapse collapse-arrow bg-base-200 mt-4">
              <summary className="collapse-title font-medium">Показати трасування (stack)</summary>
              <div className="collapse-content">
                <pre className="text-xs overflow-auto">{stack}</pre>
              </div>
            </details>
          )}
          <div className="card-actions justify-end mt-4">
            <button className="btn btn-primary" onClick={() => window.location.reload()}>
              Оновити сторінку
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ErrorPage;
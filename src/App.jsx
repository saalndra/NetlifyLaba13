// src/App.jsx

import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header'; 
import { TrafficLightsProvider } from './context/TrafficLightsContext';
import { AuthProvider } from './context/AuthContext';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <TrafficLightsProvider>
        <div className="min-h-screen bg-base-200 flex flex-col items-center">
          <Header />
          <main className="flex-1 w-full max-w-6xl px-4 py-8">
            <Outlet />
          </main>
        </div>
      </TrafficLightsProvider>
    </AuthProvider>
  );
}

export default App;
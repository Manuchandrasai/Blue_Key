import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import Chatbot from './components/Chatbot';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import CategoryPage from './components/CategoryPage';
import About from './components/About';
import Contact from './components/Contact';
import { ProductProvider } from './context/ProductContext';
import { ChatProvider } from './context/ChatContext';
import { AuthProvider } from './context/AuthContext';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isAuthenticated = localStorage.getItem('bluekey_admin_auth') === 'true';
  return isAuthenticated ? <>{children}</> : <Navigate to="/admin/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <ChatProvider>
          <Router>
            <div className="min-h-screen bg-gray-50">
              <Routes>
                <Route path="/" element={
                  <>
                    <Header />
                    <Hero />
                    <Categories />
                    <About />
                    <Contact />
                    <Chatbot />
                  </>
                } />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route 
                  path="/admin/dashboard" 
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  } 
                />
                <Route path="/category/:categoryName" element={
                  <>
                    <Header />
                    <CategoryPage />
                    <Chatbot />
                  </>
                } />
              </Routes>
            </div>
          </Router>
        </ChatProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

// Components
import Header from './components/Header';

// Pages
import Home from './Pages/Home';
import PhoneDetails from './Pages/phone';
import CartPage from './Pages/Cart';
import AllMobiles from './Pages/allphones';
import About from './Pages/aboutus';
import Support from './Pages/support';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Profile from './Pages/Profile';
import Checkout from './Pages/Checkout';
import AdminDashboard from './Pages/AdminDashboard';

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="bg-slate-950 min-h-screen font-sans text-slate-200">
            <Header />
            <Toaster
              position="top-center"
              toastOptions={{
                duration: 3000,
                style: {
                  background: '#1e293b',
                  color: '#e2e8f0',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '12px',
                  fontSize: '14px',
                },
                success: {
                  iconTheme: { primary: '#10b981', secondary: '#000' },
                },
                error: {
                  iconTheme: { primary: '#ef4444', secondary: '#fff' },
                },
              }}
            />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/product/:id" element={<PhoneDetails />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/mobiles" element={<AllMobiles />} />
              <Route path="/about" element={<About />} />
              <Route path="/support" element={<Support />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
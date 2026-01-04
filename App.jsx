import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ProblemSet from './pages/ProblemSet';
import ProblemDetail from './pages/ProblemDetail';
import Login from './pages/Login';
import Signup from './pages/Signup.jsx';  
import VerifyOTP from './pages/VerifyOTP';

// import ForgotPassword from './pages/forgotPassword';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="problems" element={<ProblemSet />} />
          <Route path="problems/:id" element={<ProblemDetail />} /> */
          <Route path="login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/verify-otp/" element={<VerifyOTP />} />
          {/* <Route path="/forgot-password" element={<ForgotPassword />} /> */}

          <Route path="*" element={<Home />} />
        </Route>
      </Routes> 
    </BrowserRouter>
  );
}

export default App;
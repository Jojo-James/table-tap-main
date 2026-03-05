import * as React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Button } from '@mui/material';
import Register from './pages/register';
import Login from './pages/login';
import MenuManage from './pages/menuManage';
import CreateMenuItem from './pages/CreateMenuItem';
import Order from './pages/Order';
import Cart from './pages/Cart';
import LandingPage from './pages/LandingPage'
import CustomerDetails from './pages/CustomerDetails';
import TopBarAuth from './pages/TopBarAuth'
import { useCookies } from 'react-cookie'; 
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; 

// Import the SVG image


export default function App() {
  

  
  return (
    <div className='App'>
      <Router>
        
      
        <Routes>
          <Route path='/' element={<LandingPage />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/menuManage' element={<MenuManage />} />
          <Route path='/createItem' element={<CreateMenuItem />} />
          <Route path='/customerDetails' element={<CustomerDetails />} />
          <Route path='/order' element={<Order />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </Router>
      <ToastContainer />
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Typography from '@mui/material/Typography';
import { useCookies } from 'react-cookie';
import TopBarAuth from './TopBarAuth';
import { Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import liveIcon from '../assets/live-icon.svg';
import menuIcon from '../assets/menu-card.svg';
import moneyIcon from '../assets/money-icon.svg';
import Button from '@mui/material/Button';
import Dashboard from './dashboard';

export default function LandingPage() {
  const [cookies] = useCookies(['access_token']);
  const [restaurantName, setRestaurantName] = useState('');

  useEffect(() => {
    if (cookies.access_token && localStorage.getItem('userID')) {
      console.log("IT IS PRESENT!");
      // Add logic to fetch restaurant name and set it to the state
    }
  }, [cookies.access_token]);

  let activeOrders = 3;

  return (
    <React.Fragment>
      <CssBaseline />
      <TopBarAuth />
      {cookies.access_token ? (
        <Dashboard />
      ) : (
        <Typography
          variant="h5"
          style={{
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '1.5rem',
          }}
        >
          Welcome to TableTap!
        </Typography>
      )}
    </React.Fragment>
  );
}

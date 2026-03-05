import React, { useState, useEffect } from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import { Link } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import { useCookies } from 'react-cookie';
import { Card, CardContent } from '@mui/material';
import liveIcon from '../assets/live-icon.svg';
import menuIcon from '../assets/menu-card.svg';
import moneyIcon from '../assets/money-icon.svg';
import Button from '@mui/material/Button';
import ArrowForward from '@mui/icons-material/ArrowForwardIos';
import LoginAgain from './LoginAgain';

export default function Dashboard() {
  const [cookies] = useCookies(['access_token']);
  const [restaurantName, setRestaurantName] = useState('');
  const [menuLength, setMenuLength] = useState(0);

  let activeOrders = 0;
  let earnings = 10;
  useEffect(() => {
    const fetchRestaurantData = async () => {
      try {
        const responseRestaurant = await fetch(`http://localhost:3001/api/restaurant/user/${localStorage.getItem('userID')}`);
        if (responseRestaurant.ok) {
          const dataRestaurant = await responseRestaurant.json();
          console.log(dataRestaurant);
          // Assuming 'name' is the attribute you want to display
          setRestaurantName(dataRestaurant.name);

          // Fetch menu items count
          const responseMenu = await fetch(`http://localhost:3001/api/menu/getMenu/${localStorage.getItem('userID')}`);
          if (responseMenu.ok) {
            const dataMenu = await responseMenu.json();
            console.log(dataMenu);

            // Set the activeOrders based on the count fetched from the API
            setMenuLength(dataMenu.length); // Assuming the data is an array
          } else {
            console.error('Error fetching menu items:', responseMenu.statusText);
          }
        } else {
          console.error('Error fetching restaurant data:', responseRestaurant.statusText);
        }
      } catch (error) {
        console.error('Error fetching data', error);
      }
    };

    if (cookies.access_token && localStorage.getItem('userID')) {
      fetchRestaurantData();
    }
  }, [cookies.access_token]);
if(!cookies.access_token)
{
  <LoginAgain/>
}
  return (
    <React.Fragment>
      <CssBaseline />
      {cookies.access_token ? (
        <Typography
          variant="h5"
          style={{
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '1.5rem',
          }}
        >
          Welcome {restaurantName}
        </Typography>
      ) : 'null'}
      <div style={{display: 'flex', 'justifyContent': 'space-between', margin:'15px'}}>
      <Card sx={{ width: 300, height: 'auto' }}>
      <CardContent>
        <Typography sx={{ fontSize: 29, fontWeight: 'bold', display: 'flex', alignItems: 'center' }} color="black" gutterBottom>
          Active Orders
          <img src={liveIcon}></img>
        </Typography>

        <Typography sx={{  fontSize: 35, color: 'black', fontWeight: 'bold'}}>
          {activeOrders}
        </Typography>
        <Button size="medium" variant='outlined'>See More  </Button>
      </CardContent>
    </Card>

    <Card sx={{ width: 300, height: 'auto'}}>
      <CardContent>
        <Typography sx={{ fontSize: 26, fontWeight: 'bold', display: 'flex', alignItems: 'center' }} color="black" gutterBottom >
          Manage Menu
          <img src={menuIcon} height={'35px'}></img>
        </Typography>

        <Typography sx={{ fontSize: 35, color: 'black', fontWeight: 'bold'}}>
          {menuLength} <span style={{fontSize: 20}}>items listed</span>
        </Typography>
        <Link to="/menuManage" style={{ textDecoration: 'none' }}>
      <Button size="medium" variant='outlined'>
        Manage Menu 
      </Button>
    </Link>
      </CardContent>
    </Card>

    <Card sx={{ width: 300, height: 'suto'}}>
      <CardContent>
        <Typography sx={{ fontSize: 26, fontWeight: 'bold', display: 'flex', alignItems: 'center' }} color="black" gutterBottom >
          Earnings
          <img src={moneyIcon} height={'35px'}></img>
        </Typography>

        <Typography sx={{ fontSize: 35, color: 'black', fontWeight: 'bold'}}>
          {earnings}
        </Typography>
        <Button size="medium" variant='outlined'>See Earnings </Button>
      </CardContent>
    </Card>

    </div>
    </React.Fragment>
    
  );
}

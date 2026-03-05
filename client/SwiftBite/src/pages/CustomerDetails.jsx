import React, { useEffect, useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import { Button, Typography, Box } from '@mui/material';
import {Routes, Route, useNavigate} from 'react-router-dom';

function CustomerDetails() {
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [restaurantData, setRestaurantData] = useState('');
  const [restaurantName, setRestaurantName] = useState('');
  const [restaurantID, setRestaurantID] = useState('');
  const [tableNum, setTableNum] = useState(null); // Use state for tableNum
  const [cookies, setCookie] = useCookies(['customer', 'mobno']);
  const navigate = useNavigate();



  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('http://localhost:3001/api/restaurant/user/65956bfc911bd631e5f8c0a0?table=10');
        setRestaurantData(response.data);
        setRestaurantID(response.data.restaurantData.userOwner)
        setRestaurantName(response.data.restaurantData.name);
        setTableNum(response.data.table);

        console.log(response);  // Log the response to the console
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);

  const handleOrderClick = () => {
    const expirationTime = new Date();
    expirationTime.setTime(expirationTime.getTime() + 4 * 60 * 60 * 1000);
    
    setCookie('customer', customerName, { path: '/', expires: expirationTime });
    setCookie('mno', mobileNumber, { path: '/', expires: expirationTime });
    setCookie('tableNum', tableNum, { path: '/', expires: expirationTime });
    setCookie('restaurantID', restaurantID, { path: '/', expires: expirationTime });
  
    // Redirect to the Order component
    navigate('/order');
  };
  

  return (
    <Card>
      <CardContent>
      <Typography
        variant='h5'
        style={{
          fontFamily: 'Inter, sans-serif',
          textAlign:'center',
          fontWeight: 'bold',
            marginTop: '10px',
        }}>

            Welcome to {restaurantName}
        </Typography>
      <Typography
        variant='h5'
        style={{
          fontFamily: 'Inter, sans-serif',
          textAlign:'center',
          fontWeight: 'bold',
            marginTop: '10px',
        }}>

            Let's Start Ordering!
        </Typography>

        <Typography
        variant='h6'
        style={{
          fontFamily: 'Inter, sans-serif',
          textAlign:'center',
          fontWeight: 'bold',
            marginTop: '10px',
        }}>

            You are on Table: {tableNum}
        </Typography>
        <TextField
          label="Enter Your Name"
          variant="outlined"
          type="text"
          fullWidth
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          required
        />

        <TextField
          label="Enter Your Mobile Number"
          variant="outlined"
          fullWidth
          type="number"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          style={{ marginTop: '20px' }}
          required
        />
      </CardContent>

      <Box textAlign='center'>
  <Button variant='contained' onClick={handleOrderClick}>
     Order
  </Button>
</Box>
    </Card>
  );
}

export default CustomerDetails;

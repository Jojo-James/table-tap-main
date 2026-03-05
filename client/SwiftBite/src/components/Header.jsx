// src/components/Header.js
import React from 'react';
import { Button, AppBar, Toolbar } from '@mui/material';
import { Link } from 'react-router-dom';

// Import the SVG image
import TableTapLogo from '../assets/TableTap_logo.svg';

const Header = ({ isLoggedIn, onLogout }) => {
  return (
    <AppBar position='static' style={{ backgroundColor: 'black' }}>
      <Toolbar style={{ justifyContent: 'space-between' }}>
        {/* Display the SVG image in the AppBar */}
        <img
          src={TableTapLogo}
          alt='TableTap Logo'
          style={{ height: '70px', marginRight: '10px' }}
        />
        <div>
          {isLoggedIn ? (
            <Button onClick={onLogout}>Logout</Button>
          ) : (
            <>
              <Button color='inherit' component={Link} to='/register'>
                Register
              </Button>
              <Button color='inherit' component={Link} to='/login'>
                Login
              </Button>
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

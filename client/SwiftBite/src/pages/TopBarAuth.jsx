import React from 'react';
import { AppBar, Toolbar, Button } from '@mui/material';
import TableTapLogo from '../assets/TableTap_logo.svg';
import { Link, useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';

function TopBarAuth() {
  const [cookies, setCookies] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const logout = () => {
    setCookies("access_token", "");
    localStorage.removeItem("userID");
    navigate("/login");
  };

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
          {!cookies.access_token ? (
            <>
              <Button color='inherit' component={Link} to='/register'>
                Register
              </Button>
              <Button color='inherit' component={Link} to='/login'>
                Login
              </Button>
            </>
          ) : (
            <Button onClick={logout} sx={{color: 'white'}} variant='outlined'>Logout</Button>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
}

export default TopBarAuth;

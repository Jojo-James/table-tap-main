import React from 'react';
import { Link } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { Typography } from '@mui/material';

function LoginAgain() {
  return (
    <React.Fragment>
      <CssBaseline />
      <div>
        <Typography
          variant="h5"
          style={{
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '1.5rem',
          }}
        >You are not logged in. <br />Please <Link to="/login">login</Link>.</Typography>
        
        
        </div>
    </React.Fragment>
  );
}

export default LoginAgain;

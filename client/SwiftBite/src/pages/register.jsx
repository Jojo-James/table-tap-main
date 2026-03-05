import React, { useState } from 'react';
import { Container, Typography, TextField, Button, CssBaseline, Paper } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { amber } from '@mui/material/colors';
import axios from "axios";
import TopBarAuth from './TopBarAuth';

const theme = createTheme({
  typography: {
    fontFamily: ['Lora', 'sans-serif'].join(','),
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          backgroundColor: '#DDC007',
          color: 'black',
          '&:hover': {
            backgroundColor: amber[700],
          },
        },
      },
    },
  },
});

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitRegister = async (event) => {
    event.preventDefault();

    try {
      await axios.post("http://localhost:3001/auth/register", {
        username,
        password,
      });
      alert("Registration Complete!");
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <TopBarAuth />
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Paper elevation={3} style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px' }}>
          <Typography variant="h4" gutterBottom style={{wordSpacing: 'nowrap'}}>
            Register with Table Tap
          </Typography>
          <form style={{ width: '100%', marginTop: 1 }} onSubmit={onSubmitRegister}>
            <TextField
              margin="normal"
              required
              fullWidth
              label="Username"
              variant="outlined"
              onChange={(event) => setUsername(event.target.value)}
              autoFocus
            />
            <TextField
              margin="normal"
              required
              fullWidth
              label="Password"
              variant="outlined"
              type="password"
              onChange={(event) => setPassword(event.target.value)}
            />
            <Button type="submit" fullWidth variant="contained" color="primary" style={{ marginTop: 20 }}>
              Register →
            </Button>
          </form>
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default Register;

import React, { useState } from 'react';
import { Container, Typography, TextField, Button, CssBaseline, Paper } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { amber } from '@mui/material/colors';
import axios from "axios";
import {useCookies} from 'react-cookie' 
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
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

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const[_, setCookies] = useCookies(["access_token"]);
  const navigate = useNavigate();

  const onSubmitRegister = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:3001/auth/login", {
        username,
        password,
      });

      if(response.data.token)
      {
      setCookies("access_token", response.data.token);
      window.localStorage.setItem("userID", response.data.userID);
      toast.success('Welcome to TableTap!', {
        position: "bottom-right",
        autoClose: 2800,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
      navigate("/");

      
      }

      else
      {
        toast.error('Either such a user does not exist or Check your password', {
          position: "bottom-right",
          autoClose: 2800,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: "dark",
          });
      }
      // alert("Registration Complete!");
    } catch (err) {
      console.log(err);
      toast.error('Internal Server Error!', {
        position: "bottom-right",
        autoClose: 2800,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
    }
  }

  return (
    <ThemeProvider theme={theme}>
      <TopBarAuth />
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Paper elevation={3} style={{ padding: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '100px' }}>
          <Typography variant="h4" gutterBottom style={{wordSpacing: 'nowrap'}}>
            Login to your Account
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
              Login →
            </Button>
          </form>
        </Paper>
      </Container>
    </ThemeProvider>
  );
};

export default Login;

import React, { useState } from "react";
import TextField from '@mui/material/TextField';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import { CssBaseline, Typography } from "@mui/material";
import LoginAgain from "./LoginAgain";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const CreateMenuItem = () => {
  const [cookies] = useCookies(['access_token']);
  const [menu, setMenuItem] = useState({
    name: "",
    price: 0,
    cookingTime: 0,
    description: "",
    typeOfItem: "",
    _userOwner: localStorage.userID
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMenuItem({ ...menu, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await axios.post("http://localhost:3001/api/menu", menu);

      // Axios automatically parses JSON responses, so you can directly access the data property
      console.log("Item added successfully", response.data);
      toast.success('Item Added Successfully!', {
        position: "bottom-right",
        autoClose: 2800,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
        navigate("/menuManage");

      // You may want to reset the form or perform any other actions
    } catch (error) {
      // Handle error
      console.error("Error adding item:", error.message);
      toast.error('Error adding item:', {
        position: "bot6tom-right",
        autoClose: 2800,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        });
    }
  };

  if (!cookies.access_token) {
    // Render a Link to the login page if access_token is not present
    return (
      <div>
        <LoginAgain />
      </div>
    );
  }
  return (
    <React.Fragment>
      <CssBaseline />

      <Typography
          variant="h5"
          style={{
            fontFamily: 'Inter, sans-serif',
            textAlign: 'center',
            fontWeight: 'bold',
            marginTop: '1.5rem',
          }}
        >
        A beautiful menu <br />Makes a beautiful restaurant...
      </Typography>
      <div className="create-menu-item">
        <form onSubmit={handleSubmit}>
        <TextField
          label="Item Name"
          id="name"
          name="name"
          fullWidth
          variant="outlined"
          margin="normal"
          onChange={handleChange}
        />

        <TextField
          label="Item Price"
          id="price"
          name="price"
          fullWidth
          variant="outlined"
          margin="normal"
          type="number"
          onChange={handleChange}
        />

        <TextField
          label="Cooking Time"
          id="cookingTime"
          name="cookingTime"
          fullWidth
          variant="outlined"
          margin="normal"
          type="number"
          onChange={handleChange}
        />

      <TextField
          label="Type of Item"
          id="typeOfItem"
          name="typeOfItem"
          fullWidth
          variant="outlined"
          margin="normal"
          onChange={handleChange}
        />

        <TextareaAutosize
          label="Item Description"
          id="description"
          name="description"
          fullWidth
          placeholder="Item Description"
          minRows={3}
          onChange={handleChange}
        />
    <br />
    <br />
    <Button type="submit" variant="contained" color="primary">
            Add Item!
          </Button>
        </form>
      </div>
    </React.Fragment>
  );
};

export default CreateMenuItem;

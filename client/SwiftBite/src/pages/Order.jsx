import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { Container, Box, CssBaseline } from '@mui/material';
import Modal from '@mui/material/Modal';
import logo from '../assets/TableTap_logo.svg';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import axios from 'axios';
import { Button, CardActionArea, Typography } from '@mui/material';
import vegIcon from '../assets/veg.svg';
import nonVegIcon from '../assets/nonVeg.svg';
import clockIcon from '../assets/clock.svg';
import Fab from '@mui/material/Fab';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import {useNavigate} from 'react-router-dom';
import LocalDiningIcon from '@mui/icons-material/LocalDiningOutlined';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};




function Order() {
  const [cookies] = useCookies(['customer', 'mno', 'tableNum']);
  const [menuItems, setMenuItems] = useState([]);
  const [currencyType, setCurrencyType] = useState([]);
  const [restaurantLogo, setRestaurantLogo] = useState([]);
  const [open, setOpen] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [itemData, setItemData] = useState([]);

  const storedCartItems = JSON.parse(localStorage.getItem('cart')) || [];

  const [cartItems, setCartItems] = useState(storedCartItems);

  const handleAddToCart = (item_data) => {
    const existingCartItemIndex = cartItems.findIndex((cartItem) => cartItem._id === item_data._id);

    if (existingCartItemIndex !== -1) {
      const updatedCartItems = [...cartItems];
      updatedCartItems[existingCartItemIndex].quantity += 1;
      setCartItems(updatedCartItems);
    } else {
      setCartItems([...cartItems, { ...item_data, quantity: 1 }]);
    }

    // Update localStorage with the new cart data
    localStorage.setItem('cart', JSON.stringify(cartItems));
    console.log(cartItems);

  };

  const handleRemoveFromCart = (item_data) => {
    const existingCartItemIndex = cartItems.findIndex((cartItem) => cartItem._id === item_data._id);
  
    if (existingCartItemIndex !== -1) {
      let updatedCartItems = [...cartItems];
      if (updatedCartItems[existingCartItemIndex].quantity > 0) {
        updatedCartItems[existingCartItemIndex].quantity -= 1;
      }
  
      // Remove the item from the cart if the quantity reaches 0
      if (updatedCartItems[existingCartItemIndex].quantity === 0) {
        updatedCartItems = updatedCartItems.filter(item => item._id !== item_data._id);
      }
  
      setCartItems(updatedCartItems);
    }
  
    // Update localStorage with the new cart data
    localStorage.setItem('cart', JSON.stringify(cartItems));
    console.log(cartItems);
  };
  



  
  const handleItemInfoModal = async (itemId) => {
    setSelectedItemId(itemId);
    setOpen(true);

    try {
      const response = await axios.get(`http://localhost:3001/api/menu/item/${itemId}`);
      setItemData(response.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    // Update localStorage with the new cart data whenever cartItems change
    localStorage.setItem('cart', JSON.stringify(cartItems));
    console.log(cartItems);
    isCartEmpty();
  }, [cartItems]); // This effect will run whenever cartItems change

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/menu/getMenu/${cookies.restaurantID}`);
        setMenuItems(response.data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchMenu();
  }, []);

  useEffect(() => {
    const fetchCurrency = async () => {
      try {
        const response = await axios.get(`http://localhost:3001/api/restaurant/user/${cookies.restaurantID}`);
        setCurrencyType(response.data.restaurantData.currency_type);
        setRestaurantLogo(response.data.restaurantData.restaurantLogo);
      } catch (err) {
        console.log(err);
      }
    };

    fetchCurrency();
  }, [cookies.restaurantID]);

  const isCartEmpty = () => cartItems.length === 0;



  console.log(cartItems.length)
  isCartEmpty();

  let navigate = useNavigate();


  return (

    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="xlg" sx={{ padding: '0' }}>
        <Box sx={{ bgcolor: 'whitesmoke' }}>
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <img src={logo} width={'100'} alt="Logo"></img>
            <h3 style={{ fontFamily: 'Rowdies, sans-serif', fontSize: '29px' }}>Order <br></br>Here</h3>
            <h3 style={{ fontFamily: 'Rowdies, sans-serif', fontSize: '29px' }}>Table <br /><span style={{ fontFamily: 'Protest Revolution, sans-serif', fontSize: '30px' }}>{cookies.tableNum}</span></h3>
          </div>
        </Box>
        {cookies.customer !== undefined ? (
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 'bold', fontSize: '25px' }}>
            Hello, {cookies.customer}! 👋
          </div>
        ) : null}
      </Container>
      

      {menuItems.map((menuItem, index) => {
        // Find the corresponding item in the cart
        const cartItem = cartItems.find((item) => item._id === menuItem._id);

        return (
          <Card key={menuItem._id} sx={{ maxWidth: 345, margin: '16px', display: 'flex', flexDirection: 'column' }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image={menuItem.image}
                alt="Food Image"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" style={{ display: 'flex', alignItems: 'center' }}>
                  {menuItem.isVeg ? (
                    <img src={nonVegIcon} alt="Non Veg Icon" style={{ marginRight: '5px', height: '25px', width: '25px' }} />
                  ) : (
                    <img src={vegIcon} alt="Veg Icon" style={{ marginRight: '5px', height: '25px', width: '25px' }} />
                  )} <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>
                    {menuItem.name} <InfoOutlinedIcon onClick={() => handleItemInfoModal(menuItem._id)} item={1} />
                  </span>
                </Typography>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <Typography variant="body2" color="text.secondary">
                    {menuItem.description}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" style={{ display: 'flex', alignItems: 'center' }}>
                    <img src={clockIcon} height={'25'} width={'25'} alt="Clock Icon"></img>{menuItem.cookingTime} mins
                  </Typography>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.primary" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 'bold', fontSize: '18px' }}>
                    {currencyType}{menuItem.price}
                  </Typography>
                  <Button
              size="medium"
              color="primary"
              variant="outlined"
              onClick={() => (!cartItems.find(item => item._id === menuItem._id) ? handleAddToCart(menuItem) : null)}
            >
              <strong style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                {cartItem && cartItem.quantity !== undefined
                  ? cartItem.quantity === 0
                    ? "Add"
                    : (
                      <React.Fragment>
                        <RemoveIcon onClick={() => handleRemoveFromCart(menuItem)} /> {cartItem.quantity} <AddIcon onClick={() => handleAddToCart(menuItem)} />
                      </React.Fragment>
                    )
                  : "Add"}
              </strong>
            </Button>

                </div>
              </CardContent>
            </CardActionArea>
          </Card>
          
        );
      })}

      <Modal open={open} onClose={() => setOpen(false)}>
        <Box sx={modalStyle}>
          <Typography id="modal-modal-title" variant="h5" component="h2">
            {itemData.isVeg ? (
              <img src={nonVegIcon} alt="Non Veg Icon" style={{ marginRight: '5px', height: '25px', width: '25px' }} />
            ) : (
              <img src={vegIcon} alt="Veg Icon" style={{ marginRight: '5px', height: '25px', width: '25px' }} />
            )}{itemData.name}
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            <strong>Description: </strong> {itemData.description} <br />
            <strong>Price: </strong> {itemData.price} <br />
            <strong>Preparation Time: </strong> {itemData.cookingTime} minutes <br />
            <strong>Eaten as: </strong> {itemData.typeOfItem} <br />
            <strong>Serving Size: </strong> {itemData.servingSize} <br />
            <strong>Serves : </strong> {itemData.serves} <br />
          </Typography>
        </Box>
      </Modal>

      {!isCartEmpty() && (
        <div style={{ display: 'flex', justifyContent: 'center', position: 'sticky', bottom: '20px', right: '20px', zIndex: 1000 }}>
            <Fab variant="extended" color="success" sx={{ fontFamily: 'Inter, serif' }}   onClick={() => navigate("/cart")}>
           
        <LocalDiningIcon color="action" sx={{color: 'white'}}/>
      Proceed to Order ({cartItems.length} {cartItems.length === 1 ? 'item' : 'items'})
              <ArrowForwardIosIcon sx={{ ml: 1 }} />
            </Fab>
        </div>
      )}
 


    </React.Fragment>
  );
}


export default Order;

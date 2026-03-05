import React, { useState, useEffect } from 'react';
import { Container, Box, CssBaseline, Typography, Paper, Chip, Button, Modal } from '@mui/material';
import logo from '../assets/TableTap_logo.svg';
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import ArrowBack from '@mui/icons-material/ArrowBackIos';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import axios from 'axios';

function Cart() {
  const [cookies] = useCookies(['customer', 'mno', 'tableNum']);
  const navigate = useNavigate();

  // Define state for cartItems and its setter function
  const [cartItems, setCartItems] = useState(JSON.parse(localStorage.getItem('cart')) || []);

  const isCartEmpty = cartItems.length === 0;

  // Effect to update localStorage('cart') whenever cartItems change
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Render the component only if the cart is not empty
  if (isCartEmpty) {
    return <h1>Empty</h1>;
  }

  const [open, setOpen] = useState(false);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const onDragEnd = (result) => {
    // Check if the drag operation resulted in a valid drop
    if (!result.destination) {
      return;
    }

    // Get the source and destination indices from the result
    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;

    // Create a copy of the cartItems array to avoid mutating the original array
    const updatedCartItems = [...cartItems];

    // Reorder the items in the updated array based on the drag-and-drop result
    const [draggedItem] = updatedCartItems.splice(sourceIndex, 1);
    updatedCartItems.splice(destinationIndex, 0, draggedItem);

    // Update the state with the reordered array
    setCartItems(updatedCartItems);
  };

  const sendOrder = async () => {
    try {
      const userID = localStorage.getItem('userID');

      // Extract itemId from each cart item
      const orderItems = cartItems.map(({ _id, ...rest }) => ({ itemId: _id, ...rest }));
      console.log(orderItems);

      // Assuming your server endpoint is '/api/orderQueue/createOrder'
      const response = await axios.post('http://localhost:3001/api/orderQueue/createOrder', {
        items: orderItems,
        tableNumber: cookies.tableNum,
        restaurantID: userID,
      });

      console.log('Order sent successfully!', response.data);

      // // Optionally, you can clear the cart after the order is successfully sent
      // localStorage.removeItem('cart');

      // Close the modal
      setOpen(false);
    } catch (error) {
      console.error('Error sending order:', error);
    }
  };

  return (
    <React.Fragment>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ padding: '0' }}>
        <Box sx={{ bgcolor: 'whitesmoke' }}>
          <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
            <img src={logo} width={100} alt="Logo" />
            <Typography variant="h3" sx={{ fontFamily: 'Rowdies, sans-serif', fontSize: '29px' }}>
              Confirm <br />Here
            </Typography>
            <Typography variant="h3" sx={{ fontFamily: 'Rowdies, sans-serif', fontSize: '29px' }}>
              Table <br />
              <span style={{ fontFamily: 'Protest Revolution, sans-serif', fontSize: '30px' }}>{cookies.tableNum}</span>
            </Typography>
          </div>
        </Box>
        <Chip variant="outlined" onClick={() => navigate("/order")} icon={<ArrowBack />} sx={{marginTop: '13px'}}  label="Go back"/>
        {cookies.customer !== undefined ? (
          <div style={{ fontFamily: 'Inter, sans-serif', fontWeight: 'bold', fontSize: '25px', textAlign: 'center' }}>
            Alright, {cookies.customer}! <br />
            View your Ordered Items
          </div>
        ) : null}

<DragDropContext onDragEnd={onDragEnd}>
  <Droppable droppableId="cart">
    {(provided) => (
      <div {...provided.droppableProps} ref={provided.innerRef}>
{cartItems.map((item, index) => (
  <Draggable key={item._id} draggableId={item._id} index={index}>
    {(provided, snapshot) => (
      <div
        ref={provided.innerRef}
        {...provided.draggableProps}
        {...provided.dragHandleProps}
      >
        {/* Your Paper component or any other component for each item */}
        <Paper elevation={3} sx={{ padding: '10px', margin: '10px' }}>
          <h2 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {item.name} <b>x{item.quantity}</b>
          </h2>
          <p>Price: {item.price}</p>
          <p>Quantity: {item.quantity}</p>
          {/* Add more details as needed */}
        </Paper>
      </div>
    )}
  </Draggable>
))}

        {provided.placeholder}
      </div>
    )}
  </Droppable>
</DragDropContext>


      </Container>

      <div style={{ display: 'flex', justifyContent: 'center', margin: '0.5rem' }}>
      <Button variant='contained' style={{ backgroundColor: 'green', fontFamily: 'Inter, sans-serif', fontWeight: 'bold'}} onClick={handleOpen}>
        Confirm
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, bgcolor: 'background.paper', border: '2px solid #000', p: 4 }}>
          {/* Content of your modal goes here */}
          <h2>You cannot edit or change any item, once you order </h2>
          
          <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
          <Button variant="contained" sx={{backgroundColor: 'green', fontFamily: 'Inter, sans-serif', fontWeight: 'bold'}} onClick={sendOrder}>
            Ok
          </Button>
          <Button variant="contained" onClick={handleClose} sx={{fontFamily: 'Inter, sans-serif', fontWeight: 'bold'}}>
            Close
          </Button>
          </div>
        </Box>
      </Modal>
    </div>
    </React.Fragment>
  );
}

export default Cart;

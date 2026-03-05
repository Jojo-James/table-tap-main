import express from 'express';
import { OrderQueueModel } from '../models/OrderQueueModel.js';

const router = express.Router();

// POST endpoint to create a new order
router.post('/createOrder', async (req, res) => {
  try {
    const { items, tableNumber, restaurantID } = req.body;

    // Create a new order instance
    const newOrder = new OrderQueueModel({
      items,
      tableNumber,
      restaurantID,
    });

    // Save the order to the database
    const savedOrder = await newOrder.save();

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export {router as OrderRouter};

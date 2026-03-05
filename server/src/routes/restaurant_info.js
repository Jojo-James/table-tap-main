import express from 'express';
import { RestaurantModel } from '../models/RestaurantModel.js';
import { UserModel } from '../models/UsersModel.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const response = await RestaurantModel.find({});
    res.json(response);
  } catch (err) {
    res.json(err);
  }
});

router.get('/user/:userId', async (req, res) => {
  try {
    const userOwner = req.params.userId;
    const userData = await UserModel.findById(userOwner);

    if (!userData) {
      return res.status(404).json({ message: 'User not found' });
    }

    const restaurantData = await RestaurantModel.findOne({ userOwner });
    if (!restaurantData) {
      return res.status(404).json({ message: 'Restaurant data not found for the user' });
    }

    const { table } = req.query;
    console.log("You are on Table: " + table);

    // Include the 'table' parameter in the response
    const responseObj = {
      restaurantData,
      table
    };

    res.json(responseObj);
    console.log(responseObj)
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
});


export { router as RestaurantRouter };

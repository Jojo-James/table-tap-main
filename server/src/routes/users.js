import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { UserModel } from '../models/UsersModel.js';
import { RestaurantModel } from '../models/RestaurantModel.js';

const router = express.Router();

router.post("/register", async (req, res) => {
    const { username, password } = req.body;

    const user = await UserModel.findOne({ username });

    if(user) {
        return res.json({message: "User Already Exists!"});
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new UserModel({username, password: hashedPassword});
    await newUser.save();

    res.json({"message": "User Added Successfully!"});
});

router.post("/login", async(req, res) => {
    const {username, password} = req.body;
    const user = await UserModel.findOne({ username });

    if(!user) {
        return res.json({message: "User Does not exist!!"});
    }
    
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid) {
        return res.json({message: "Username or Password does not Exist!!"});
    }

    const token  = jwt.sign({id: user._id}, "secret");
    res.json({token, userID: user._id});
});

router.get('/userInfo/:userId', async(req, res) => {
    try {
        const userId = req.params.userId;
        const restaurantData = await RestaurantModel.findById(userId); // Pass userId to findById
        res.json({ restaurantData });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
});

export { router as UserRouter };

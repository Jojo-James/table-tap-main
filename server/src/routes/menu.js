import express from "express";
import { MenuModel } from "../models/MenuModel.js";
import { UserModel } from "../models/UsersModel.js";
import { Types } from 'mongoose';

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const response = await MenuModel.find({});
        res.json(response);
    } catch (err) {
        res.json(err);
    }
});

router.post("/", async (req, res) => {
    const menu = new MenuModel(req.body);
    try {
        const response = await menu.save();
        res.json(response);
    } catch (err) {
        res.json(err);
    }
});

router.put("/", async (req, res) => {
    try {
        const menuItem = await MenuModel.findById(req.body.menuId);
        const user = await UserModel.findById(req.body.userId);

        user.savedItems.push(menuItem);
        await user.save();

        res.json({ savedItems: user.savedItems });
    } catch (err) {
        res.json(err);
    }
});

router.get("/:userId/savedItems", async (req, res) => {
    try {
        const user = await UserModel.findById(req.params.userId);
        res.json({ savedItems: user?.savedItems });
    } catch (err) {
        res.json(err);
    }
});

// router.get('/menu/:userId', async (req, res) => {
//     try {
//       const userId = req.params.userId;
//       console.log('Received request for user ID:', userId);

//       const userIdObject = Types.ObjectId(userId);
  

//       const menuItemsData = await MenuModel.find({ _userOwner: userIdObject });
  
//       res.json(menuItemsData);
//     } catch (err) {
//       res.json(err);
//     }
//   });

router.get("/getMenu/:userID", async (req, res) => {
    try {
        const userID = req.params.userID;
        const response = await MenuModel.find({ _userOwner: userID });
        res.json(response);
    } catch (err) {
        res.json(err);
    }
});

router.get("/item/:itemID", async(req, res) => {
    try
    {
        const itemID = req.params.itemID;
        console.log(itemID);
        const response = await MenuModel.findById(itemID);

        res.json(response);
    }
    
    catch(err)
    {
        res.json(err);

    }
})




export { router as MenuRouter };

import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
   name: {
    type: String,
    required: true,
   },

   price: {
    type: Number,
    required: true,
   },

   cookingTime: {
    type: Number,
    required: true,
   },

   description: {
    type: String,
    required: true,
   },

   typeOfItem: {
      type: String,
      required: true,
     },

     image: {
      type: String,
     },

     isVeg: {
      type: String,
     },

   _userOwner: {type: mongoose.Schema.Types.ObjectId, ref: "users", required: true}
});

export const MenuModel = mongoose.model("menu_items", menuSchema);


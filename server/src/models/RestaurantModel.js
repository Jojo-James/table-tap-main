import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
   name: {
    type: String,
    required: true,
   },

   address: {
    type: String,
    required: true,
   },

   no_of_tables: {
    type: Number,
    required: true,
   },

   userOwner: {type: mongoose.Schema.Types.ObjectId, ref: "users", required: true}
});

export const RestaurantModel = mongoose.model("restaurant_infos", restaurantSchema);


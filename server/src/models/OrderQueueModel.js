import mongoose from "mongoose";

const orderQueueSchema = new mongoose.Schema({
    items: [{
        itemId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'menu_items', 
          required: true,
        },
        quantity: {
          type: Number,
          required: true,
        },
        status: {
          type: String,
          default: "In Preparation"
        },
      },
    ],

    tableNumber: {
        type: Number,
        required: true,
      },

      
      orderState: {
        type: String, // Assuming your restaurant has a unique ObjectID
        default: 'active',
      },

      restaurantID: {
        type: mongoose.Schema.Types.ObjectId, // Assuming your restaurant has a unique ObjectID
        ref: 'users', // Reference to your restaurant model
        required: true,
      },


});

export const OrderQueueModel = mongoose.model("orderQueues", orderQueueSchema);


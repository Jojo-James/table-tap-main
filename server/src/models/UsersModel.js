import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    username: {type: String, required: true, unique:true},
    password: {type: String, required: true},
    savedMenuItems: [{type: mongoose.Schema.Types.ObjectId, ref: "menu_items"}],
})

export const UserModel = mongoose.model("users", userSchema);


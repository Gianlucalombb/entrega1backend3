import mongoose from "mongoose";

const petSchema = new mongoose.Schema(
  {
    name: String,
    specie: String,
    age: Number
  },
  { timestamps: true }
);

export const PetModel = mongoose.model("Pet", petSchema);

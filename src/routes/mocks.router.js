import { Router } from "express";
import { faker } from "@faker-js/faker";
import { generateMockUsers } from "../mocks/user.mock.js";
import { UserModel } from "../models/user.model.js";
import { PetModel } from "../models/pet.model.js";
import { generateMockPets } from "../mocks/pet.mock.js";

const router = Router();

const generateMockPet = () => ({
  _id: faker.database.mongodbObjectId(),
  name: faker.animal.cat(),
  specie: faker.animal.type(),
  age: faker.number.int({ min: 1, max: 15 })
});

router.get("/mockingpets", (req, res) => {
  const pets = Array.from({ length: 100 }, () => generateMockPet());
  res.json({ status: "success", payload: pets });
});

router.get("/mockingusers", (req, res) => {
  const users = generateMockUsers(50);
  res.json({ status: "success", payload: users });
});
router.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    const usersQty = Number(users);
    const petsQty = Number(pets);

    if (Number.isNaN(usersQty) || Number.isNaN(petsQty)) {
      return res.status(400).json({ status: "error", message: "users y pets deben ser números" });
    }

    const generatedUsers = generateMockUsers(usersQty);
    const generatedPets = generateMockPets(petsQty);

    const insertedUsers = await UserModel.insertMany(generatedUsers, { ordered: false });
    const insertedPets = await PetModel.insertMany(generatedPets, { ordered: false });

    res.json({
      status: "success",
      inserted: {
        users: insertedUsers.length,
        pets: insertedPets.length
      }
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});
router.get("/users", async (req, res) => {
  const users = await UserModel.find().lean();
  res.json({ status: "success", payload: users });
});

router.get("/pets", async (req, res) => {
  const pets = await PetModel.find().lean();
  res.json({ status: "success", payload: pets });
});


export default router;

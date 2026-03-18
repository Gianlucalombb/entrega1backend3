import bcrypt from "bcrypt";
import { faker } from "@faker-js/faker";

const hashPassword = (password) => bcrypt.hashSync(password, 10);

export const generateMockUsers = (quantity) => {
  return Array.from({ length: quantity }, () => ({
    _id: faker.database.mongodbObjectId(),
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    password: hashPassword("coder123"),
    role: Math.random() > 0.5 ? "admin" : "user",
    pets: []
  }));
};

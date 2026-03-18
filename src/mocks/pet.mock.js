import { faker } from "@faker-js/faker";

export const generateMockPets = (quantity) => {
  return Array.from({ length: quantity }, () => ({
    name: faker.animal.cat(),
    specie: faker.animal.type(),
    age: faker.number.int({ min: 1, max: 15 })
  }));
};

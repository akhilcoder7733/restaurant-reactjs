// src/data/fakeMenuData.js
import { faker } from "@faker-js/faker";

const cuisines = ["Indian", "Italian", "Chinese", "Mexican", "American"];

const fakeMenuData = cuisines.map((cuisine) => ({
  cuisine,
  items: Array.from({ length: 20 }).map(() => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    price: faker.commerce.price(150, 1200, 0, "₹"),
    // Stable image service (always loads)
image: `https://picsum.photos/400/300?random=${Math.floor(Math.random() * 1000)}`,
    description: faker.lorem.sentence(8),
  })),
}));

export default fakeMenuData;

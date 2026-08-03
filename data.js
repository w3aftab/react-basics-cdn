const cardProps = [
  {
    title: "First Card",
    para: "I am the 1st paragraph.",
  },
  {
    title: "Second Card",
    para: "I am the 2nd paragraph.",
  },
  {
    title: "Third Card",
    para: "I am the 3rd paragraph.",
  },
  {
    title: "Fourth Card",
    para: "I am the 4th paragraph.",
  },
];
/*
const getProducts = async (fn) => {
  try {
    const response = await fetch(
      "https://w3aftab.github.io/json-api/products.json",
    );
    if (!response.ok)
      throw new Error(`HTTP network error! Status: ${response.status}`);
    const data = await response.json();
    fn(data);
    // console.log(data);
  } catch (error) {
    console.log(error);
  } finally {
    console.log("Response Completed");
  }
};
*/

const products = [
  {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image:
      "https://w3aftab.github.io/api/products/images/items/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: {
      stars: 4.5,
      count: 87,
    },
    priceCents: 1090,
    keywords: ["socks", "sports", "apparel"],
  },
  {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    image:
      "https://w3aftab.github.io/api/products/images/items/intermediate-composite-basketball.jpg",
    name: "Intermediate Size Basketball",
    rating: {
      stars: 4,
      count: 127,
    },
    priceCents: 2095,
    keywords: ["sports", "basketballs"],
  },
  {
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image:
      "https://w3aftab.github.io/api/products/images/items/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: {
      stars: 4.5,
      count: 56,
    },
    priceCents: 799,
    keywords: ["tshirts", "apparel", "mens"],
  },
  {
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image:
      "https://w3aftab.github.io/api/products/images/items/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: {
      stars: 5,
      count: 2197,
    },
    priceCents: 1899,
    keywords: ["toaster", "kitchen", "appliances"],
  },
  {
    id: "3ebe75dc-64d2-4137-8860-1f5a963e534b",
    image:
      "https://w3aftab.github.io/api/products/images/items/6-piece-white-dinner-plate-set.jpg",
    name: "6 Piece White Dinner Plate Set",
    rating: {
      stars: 4,
      count: 37,
    },
    priceCents: 2067,
    keywords: ["plates", "kitchen", "dining"],
  },
  {
    id: "8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
    image:
      "https://w3aftab.github.io/api/products/images/items/6-piece-non-stick-baking-set.webp",
    name: "6-Piece Nonstick, Carbon Steel Oven Bakeware Baking Set",
    rating: {
      stars: 4.5,
      count: 175,
    },
    priceCents: 3499,
    keywords: ["kitchen", "cookware"],
  },
  {
    id: "dd82ca78-a18b-4e2a-9250-31e67412f98d",
    image:
      "https://w3aftab.github.io/api/products/images/items/plain-hooded-fleece-sweatshirt-yellow.jpg",
    name: "Plain Hooded Fleece Sweatshirt",
    rating: {
      stars: 4.5,
      count: 317,
    },
    priceCents: 2400,
    keywords: ["hoodies", "sweaters", "apparel"],
  },
  {
    id: "77919bbe-0e56-475b-adde-4f24dfed3a04",
    image:
      "https://w3aftab.github.io/api/products/images/items/luxury-tower-set-6-piece.jpg",
    name: "Luxury Towel Set - Graphite Gray",
    rating: {
      stars: 4.5,
      count: 144,
    },
    priceCents: 3599,
    keywords: ["bathroom", "washroom", "restroom", "towels", "bath towels"],
  },
  {
    id: "3fdfe8d6-9a15-4979-b459-585b0d0545b9",
    image:
      "https://w3aftab.github.io/api/products/images/items/liquid-laundry-detergent-plain.jpg",
    name: "Liquid Laundry Detergent, 110 Loads, 82.5 Fl Oz",
    rating: {
      stars: 4.5,
      count: 305,
    },
    priceCents: 2899,
    keywords: ["bathroom", "cleaning"],
  },
  {
    id: "58b4fc92-e98c-42aa-8c55-b6b79996769a",
    image:
      "https://w3aftab.github.io/api/products/images/items/knit-athletic-sneakers-gray.jpg",
    name: "Waterproof Knit Athletic Sneakers - Gray",
    rating: {
      stars: 4,
      count: 89,
    },
    priceCents: 3390,
    keywords: ["shoes", "running shoes", "footwear"],
  },
];

console.log(products);

export const orders = [
  {
    id: 1,
    customer: {
      name: "John Doe",
      address: "123 Main St",
      phone: "555-0123"
    },
    dispensary: {
      name: "Green Leaf Dispensary",
      address: "456 Market St"
    },
    status: "PLACED",
    borough: "BROOKLYN",
    items: [
      { name: "OG Kush", quantity: 2 },
      { name: "Blue Dream", quantity: 1 }
    ],
    createdAt: "2024-03-20T10:00:00Z"
  },
  {
    id: 2,
    customer: {
      name: "Jane Smith",
      address: "789 Oak Ave",
      phone: "555-0124"
    },
    dispensary: {
      name: "High Times",
      address: "321 Broadway"
    },
    status: "DISPATCHED",
    borough: "QUEENS",
    items: [
      { name: "Sour Diesel", quantity: 1 },
      { name: "White Widow", quantity: 2 }
    ],
    createdAt: "2024-03-20T09:30:00Z"
  },
  {
    id: 3,
    customer: {
      name: "Mike Johnson",
      address: "555 Pine St",
      phone: "555-0125"
    },
    dispensary: {
      name: "Cannabis Corner",
      address: "888 5th Ave"
    },
    status: "PLACED",
    borough: "MANHATTAN",
    items: [
      { name: "Purple Haze", quantity: 1 }
    ],
    createdAt: "2024-03-20T11:00:00Z"
  }
];

export const boroughs = [
  "BROOKLYN",
  "QUEENS",
  "MANHATTAN",
  "BRONX",
  "STATEN ISLAND"
];

export const orderStatuses = [
  "PLACED",
  "DISPATCHED",
  "DELIVERED",
  "CANCELLED"
]; 
// Constants for routing configuration
const BATCH_THRESHOLD = 5; // Maximum orders per batch
const FLEETS = {
  BROOKLYN: ["FLEET_A", "FLEET_B"],
  QUEENS: ["FLEET_C", "FLEET_D"],
  MANHATTAN: ["FLEET_E", "FLEET_F"],
  BRONX: ["FLEET_G"],
  "STATEN ISLAND": ["FLEET_H"]
};

// Function to group orders by borough
export const groupOrdersByBorough = (orders) => {
  return orders.reduce((acc, order) => {
    if (!acc[order.borough]) {
      acc[order.borough] = [];
    }
    acc[order.borough].push(order);
    return acc;
  }, {});
};

// Function to create optimized batches
export const createOptimizedBatches = (orders) => {
  const groupedOrders = groupOrdersByBorough(orders);
  const batches = {};

  Object.entries(groupedOrders).forEach(([borough, boroughOrders]) => {
    const availableFleets = FLEETS[borough] || [];
    const batchesForBorough = [];

    // Split orders into batches based on threshold
    for (let i = 0; i < boroughOrders.length; i += BATCH_THRESHOLD) {
      const batch = boroughOrders.slice(i, i + BATCH_THRESHOLD);
      const fleetIndex = Math.floor(batchesForBorough.length % availableFleets.length);
      const assignedFleet = availableFleets[fleetIndex];

      batchesForBorough.push({
        orders: batch,
        fleet: assignedFleet,
        borough,
        batchNumber: batchesForBorough.length + 1
      });
    }

    batches[borough] = batchesForBorough;
  });

  return batches;
};

// Function to check if any borough exceeds batch threshold
export const checkBoroughThresholds = (orders) => {
  const groupedOrders = groupOrdersByBorough(orders);
  const alerts = [];

  Object.entries(groupedOrders).forEach(([borough, boroughOrders]) => {
    if (boroughOrders.length >= BATCH_THRESHOLD) {
      alerts.push({
        borough,
        count: boroughOrders.length,
        message: `${boroughOrders.length} orders in ${borough} - Consider dispatching a new batch`
      });
    }
  });

  return alerts;
};

// Function to estimate delivery time based on time of day and borough
export const estimateDeliveryTime = (borough, timeOfDay) => {
  const baseTimes = {
    BROOKLYN: 45,
    QUEENS: 60,
    MANHATTAN: 30,
    BRONX: 50,
    "STATEN ISLAND": 90
  };

  const timeMultipliers = {
    morning: 1.0,    // 6 AM - 11 AM
    afternoon: 1.2,  // 11 AM - 4 PM
    evening: 1.5,    // 4 PM - 8 PM
    night: 1.3       // 8 PM - 6 AM
  };

  const baseTime = baseTimes[borough] || 45;
  const multiplier = timeMultipliers[timeOfDay] || 1.0;

  return Math.round(baseTime * multiplier);
}; 
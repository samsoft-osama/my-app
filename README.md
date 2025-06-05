# SRV'D Cannabis Ordering System

A multi-sided cannabis ordering system with NYC borough-based route optimization.

## Features

### Admin Dashboard
- View all open delivery orders
- Filter orders by borough
- Update order status (PLACED → DISPATCHED)
- Real-time order batching visualization
- Borough-based route optimization

### Routing Logic
- Groups orders by borough
- Optimizes delivery batches based on fleet availability
- Real-time batch threshold monitoring
- Estimated delivery times based on time of day and borough

## Architecture

### Frontend
- Next.js for the web application
- shadcn/ui for the component library
- Tailwind CSS for styling

### Data Management
- Client-side state management using React hooks
- Mock data structure for orders and routing

### Routing Logic
- Borough-based order grouping
- Fleet assignment optimization
- Batch threshold monitoring
- Time-based delivery estimation

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   └── page.js              # Main dashboard page
├── components/
│   └── RoutingInfo.js       # Route optimization component
├── data/
│   └── orders.js           # Mock data
└── utils/
    └── routing.js          # Routing logic utilities
```

## Next Steps

1. **Backend Integration**
   - Implement a proper backend API
   - Add database integration
   - Real-time updates using WebSocket

2. **Enhanced Routing**
   - Implement actual route optimization algorithms
   - Add real-time traffic data integration
   - Implement dynamic fleet assignment

3. **Mobile Responsiveness**
   - Optimize UI for mobile devices
   - Add mobile-specific features

4. **Additional Features**
   - Driver tracking
   - Customer notifications
   - Analytics dashboard
   - Order history and reporting

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

import 'dotenv/config';
import express, { type Request, type Response, type Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';

// File imports
import profileRoutes from './routes/profile.routes.ts';
import { errorHandler } from './middlewares/errorHandler.ts';
import { loggingMiddleware } from './middlewares/logging.ts';
import { limiter } from './middlewares/rate-limiting.ts';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Security and Utility Middleware
app.use(helmet());
app.use(cors());

// Middleware to parse JSON bodies
// app.use(express.tson());

// Rate limiting middleware
app.use(limiter);

// Logging middleware
app.use(loggingMiddleware);

// Import profile routes
app.use('/', profileRoutes);

// Base Test endpoint
app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to the Dynamic Profile API');
});

// Global error handling middleware
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
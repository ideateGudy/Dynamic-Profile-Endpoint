import 'dotenv/config';
import express, { type Request, type Response, type Express } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

// File imports
import profileRoutes from './routes/profile.routes.ts';
import { errorHandler } from './middlewares/errorHandler.ts';

const app: Express = express();
const PORT = process.env.PORT || 3000;

// Security and Utility Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('tiny'));


// Middleware to parse JSON bodies
// app.use(express.json());

// Import profile routes
app.use('/', profileRoutes);

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send('Welcome to the Dynamic Profile API');
});

// Global error handling middleware
app.use(errorHandler);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
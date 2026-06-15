import  express  from "express";
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger.js';

const  app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

import userRoutes from './routes/user.routes.js';
import postRoutes from './routes/post.routes.js';

app.use('/api/v1/users', userRoutes);
app.use('/api/v1/posts', postRoutes);


export default app;
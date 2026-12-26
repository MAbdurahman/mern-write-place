import express from 'express';
import morgan from 'morgan';
import dotenv from 'dotenv';
import colors from 'colors';
import cors from 'cors';
import helmet from 'helmet';
import expressMongoSanitize from '@exortek/express-mongo-sanitize';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import logger from './../middlewares/loggerMiddleware.js';
import errorsMiddleware from '../middlewares/errorsMiddleware.js';

/************************* setup config file *************************/
if (process.env.NODE_ENV !== 'production') {
   dotenv.config({path: './src/configs/config.env', quiet: true});
}

/***************************** variables *****************************/
const app = express();
colors.enabled = true;
const allowedDomains = [process.env.FRONTEND_URL, 'http://localhost:5173'];

/**************************** middlewares ****************************/
if (process.env.NODE_ENV === 'development') {
   app.use(morgan('dev'));
}
app.use(helmet());
app.use(
   cors({
      origin: function (origin, callback) {
         // bypass the requests with no origin (like curl requests, mobile apps, etc )
         if (!origin) {
            return callback(null, true);
         }

         if (allowedDomains.indexOf(origin) === -1) {
            let message = `This site ${origin} does not have access. Only specific domains are allowed to access!`.red;
            return callback(new Error(message), false);
         }
         return callback(null, true);
      },
      methods: ['GET', 'POST', 'DELETE', 'PATCH', 'PUT'],
      allowedHeaders: [
         'Content-Type',
         'Authorization',
         'Cache-Control',
         'Expires',
         'Pragma',
      ],
      credentials: true,
   })
);
app.set('query parser', 'extended');
app.use(express.json({limit: '10mb'})); // for parsing application/json
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
app.use(cookieParser());
app.use(expressMongoSanitize());
app.use(logger);

/*************************** import all routes ***************************/
import homeRoute from '../routes/homePageRoute.js';
import authRoutes from '../routes/authRoutes.js';
import postRoutes from '../routes/postRoutes.js';
import commentRoutes from '../routes/commentRoutes.js';
import dashboardRoutes from '../routes/dashboardRoutes.js';

/******************************** routes ********************************/
app.use('/', homeRoute);
app.use('/api/v1.0', authRoutes);
app.use('/api/v1.0', postRoutes);
app.use('/api/v1.0', commentRoutes);
app.use('/api/v1.0', dashboardRoutes);

/*************************** multer middleware ***************************/
app.use((err, req, res, next) => {
   if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
         return res.status(413).json({
            success: false,
            errMessage: 'Image must be 10 MB or smaller!'
         });
      }
      return res.status(400).json({
         success: false,
         errMessage: err.message,
      });
   }
   next(err);
});

/************************** errors middleware **************************/
app.use(errorsMiddleware);

export default app;
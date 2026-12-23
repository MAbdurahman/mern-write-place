import colors from 'colors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from '../models/userModel.js';
import connectDatabase from '../configs/databaseConfig.js';

/************************* configure setup *************************/
dotenv.config({path: './src/configs/config.env'});
colors.enabled = true;

/************************* connect MongoDB *************************/
connectDatabase().then(() => {});

const removeIsLoggedIn = async () => {
   try {
      await connectDatabase();

      const result = await User.updateMany(
         {},
         { $unset: { isLoggedIn: 1 } },
         { strict: false }
      );

      console.log(`  ➔  Updated Data:  ${result.modifiedCount} user documents!`.green.italic.bold);

   } catch (err) {
      console.error(`  ➔  Updated Data:  Error - ${err.message}`.red.italic.bold);

   } finally {
      await mongoose.connection.close();
   }
};

removeIsLoggedIn();
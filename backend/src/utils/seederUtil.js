/************************* imports *************************/
import dotenv from 'dotenv';
import colors from 'colors';
import slugify from 'slugify';
import connectDatabase from '../configs/databaseConfig.js';
import Post from '../models/postModel.js';
import User from '../models/userModel.js';
import posts from '../data/postsData.js';
import users from '../data/usersData.js';

/************************* configure setup *************************/
dotenv.config({path: './src/configs/config.env'});
colors.enabled = true;

/************************* connect MongoDB *************************/
connectDatabase().then(() => {});

/********************** insert resources to the database **********************/
const insertSeededResources = async () => {
   try {
      await Post.deleteMany({});
      await User.deleteMany({});

      const createdUsers = await User?.insertMany(users);

      if (!createdUsers.length) {
         throw new Error(`No users were created!`.red.italic);
      }

      const adminUser = createdUsers[0]?._id;

      const createdPosts = posts?.map(post => {
         return {
            ...post,
            author: adminUser,
            slug: slugify(post.title, {
               lower: true,
               strict: true,
            }),
         }
      });
      await Post?.insertMany(createdPosts);

      console.log(`  ➔  Seeded Data:  Successfully inserted data to database!`.green.italic.bold);
      process.exit(0);
   } catch (err) {
      console.log(`  ➔  Seeded Data:  Error - ${err.message}`.red.italic.bold);
      process.exit(1);
   }
};

/********************** delete resources from the database **********************/
const deleteSeededResources = async () => {
   try {
      await Post.deleteMany({});
      await User.deleteMany({});

      console.log(`  ➔  Seeded Data:  Successfully deleted data from database!`.green.italic.bold);
      process.exit(0);

   } catch (err) {
      console.log(`  ➔  Seeded Data:  Error - ${err.message}`.red.italic.bold);
      process.exit(1);

   }
};

if (process.argv[2] === '-delete') {
   deleteSeededResources().then(() => {});

} else if (process.argv[2] === '-insert') {
   insertSeededResources().then(() => {});

} else {
   console.log(`➔  Seeded Data: This command requires second argument to be '-delete' or '-insert'!`.yellow.bold.italic);
   process.exit(0);

}
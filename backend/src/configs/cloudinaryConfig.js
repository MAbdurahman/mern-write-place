import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import colors from 'colors';

/************************* configure setup *************************/
colors.enable();
dotenv.config({path: './src/configs/config.env', quiet: true});

const connectCloudinary = async () => {
   cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true,
   });

   try {
      const result = await cloudinary.api.ping();
      console.log(`  ➔  Cloudinary:  Connected to Cloudinary result - ${result.status}`.italic.bold.cyan);
   } catch (error) {
      console.log(`  ➔  Cloudinary:  Authentication Failed - ${error.message}`.red.italic.bold);

   }
};


/*export const uploadUserImage = async (file, folder) => {
   if (!file?.tempFilePath) {
      throw new Error('No temporary image file path was provided.'.red.italic.bold);
   }

   return await cloudinary.uploader.upload(file.tempFilePath, {

      folder,
      upload_preset: 'mern-write-place-users',
      resource_type: 'image',
   });
};*/

export const uploadUserImage = async (file, options) => {
   return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
         {
            ...options,
            resource_type: 'image'
         },
         (error, result) => {
            if (error) {
               return reject(error);
            }
            resolve(result);
         }
      );
      stream.end(file.buffer);
   });
}



/*export const uploadPostImage = async (file, folder) => {
   if (!file?.tempFilePath) {
      throw new Error('No temporary image file path was provided.'.red.italic.bold);
   }

   return await cloudinary.uploader.upload(file.tempFilePath, {

      folder,
      upload_preset: 'mern-write-place-posts',
      resource_type: 'image',
   });
};*/

export const uploadPostImage = async (file, folder) => {
   return new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
         {
            folder,
            upload_preset: 'mern-write-place-posts',
            resource_type: 'image'
         },
         (error, result) => {
            if (error) {
               return reject(error);
            }
            resolve(result);
         }
      );
      stream.end(file.buffer);
   })
}

export const deleteImage = async (publicId) => {
   const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: 'image',
   });

   return result.result === 'ok';
};

export default connectCloudinary;
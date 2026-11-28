import { v2 as cloudinary } from 'cloudinary';
import colors from 'colors';

colors.enable();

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

export const upload_file = async (file, folder) => {
   if (!file?.tempFilePath) {
      throw new Error('No temporary image file path was provided.'.red.italic.bold);
   }

   return await cloudinary.uploader.upload(file.tempFilePath, {
      upload_preset,
      folder,
      resource_type: 'image',
   });
};

export const delete_file = async (publicId) => {
   const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: 'image',
   });

   return result.result === 'ok';
};

export default connectCloudinary;
import {v2 as cloudinary} from 'cloudinary';

const connectCloudinary = async () => {
   cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
      secure: true
   });
};


export const upload_file = (file, folder) => {
   return new Promise((resolve, reject) => {
      cloudinary.v2.uploader.upload(file, (result) => {
            resolve({public_id: result.public_id, url: result.url});
         },
         {
            resource_type: 'auto',
            folder: folder
         });
   });
};

export const delete_file = async (file) => {
   const res = await cloudinary.v2.uploader.destroy(file);

   if (res?.result === 'ok') {
      return true;
   }
}


export default connectCloudinary;
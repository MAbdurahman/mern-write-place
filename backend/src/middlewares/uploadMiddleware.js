import multer from 'multer';

const allowedTypes = new Set([
   'image/jpeg',
   'image/png',
   'image/webp'
]);

export const uploadProfileImage = multer({
   storage: multer.memoryStorage(),

   limits: {
      fileSize: 10 * 1024 * 1024,
      files: 1,
      fields: 20,
   },

   fileFilter: (req, file, callback) => {
      if (!allowedTypes.has(file.mimetype)) {
         const error = new Error('Only JPEG, PNG, and WebP images are allowed!');
         error.statusCode = 415;
         return callback(error);
      }

      callback(null, true);
   },
});
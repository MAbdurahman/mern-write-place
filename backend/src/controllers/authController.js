/************************** imports **************************/
import crypto from 'crypto';
import User from '../models/userModel.js';
import asyncHandler from '../utils/asyncHandlerUtil.js';
import messageHandler from '../utils/messageHandlerUtil.js';
import setCookieAndToken from '../utils/setCookieAndTokenUtil.js';
import {
   getFirstName,
   validateEmail,
   validatePassword,
   validateFullname
} from '../utils/functionsUtil.js';
import {sendPasswordResetRequestTemplate} from '../services/email/sendEmails.js';
import {sendPasswordResetSuccessTemplate} from '../services/email/sendEmails.js';
import {sendVerificationEmailTemplate} from '../services/email/sendEmails.js';
import {sendWelcomeEmailTemplate} from '../services/email/sendEmails.js';
import {delete_file, upload_file} from '../configs/cloudinaryConfig.js';
import ApiError from '../utils/apiErrorUtil.js';

export const signUpUser = asyncHandler(async (req, res, next) => {
   const {fullname, email, password} = req.body;

   if (!fullname) {
      return next(messageHandler('First and last name are required!', 400));
   }
   if (validateFullname(fullname).isValid === false) {
      const {error} = validateFullname(fullname);
      return next(messageHandler(error, 406));
   }

   if (!email) {
      return next(messageHandler('Email is required', 400));
   }
   if (validateEmail(email).isValid === false) {
      const {error} = validateEmail(email);
      return next(messageHandler(error, 406));
   }

   if (!password) {
      return next(messageHandler('Password is required', 400));
   }
   if (validatePassword(password).isValid === false) {
      const {error} = validatePassword(password);
      return next(messageHandler(error, 406));
   }

   /******************** find out if an user already exists ********************/
   const userAlreadyExists = await User?.findOne({email});

   if (userAlreadyExists) {
      return next(messageHandler('User already exists!', 409));
   }

   /************************* create user and save user ************************/

   const newUser = await new User({
      fullname,
      email,
      password
   });

   await newUser.save();

   const {password: pass, ...rest} = newUser._doc;

   res.status(201).json({
      message: `${getFirstName(fullname)} signed up successfully!`,
      success: true,
      user: rest
   });

});

export const verifyEmail = asyncHandler(async (req, res, next) => {
   const {code} = req.body;
   if (!code) {
      return next(messageHandler('Code is required!', 401));
   }

   const user = await User.findOne({
      verificationToken: code,
      verificationTokenExpiresAt: {$gt: Date.now()}
   });

   if (!user) {
      return next(messageHandler('Invalid or expired verification token!', 401));
   }

   user.isVerified = true;
   user.verificationToken = undefined;
   user.verificationTokenExpiresAt = undefined;
   await user.save();

   await sendWelcomeEmailTemplate(user, res, next);

});

export const signInUser = asyncHandler(async (req, res, next) => {
   const {email, password} = req.body;

   if (!email) {
      return next(messageHandler('Email is required', 400));
   }
   if (validateEmail(email).isValid === false) {
      const {error} = validateEmail(email);
      return next(messageHandler(error, 406));
   }

   if (!password) {
      return next(messageHandler('Password is required', 400));
   }
   if (validatePassword(password).isValid === false) {
      const {error} = validatePassword(password);
      return next(messageHandler(error, 406));
   }

   const isValidUser = await User?.findOne({email}).select('+password');
   if (!isValidUser) {
      return next(messageHandler('User not found!', 404));
   }

   const hasValidPassword = await isValidUser.comparePassword(password);
   if (!hasValidPassword) {
      return next(messageHandler('Invalid credentials!', 401));
   }

   if (!isValidUser.isLoggedIn) {
      await isValidUser.toggleIsLoggedIn();
      await isValidUser.updateLastLoginTime();
   }

   setCookieAndToken(isValidUser, res, 200);

});

export const signOutUser = asyncHandler(async (req, res, next) => {
   const user = req.user;

   if (!user) {
      return next(messageHandler('User not found!', 404));
   }
   if (user.isLoggedIn) {
      await user.toggleIsLoggedIn();
   }

   res.cookie('write_place_access', null, {
      expires: new Date(Date.now()),
      httpOnly: true
   });

   res.status(200).json({
      message: `${getFirstName(user?.fullname)} signed out successfully!`,
      success: true,
      isLoggedIn: user.isLoggedIn
   });
});

export const getCurrentUserProfile = asyncHandler(async (req, res, next) => {
   const user = await User.findById(req?.user?._id).select('-password');

   if (!user) {
      return next(messageHandler('User not found!', 404));
   }

   res.status(200).json({
      message: `${user?.fullname} retrieved profile successfully!`,
      success: true,
      user: user
   });
});

export const updateCurrentUserPassword = asyncHandler(async (req, res, next) => {
   const {oldPassword, newPassword} = req.body;
   const user = await User.findById(req.user.id).select('+password');

   if (!user) {
      return next(messageHandler('User not found!', 404));
   }

   const isOldPasswordValid = await user.comparePassword(oldPassword);
   if (!isOldPasswordValid) {
      return next(messageHandler('Old password is incorrect!', 401));
   }

   if (!newPassword) {
      return next(messageHandler('New password is required', 400));
   }
   if (validatePassword(newPassword).isValid === false) {
      const {error} = validatePassword(newPassword);
      return next(messageHandler(error, 406));
   }

   user.password = newPassword;
   await user.save();

   setCookieAndToken(user, res, 200);
});

export const updateCurrentUserProfile = asyncHandler(async (req, res, next) => {

   const body = req.body ?? {};

   const {fullname, email} = body;

   const profile = {
      bio: body['profile[bio]']
   };

   const socialLinks = {
      github: body['socialLinks[github]'],
      website: body['socialLinks[website]']
   };

   // Safe even if no file is included:
   const image = req.files?.['profile[image]'];


   const user = await User.findById(req.user.id);

   if (!user) {
      return next(messageHandler('User not found!', 404));
   }

   if (fullname !== undefined) {
      const fullnameValidation = validateFullname(fullname);

      if (!fullnameValidation.isValid) {
         return next(messageHandler(fullnameValidation.error, 406));
      }
   }

   if (email !== undefined) {
      const emailValidation = validateEmail(email);

      if (!emailValidation.isValid) {
         return next(messageHandler(emailValidation.error, 406));
      }
   }

   const userNewData = {};

   if (fullname !== undefined) {
      userNewData.fullname = fullname;
   }
   if (email !== undefined) {
      userNewData.email = email;
   }

   if (profile.bio !== undefined || image) {
      userNewData.profile = {
         bio: user.profile?.bio || '',
         image: user.profile?.image || {}
      };

      if (profile.bio !== undefined) {
         userNewData.profile.bio = profile.bio;
      }

      if (image) {
         const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

         if (image.size > MAX_IMAGE_SIZE) {
            return next(new ApiError('Image must be 10 MB or smaller!', 400));
         }

         if (user.profile?.image?.public_id) {
            await delete_file(user.profile.image.public_id);
         }

         const result = await upload_file(
            image,
            {
               upload_preset: 'mern-write-place/users',
               folder: 'mern-write-place/users/',
               width: 128,
               crop: 'scale'
            }
         );

         console.log('cloudinary', result);

         userNewData.profile.image = {
            public_id: result.public_id,
            url: result.secure_url
         };
      }
   }

   if (
      socialLinks.github !== undefined ||
      socialLinks.website !== undefined
   ) {
      userNewData.socialLinks = {
         github: socialLinks.github ?? user.socialLinks?.github ?? '',
         website: socialLinks.website ?? user.socialLinks?.website ?? ''
      };
   }

   /************ only reject an email that belongs to ANOTHER user. *************/
   if (email !== undefined && email !== user.email) {
      const userAlreadyExists = await User.findOne({email});

      if (userAlreadyExists) {
         return next(messageHandler('User already exists!', 409));
      }
   }

   const updatedUser = await User.findByIdAndUpdate(
      req.user.id,
      userNewData,
      {
         returnDocument: 'after',
         runValidators: true
      }
   ).select('-password');

   res.status(200).json({
      message: `${updatedUser.fullname} updated profile successfully!`,
      success: true,
      user: updatedUser
   });
});


export const sendPasswordReset = asyncHandler(async (req, res, next) => {
   const {email} = req.body;
   if (!email) {
      return next(messageHandler('Email is required', 400));
   }
   if (validateEmail(email).isValid === false) {
      const {error} = validateEmail(email);
      return next(messageHandler(error, 406));
   }

   const isValidUser = await User?.findOne({email});
   if (!isValidUser) {
      return next(messageHandler('User not found!', 404));
   }

   const resetPasswordToken = isValidUser.generateResetPasswordToken();
   await isValidUser.save({validateBeforeSave: false});

   const resetPasswordURL = `${process.env.FRONTEND_URL}/api/v1.0/auth/password/reset/${resetPasswordToken}`;
   await sendPasswordResetRequestTemplate(isValidUser, resetPasswordURL, res, next);

});

export const verifyTokenAndResetPassword = asyncHandler(async (req, res, next) => {
   const {token} = req.params;
   const {password, confirmedPassword} = req.body;
   const resetPasswordToken = crypto.createHash('sha256').update(token).digest('hex');

   const isValidUser = await User.findOne({
      resetPasswordToken,
      resetPasswordExpiresAt: {$gt: Date.now()}
   });
   if (!isValidUser) {
      return next(messageHandler('Token is invalid or has expired!', 400));
   }

   if (!password) {
      return next(messageHandler('Password is required', 400));
   }
   if (validatePassword(password).isValid === false) {
      const {error} = validatePassword(password);
      return next(messageHandler(error, 406));
   }
   if (!confirmedPassword) {
      return next(messageHandler('Confirmed password is required!', 400));
   }
   if (password !== confirmedPassword) {
      return next(messageHandler('Confirmed password does not match password!', 400));
   }

   isValidUser.password = password;
   isValidUser.resetPasswordToken = undefined;
   isValidUser.resetPasswordExpiresAt = undefined;
   await isValidUser.save();

   await sendPasswordResetSuccessTemplate(isValidUser, res, next);

});

export const getAllUsersAdmin = asyncHandler(async (req, res, next) => {
   const users = await User.find({}).sort({fullname: 1});

   if (!users) {
      return next(messageHandler(`This resource ${User} does not exist!`, 404));
   }
   const count = users?.length;

   res.status(200).json({
      message: 'Admin - all users retrieved successfully!',
      success: true,
      count: count,
      users: users
   });
});

export const getSingleUserAdmin = asyncHandler(async (req, res, next) => {
   const {userId} = req.params;
   const user = await User.findById(userId).select('-password');

   if (!user) {
      return next(
         messageHandler(`User not found with id: ${userId}`, 404)
      );
   }

   res.status(200).json({
      message: `Admin -  Retrieved ${user?.fullname}'s profile successfully! `,
      success: true,
      user: user
   });
});

export const updateUserProfileAdmin = asyncHandler(async (req, res, next) => {
   const {userId} = req.params;
   const body = req.body ?? {};

   const {fullname, email, role} = body;

   const bio = body['profile[bio]'];
   const github = body['socialLinks[github]'];
   const website = body['socialLinks[website]'];
   const image = req.files?.['profile[image]'];

   const user = await User.findById(userId);

   if (!user) {
      return next(messageHandler('User not found!', 404));
   }

   const updates = {};

   if (fullname !== undefined) {
      const validation = validateFullname(fullname);

      if (!validation.isValid) {
         return next(messageHandler(validation.error, 406));
      }

      updates.fullname = fullname;
   }

   if (email !== undefined) {
      const validation = validateEmail(email);

      if (!validation.isValid) {
         return next(messageHandler(validation.error, 406));
      }

      const existingUser = await User.findOne({
         email,
         _id: {$ne: userId}
      });

      if (existingUser) {
         return next(messageHandler('User already exists!', 409));
      }

      updates.email = email;
   }

   if (role !== undefined) {
      if (!['user', 'admin'].includes(role)) {
         return next(messageHandler('Invalid user role!', 400));
      }

      updates.role = role;
   }

   if (bio !== undefined) {
      updates['profile.bio'] = bio;
   }

   if (github !== undefined) {
      updates['socialLinks.github'] = github;
   }

   if (website !== undefined) {
      updates['socialLinks.website'] = website;
   }

   if (image) {
      const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

      if (image.size > MAX_IMAGE_SIZE) {
         return next(new ApiError('Image must be 10 MB or smaller!', 400));
      }

      if (user.profile?.image?.public_id) {
         await delete_file(user.profile.image.public_id);
      }

      const result = await upload_file(image, 'mern-write-place/users/');

      updates['profile.image'] = {
         public_id: result.public_id,
         url: result.secure_url
      };
   }

   if (Object.keys(updates).length === 0) {
      return next(messageHandler('No update fields were provided.', 400));
   }

   const updatedUser = await User.findByIdAndUpdate(
      userId,
      {$set: updates},
      {
         returnDocument: 'after',
         runValidators: true
      }
   ).select('-password');

   res.status(200).json({
      success: true,
      message: `Admin updated ${updatedUser.fullname}'s profile successfully!`,
      user: updatedUser
   });
});

export const deleteUserAdmin = asyncHandler(async (req, res, next) => {
   const {userId} = req.params;
   const user = await User.findById(userId).select('+password');

   if (!user) {
      return next(
         messageHandler(`User not found with id: ${userId}`, 404));
   }

   if (user.profile.image.url !== undefined) {
      const imageId = user.profile.image.public_id;
      await delete_file(imageId);
   }

   await User.deleteOne({_id: user._id});

   res.status(200).json({
      message: 'Admin - user deleted successfully!',
      success: true,
      user: {}
   });
});
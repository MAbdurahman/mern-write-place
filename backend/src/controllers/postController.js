import Post from './../models/postModel.js';
import asyncHandler from '../utils/asyncHandlerUtil.js';
import messageHandler from '../utils/messageHandlerUtil.js';
import {delete_file, upload_file} from '../configs/cloudinaryConfig.js';

export const getAllPosts = asyncHandler(async (req, res, next) => {
   const posts = await Post.find({});

   if (!posts) {
      return next(messageHandler('This resource not found!', 404));
   }

   res.status(200).json({
      success: true,
      message: 'Admin successfully retrieved all posts!',
      posts
   });
});

export const getSinglePost = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const post =  await Post.findById(postId);

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }

   res.status(200).json({
      success: true,
      message: 'Successfully retrieved single post!',
      post
   });

});

export const getAllPostsAdmin = asyncHandler(async (req, res, next) => {
   const posts = await Post.find({});

   if (!posts) {
      return next(messageHandler('This resource not found!', 404));
   }

   res.status(200).json({
      success: true,
      message: 'Admin successfully retrieved all posts!',
      posts
   });
});

export const getSinglePostAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const post =  await Post.findById(postId);

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }

   res.status(200).json({
      success: true,
      message: 'Admin successfully retrieved single posts!',
      post
   });
});

export const createPostAdmin =  asyncHandler(async (req, res, next) => {});

export const updatePostAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const post =  await Post.findById(postId);

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }
});

export const deletePostAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const post =  await Post.findById(postId);

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }
   await post.remove();

   res.status(200).json({
      success: true,
      message: 'Admin successfully deleted post!',
   });
});
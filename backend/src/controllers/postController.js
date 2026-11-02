import Post from './../models/postModel.js';
import asyncHandler from '../utils/asyncHandlerUtil.js';
import messageHandler from '../utils/messageHandlerUtil.js';




export const getAllPosts = asyncHandler(async (req, res, next) => {});

export const getSinglePost = asyncHandler(async (req, res, next) => {});

export const getAllPostsAdmin = asyncHandler(async (req, res, next) => {});

export const getSinglePostAdmin = asyncHandler(async (req, res, next) => {});

export const createPostAdmin =  asyncHandler(async (req, res, next) => {});

export const updatePostAdmin = asyncHandler(async (req, res, next) => {});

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
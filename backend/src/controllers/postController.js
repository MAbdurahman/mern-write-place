import Post from './../models/postModel.js';
import asyncHandler from '../utils/asyncHandlerUtil.js';
import messageHandler from '../utils/messageHandlerUtil.js';
import {deleteImage, uploadPostImage} from '../configs/cloudinaryConfig.js';

export const getAllPosts = asyncHandler(async (req, res, next) => {
   const posts = await Post.find({});

   if (!posts) {
      return next(messageHandler('This resource not found!', 404));
   }

   res.status(200).json({
      success: true,
      message: 'Successfully retrieved all posts!',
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

export const createPostAdmin =  asyncHandler(async (req, res, next) => {
   const { title, excerpt, content, category, status, tags, coverImage } = req.body;

   const post = await Post.create({
      title,
      excerpt,
      content,
      category,
      status: status || 'draft',
      tags: Array.isArray(tags)
         ? tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean)
         : [],
      coverImage: {
         public_id: coverImage?.public_id || '',
         url: coverImage?.url || ''
      },
      author: req.user._id
   });

   res.status(201).json({
      success: true,
      message: 'Post created successfully!',
      post
   });
});

export const updatePostAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const {title, excerpt, content, category, status, tags, coverImage} = req.body;

   const post =  await Post.findById(postId);

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }

   const postNewData = {};

   if (title !== undefined) {
      postNewData.title = title;
   }

   if (excerpt !== undefined) {
      postNewData.excerpt = excerpt;
   }

   if (content !== undefined) {
      postNewData.content = content;
   }

   if (category !== undefined) {
      postNewData.category = category;
   }

   if (status !== undefined) {
      postNewData.status = status;
   }

   if (tags !== undefined) {
      postNewData.tags = Array.isArray(tags)
         ? tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean)
         : [];
   }

   if (coverImage !== undefined) {
      const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

      if (coverImage.size > MAX_IMAGE_SIZE) {
         return next(new ApiError('Image must be 10 MB or smaller!', 400));
      }

      if (post.coverImage.public_id) {
         await deleteImage(post.coverImage.public_id);
      }
      
      const result = await uploadPostImage(
         coverImage,
         {
            folder: 'posts',
            width: 600,
            crop: 'scale'
         }
      );

      if (result) {
         postNewData.coverImage = {
            public_id: result.public_id,
            url: result.secure_url
         }
      }
   }

   const updatedPost = await Post.findByIdAndUpdate(postId, postNewData, {
      new: true,
      runValidataors: true
   });

   res.status(200).json({
      message: 'Admin - updated post successfully!',
      success: true,
      post: updatedPost
   });
});

export const deletePostAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const post =  await Post.findById(postId);

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }

   if (post.coverImage.url !== undefined) {
      const postId = post.coverImage.public_id;
      await deleteImage(postId);
   }

   await Post.deleteOne({_id: post._id});

   res.status(200).json({
      message: 'Admin - successfully deleted post!',
      success: true,
      post: {}
   });
});

export const getPostBySlug = asyncHandler(async (req, res, next) => {
   const post = await Post.findOneAndUpdate(
      {
         slug: req.params.slug,
         status: 'published'
      },
      {
         $inc: {
            views: 1,
            readCount: 1
         }
      },
      {
         new: true,
         runValidators: true
      }
   ).populate('author', 'fullname profile.image.url');

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }

   res.status(200).json({
      message: 'Post updated successfully!',
      success: true,
      post
   });
})

export const getPostByTag = asyncHandler(async (req, res, next) => {
   const post = await Post.findOneAndUpdate(
      {
         tags: req.params.tag,
         status: 'published'
      },
      {
         $inc: {
            views: 1,
            readCount: 1
         }
      },
      {
         new: true,
         runValidators: true
      }
   ).populate('author', 'fullname profile.image.url');

   if (!post) {
      return next(messageHandler('Post not found!', 404));
   }

   res.status(200).json({
      message: 'Post updated successfully!',
      success: true,
      post
   });

});
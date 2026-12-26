import mongoose from 'mongoose';
import Comment from './../models/commentModel.js';
import Post from './../models/postModel.js';
import asyncHandler from '../utils/asyncHandlerUtil.js';
import messageHandler from '../utils/messageHandlerUtil.js';


const isAdmin = (user) => user?.role === 'admin';

const isOwner = (comment, user) => Boolean(user && comment.author.toString() === user._id.toString());

const isValidId = (id) => mongoose.isValidObjectId(id);

export const addComment = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const {content} = req.body;

   if (!isValidId(postId)) {
      return next(messageHandler('Invalid post Id!', 400));
   }

   if (typeof content !== 'string' || !content.trim()) {
      return next(messageHandler('Content is required!', 400));
   }

   const postExists = await Post.exists({_id: postId});

   if (!postExists) {
      return next(messageHandler('Post does not exists!', 404));
   }

   const comment = await Comment.create({
      post: postId,
      author: req.user._id,
      content
   });

   res.status(201).json({
      success: true,
      message: 'Comment successfully submitted approval!',
      comment
   });
});

export const getAllComments = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;

   if (!isValidId(postId)) {
      return next(messageHandler('Invalid post Id!', 400));
   }

   const page = Number(req.query.page ?? 1);
   const limit = Number(req.query.limit ?? 10);

   if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
   ) {
      return res.status(400).json({
         message: 'Page must be positive and limit must be between 1 and 100'
      });
   }

   const filter = {post: postId};

   if (!(isAdmin(req.user) && req.query.includePending === 'true')) {
      filter.isApproved = true;
   }

   const [comments, total] = await Promise.all([
      Comment.find(filter)
         .populate('author', 'profile.image.url') // Replace "name" with your public user field.
         .sort({createdAt: -1, _id: -1})
         .skip((page - 1) * limit)
         .limit(limit)
         .lean(),
      Comment.countDocuments(filter)
   ]);

   res.status(200).json({
      comments,
      pagination: {
         page,
         limit,
         total,
         pages: Math.ceil(total / limit)
      }
   });
});

export const getCommentDetails = asyncHandler(async (req, res, next) => {
   const {commentId} = req.params;

   if (!isValidId(commentId)) {
      return next(messageHandler('Invalid comment Id!', 400));
   }

   const comment = await Comment.findById(commentId);

   if (!comment ||
      (!comment.isApproved && !isOwner(comment, req.user) && !isAdmin(req.user))) {
      return next(messageHandler('Comment not found!', 404));
   }

   await comment.populate('author', 'fullname');

   res.status(200).json({
      success: true,
      message: 'Successfully retrieved comment detail!',
      comment
   });
});

export const updateComment = asyncHandler(async (req, res, next) => {
   const {commentId} = req.params;

   if (!isValidId(commentId)) {
      return next(messageHandler('Invalid comment Id!', 400));
   }

   const comment = await Comment.findById(commentId);
   if (!comment) {
      return next(messageHandler('Comment not found!', 404));
   }


   if (!isOwner(comment, req.user) && !isAdmin(req.user)) {
      return next(messageHandler('Unauthorized', 403));
   }

   const {content, isApproved} = req.body;
   const hasContent = content !== undefined;
   const hasApproval = isApproved !== undefined;

   if (!hasContent && !hasApproval) {
      return next(messageHandler('No supported fields provided!', 400));
   }

   if (hasApproval && !isAdmin(req.user)) {
      return next(messageHandler('Only admins can change approval status!', 403));
   }

   if (hasApproval && typeof isApproved !== 'boolean') {
      return next(messageHandler('isApproved must be a boolean!', 400));
   }

   if (hasContent) {
      if (typeof content !== 'string' || !content.trim()) {
         return next(messageHandler('Content is required!', 400));
      }

      comment.content = content;
      comment.isApproved = false;
   }

   // An admin may explicitly approve the new content in the same request.
   if (hasApproval) {
      comment.isApproved = isApproved;
   }

   await comment.save();

   res.status(200).json({
      success: true,
      message: 'Comment successfully updated!',
      comment
   });
});

export const deleteComment = asyncHandler(async (req, res, next) => {
   const {commentId} = req.params;

   const comment = await Comment.findById(commentId);
   if (!comment) {
      return next(messageHandler('Comment not found!', 404));
   }

   if (!isOwner(comment, req.user) && !isAdmin(req.user)) {
      return next(messageHandler('User is not authorized!', 403));
   }

   await comment.deleteOne({_id: comment._id});


   res.status(200).json({
      success: true,
      message: 'Comment successfully deleted!',
      comment: {}
   });
});


export const getAllCommentsAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;

   if (!isValidId(postId)) {
      return next(messageHandler('Invalid post Id!', 400));
   }

   const page = Number(req.query.page ?? 1);
   const limit = Number(req.query.limit ?? 10);

   if (
      !Number.isInteger(page) ||
      page < 1 ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
   ) {
      return res.status(400).json({
         message: 'Page must be positive and limit must be between 1 and 100'
      });
   }

   const filter = {post: postId};

   if (!(isAdmin(req.user) && req.query.includePending === 'true')) {
      filter.isApproved = true;
   }

   const [comments, total] = await Promise.all([
      Comment.find(filter)
         .populate('author', 'profile[image.url]') // Replace "name" with your public user field.
         .sort({createdAt: -1, _id: -1})
         .skip((page - 1) * limit)
         .limit(limit)
         .lean(),
      Comment.countDocuments(filter)
   ]);

   res.status(200).json({
      comments,
      pagination: {
         page,
         limit,
         total,
         pages: Math.ceil(total / limit)
      }
   });
});

export const getCommentDetailsAdmin = asyncHandler(async (req, res, next) => {
   const {commentId} = req.params;

   if (!isValidId(commentId)) {
      return next(messageHandler('Invalid comment Id!', 400));
   }

   const comment = await Comment.findById(commentId);

   if (!comment) {
      return next(messageHandler('Comment not found!', 404));
   }

   await comment.populate('author', 'fullname');

   res.status(200).json({
      success: true,
      message: 'Admin successfully retrieved comment details!',
      comment
   });
});

export const addCommentAdmin = asyncHandler(async (req, res, next) => {
   const {postId} = req.params;
   const {content} = req.body;

   if (!isValidId(postId)) {
      return next(messageHandler('Invalid post Id!', 400));
   }

   if (typeof content !== 'string' || !content.trim()) {
      return next(messageHandler('Content is required!', 400));
   }

   const postExists = await Post.exists({_id: postId});

   if (!postExists) {
      return next(messageHandler('Post does not exists!', 404));
   }

   const comment = await Comment.create({
      post: postId,
      author: req.user._id,
      content
   });

   res.status(201).json({
      success: true,
      message: 'Admin successfully added comment for approval!',
      comment
   });
});

export const updateCommentAdmin = asyncHandler(async (req, res, next) => {
   const {commentId} = req.params;

   if (!isValidId(commentId)) {
      return next(messageHandler('Invalid comment Id!', 400));
   }

   const comment = await Comment.findById(commentId);
   if (!comment) {
      return next(messageHandler('Comment not found!', 404));
   }


   if (!isOwner(comment, req.user) && !isAdmin(req.user)) {
      return next(messageHandler('Unauthorized', 403));
   }

   const {content, isApproved} = req.body;
   const hasContent = content !== undefined;
   const hasApproval = isApproved !== undefined;

   if (!hasContent && !hasApproval) {
      return next(messageHandler('No supported fields provided!', 400));
   }

   if (hasApproval && !isAdmin(req.user)) {
      return next(messageHandler('Only admins can change approval status!', 403));
   }

   if (hasApproval && typeof isApproved !== 'boolean') {
      return next(messageHandler('isApproved must be a boolean!', 400));
   }

   if (hasContent) {
      if (typeof content !== 'string' || !content.trim()) {
         return next(messageHandler('Content is required!', 400));
      }

      comment.content = content;
      comment.isApproved = false;
   }

   // An admin may explicitly approve the new content in the same request.
   if (hasApproval) {
      comment.isApproved = isApproved;
   }

   await comment.save();

   res.status(200).json({
      success: true,
      message: 'Comment successfully updated!',
      comment
   });
});

export const deleteCommentAdmin = asyncHandler(async (req, res, next) => {
   const {commentId} = req.params;

   const comment = await Comment.findById(commentId);
   if (!comment) {
      return next(messageHandler('Comment not found!', 404));
   }

   await comment.deleteOne({_id: comment._id});

   res.status(200).json({
      success: true,
      message: 'Admin successfully deleted comment!',
      comment: {}
   });
});
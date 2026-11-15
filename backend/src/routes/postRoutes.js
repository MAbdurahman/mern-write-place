import express from 'express';
import {
   getSinglePost,
   getAllPosts,
   getPostBySlug,
   getPostByTag,
   createPostAdmin,
   updatePostAdmin,
   deletePostAdmin, getAllPostsAdmin, getSinglePostAdmin
} from '../controllers/postController.js';
import {authenticateUser, authorizeRoles} from '../middlewares/authMiddleware.js';

/*************************** variables ***************************/
const router = express.Router();

/************************** post routes **************************/
router.get('/posts', getAllPosts);
router.get('/posts/:postId', getSinglePost);
router.get('/posts/slug/:slug', getPostBySlug);
router.get('/posts/tag/:tag', getPostByTag);

/************************* admin routes *************************/
router.get('admin/posts', authenticateUser, authorizeRoles('admin'), getAllPostsAdmin);
router.get('/admin/posts/:postId', authenticateUser, authorizeRoles('admin'), getSinglePostAdmin);
router.post('/admin/posts', authenticateUser, authorizeRoles('admin'), createPostAdmin);
router.put('/admin/posts/:postId', authenticateUser, authorizeRoles('admin'), updatePostAdmin);
router.delete('/admin/posts/:postId', authenticateUser, authorizeRoles('admin'), deletePostAdmin);

export default router;
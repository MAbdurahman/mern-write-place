import express from 'express';
import {
   getSinglePost,
   getAllPosts,
   getPostBySlug,
   getPostsByTag,
   createPostAdmin,
   updatePostAdmin,
   deletePostAdmin, getAllPostsAdmin, getSinglePostAdmin
} from '../controllers/postController.js';
import {authenticateUser, authorizeRoles} from '../middlewares/authMiddleware.js';
import {uploadProfileImage} from '../middlewares/uploadMiddleware.js';

/*************************** variables ***************************/
const router = express.Router();

/************************** post routes **************************/
router.get('/posts', getAllPosts);
router.get('/posts/slug/:slug', getPostBySlug);
router.get('/posts/tag/:tag', getPostsByTag);
router.get('/posts/:postId', getSinglePost);

/************************* admin routes *************************/
// Apply authentication and authorization to all admin routes
router.use('/admin', authenticateUser, authorizeRoles('admin'));

router.get('/admin/posts', getAllPostsAdmin);
router.get('/admin/posts/:postId', getSinglePostAdmin);
router.post('/admin/posts', createPostAdmin);
router.patch('/admin/posts/:postId', uploadProfileImage.single('coverImage'), updatePostAdmin);
router.delete('/admin/posts/:postId', deletePostAdmin);

export default router;
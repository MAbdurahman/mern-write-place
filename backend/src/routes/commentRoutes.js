import express from 'express';
import {
   addComment, addCommentAdmin,
   getAllComments, getAllCommentsAdmin,
   getCommentDetails, getCommentDetailsAdmin,
   updateComment, updateCommentAdmin,
   deleteComment, deleteCommentAdmin
} from '../controllers/commentController.js';
import {authenticateUser, authorizeRoles} from '../middlewares/authMiddleware.js';

/***************************** variables ****************************/
const router = express.Router();

/************************** comment routes **************************/
router.get("/posts/:postId/comments", getAllComments);
router.get("/comments/:commentId", getCommentDetails);
router.post("/posts/:postId/comments", authenticateUser, addComment);
router.patch("/comments/:commentId", authenticateUser, updateComment);
router.delete("/comments/:commentId", authenticateUser, deleteComment);

/*************************** admin routes **************************/
router.get("/admin/posts/:postId/comments", authenticateUser, authorizeRoles("admin"), getAllCommentsAdmin);
router.post("/admin/posts/:postId/comments", authenticateUser, authorizeRoles('admin'), addCommentAdmin);
router.get("/admin/comments/:commentId", authenticateUser, authorizeRoles('admin'), getCommentDetailsAdmin);
router.patch("/admin/comments/:commentId", authenticateUser, authorizeRoles('admin'), updateCommentAdmin);
router.delete("/admin/comments/:commentId", authenticateUser, authorizeRoles('admin'), deleteCommentAdmin);


export default router;

import { Router } from "express";
import {
   addComment,
   addCommentAdmin,
   getAllComments,
   getAllCommentsAdmin,
   getCommentDetails,
   getCommentDetailsAdmin,
   updateComment,
   updateCommentAdmin,
   deleteComment,
   deleteCommentAdmin,
} from "../controllers/commentController.js";
import {
   authenticateUser,
   authorizeRoles,
} from "../middlewares/authMiddleware.js";

// Variables
const router = Router();
const adminRouter = Router();

// Public reads; authenticated comment creation.
router
   .route("/posts/:postId/comments")
   .get(getAllComments)
   .post(authenticateUser, addComment);

// Public detail; authenticated changes.
router
   .route("/comments/:commentId")
   .get(getCommentDetails)
   .patch(authenticateUser, updateComment)
   .delete(authenticateUser, deleteComment);

// Protect every route mounted on the admin router.
adminRouter.use(authenticateUser, authorizeRoles("admin"));

adminRouter
   .route("/posts/:postId/comments")
   .get(getAllCommentsAdmin)
   .post(addCommentAdmin);

adminRouter
   .route("/comments/:commentId")
   .get(getCommentDetailsAdmin)
   .patch(updateCommentAdmin)
   .delete(deleteCommentAdmin);

router.use("/admin", adminRouter);

export default router;
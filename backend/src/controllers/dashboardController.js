
import Comment from "../models/commentModel.js";
import Post from "../models/postModel.js";
import asyncHandler from "../utils/asyncHandlerUtil.js";

export const getDashboardSummary = asyncHandler(async (req, res) => {
   const [
      totalPosts,
      drafts,
      published,
      totalComments,
      totals,
      topPosts,
      recentComments,
      tagUsage,
   ] = await Promise.all([
      Post.countDocuments(),
      Post.countDocuments({ status: "draft" }),
      Post.countDocuments({ status: "published" }),
      Comment.countDocuments(),

      // Totals across all posts, including drafts.
      Post.aggregate([
         {
            $group: {
               _id: null,
               totalViews: { $sum: "$views" },
               totalLikes: {
                  $sum: { $size: { $ifNull: ["$likes", []] } },
               },
            },
         },
      ]),

      // Most-viewed published posts; likes break ties.
      Post.aggregate([
         { $match: { status: "published" } },
         {
            $project: {
               title: 1,
               slug: 1,
               "coverImage.url": 1,
               views: 1,
               likesCount: { $size: { $ifNull: ["$likes", []] } },
            },
         },
         { $sort: { views: -1, likesCount: -1, _id: -1 } },
         { $limit: 5 },
      ]),

      // Includes both approved and pending comments for moderation.
      Comment.find()
         .sort({ createdAt: -1, _id: -1 })
         .limit(5)
         .select("content isApproved author post createdAt")
         .populate("author", "fullname profile.image.url")
         .populate("post", "title slug coverImage.url")
         .lean(),

      // Tag usage across all posts, including drafts.
      Post.aggregate([
         { $unwind: "$tags" },
         { $group: { _id: "$tags", count: { $sum: 1 } } },
         { $project: { _id: 0, tag: "$_id", count: 1 } },
         { $sort: { count: -1, tag: 1 } },
         { $limit: 10 },
      ]),
   ]);

   res.status(200).json({
      success: true,
      message: "Admin successfully retrieved dashboard summary!",
      stats: {
         totalPosts,
         drafts,
         published,
         totalViews: totals[0]?.totalViews ?? 0,
         totalLikes: totals[0]?.totalLikes ?? 0,
         totalComments,
      },
      topPosts,
      recentComments,
      tagUsage,
   });
});
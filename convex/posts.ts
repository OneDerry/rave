import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthenticatedUser } from "./user";

// generate url
export const generateUploadUrl = mutation(async (ctx) => {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("unauthorized");
  return await ctx.storage.generateUploadUrl();
});

//  create post
export const createPost = mutation({
  args: {
    caption: v.optional(v.string()),
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    const currentUser = await getAuthenticatedUser(ctx);

    const imageUrl = await ctx.storage.getUrl(args.storageId);
    if (!imageUrl) throw new Error("image not found");

    //create post
    const post = await ctx.db.insert("posts", {
      userId: currentUser._id,
      caption: args.caption,
      imageUrl,
      storageId: args.storageId,
      likes: 0,
      comments: 0,
    });

    // increment by one post
    await ctx.db.patch(currentUser._id, {
      posts: currentUser.posts + 1,
    });

    return post;
  },
});

// get posts
export const getPosts = query({
  async handler(ctx) {
    const currentUser = await getAuthenticatedUser(ctx);

    //  get all posts
    const posts = await ctx.db.query("posts").order("desc").collect();
    if (posts.length === 0) {
      return [];
    }

    // enhance posts with user data and interactions
    const postsWithInfo = await Promise.all(
      posts.map(async (post) => {
        const postAuthor = await ctx.db.get(post.userId);

        const like = await ctx.db
          .query("likes")
          .withIndex("by_user_and_post", (q) =>
            q.eq("userId", currentUser._id).eq("postId", post._id)
          )
          .first();

          const bookmark = await ctx.db
            .query("bookmarks")
            .withIndex("by_user_and_post", (q) =>
              q.eq("userId", currentUser._id).eq("postId", post._id)
            )
            .first();
        return {
          ...posts,
          authour: {
            _id: postAuthor?._id,
            username: postAuthor?.username,
            image: postAuthor?.imageUrl,
          },
          isLiked: !!like,
          isBookmarked: !!bookmark
        };
      })
    );
  },
});

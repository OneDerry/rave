import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    clerkId: v.string(),
    username: v.string(),
    fullName: v.string(),
    email: v.string(),
    bio: v.optional(v.string()),
    imageUrl: v.string(),
    followers: v.number(),
    following: v.number(),
    posts: v.number(),
  }).index("by_clerk_id", ["clerkId"]),

  //posts
  posts: defineTable({
    userId: v.id("users"),
    storageId: v.id("_storage"),
    imageUrl: v.string(),
    caption: v.optional(v.string()),
    likes: v.number(),
    comments: v.number(),
  }).index("by_user_id", ["userId"]),

  //comments
  comments: defineTable({
    userId: v.id("users"),
    postId: v.id("posts"),
    content: v.string(),
  }).index("by_post_id", ["postId"]),

  //likes
  likes: defineTable({
    userId: v.id("users"),
    postId: v.id("posts"),
  })
    .index("by_post_id", ["postId"])
    .index("by_user_and_post", ["userId", "postId"]),

  //follows
  follows: defineTable({
    followerId: v.id("users"),
    followingId: v.id("users"),
  })
    .index("by_follower_id", ["followerId"])
    .index("by_following_id", ["followingId"])
    .index("by_both", ["followerId", "followingId"]),

  //notifications
  notifications: defineTable({
    receiverId: v.id("users"),
    senderId: v.id("users"),
    type: v.union(v.literal("like"), v.literal("follow"), v.literal("comment")),
    commmentId: v.optional(v.id("comments")),
    postId: v.optional(v.id("posts")),
  }).index("by_receiver_id", ["receiverId"]),

  //bookmarks
  bookmarks: defineTable({
    userId: v.id("users"),
    postId: v.id("posts"),
  })
    .index("by_user_id", ["userId"])
    .index("by_user_and_post", ["userId", "postId"]),
});

import { v } from "convex/values";
import { mutation, MutationCtx, QueryCtx } from "./_generated/server";

export const createUser = mutation({
  args: {
    clerkId: v.string(),
    fullName: v.string(),
    email: v.string(),
    bio: v.optional(v.string()),
    imageUrl: v.string(),
    username: v.string(),
  },
  handler: async (ctx, args) => {
    const existingUser = await ctx.db
      .query("users")
      .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
      .first();

    if (existingUser) return;

    await ctx.db.insert("users", {
      clerkId: args.clerkId,
      fullName: args.fullName,
      email: args.email,
      bio: args.bio,
      imageUrl: args.imageUrl,
      username: args.username,
      followers: 0,
      following: 0,
      posts: 0,
    });
  },
});

export async function getAuthenticatedUser(ctx: QueryCtx | MutationCtx) {
  const identity = await ctx.auth.getUserIdentity();
  if (!identity) throw new Error("unauthorized");

  const currentUser = await ctx.db
    .query("users")
    .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
    .first();

  if (!currentUser) throw new Error("user not found");

  return currentUser;
}

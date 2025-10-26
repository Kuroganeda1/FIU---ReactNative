import { v } from "convex/values";
import { mutation } from "./_generated/server";

export const generateUploadURL = mutation(async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (!identity) throw new Error("Unauthorized");
    return await ctx.storage.generateUploadUrl();
});

export const CreatePost = mutation({
        args: v.object({
        caption: v.optional(v.string()), // Corrected args format
        storageId: v.id("_storage"), // Ensure "_storage" is correct
    }),

    handler: async (ctx, args) => {
        const identity = await ctx.auth.getUserIdentity();
        if (!identity) throw new Error("Unauthorized");

        const currentUser = await ctx.db
            .query("users")
            .withIndex("by_clerk_id", (q) => q.eq("clerkId", identity.subject))
            .first();


        if (!currentUser) throw new Error("User not found");

        // Fetch Image URL
        const imageUrl = await ctx.storage.getUrl(args.storageId);
        if (!imageUrl) throw new Error("Image not found");

        // Ensure "posts" collection exists in your schema
        const postId =  await ctx.db.insert("posts", {
            userId: currentUser._id,
            imageUrl,
            storageId: args.storageId,
            caption: args.caption || "",
            likes: 0,
            comments: 0,
        });
        // Increments users posts by 1

        await ctx.db.patch(currentUser._id,{
            posts: currentUser.posts + 1
        });

        return postId;
    },
});

    import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

    // Create a new user
    export const createUser = mutation({
    args: {
        username: v.string(),
        fullname: v.string(),
        email: v.string(),
        bio: v.optional(v.string()),
        image: v.string(),
        studyGroupIds: v.optional(v.array(v.id("studyGroups"))),
        tasks: v.optional(v.array(v.id("tasks"))),
        classes: v.optional(v.array(v.id("classes"))),
        numOfClasses: v.optional(v.number()),
        clerkId: v.string(),
    },
    handler: async (ctx, args) => {
        const existingUser = await ctx.db
        .query("users")
        .withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
        .unique();

        if (existingUser) return;

        await ctx.db.insert("users", {
        username: args.username,
        fullname: args.fullname,
        email: args.email,
        bio: args.bio,
        image: args.image,
        studyGroupIds: args.studyGroupIds,
        tasks: args.tasks,
        classes: args.classes,
        posts: 0,
        numOfClasses: args.numOfClasses,
        clerkId: args.clerkId,
        });
    },
    });

    // Get user by Clerk ID
    export const getUserByClerkId = query({
    args: { clerkId: v.string() },
    handler: async (ctx, { clerkId }) => {
        return await ctx.db
        .query("users")
        .withIndex("by_clerk_id", (q) => q.eq("clerkId", clerkId))
        .unique();
    },
    });

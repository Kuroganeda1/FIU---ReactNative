// convex/classes.ts
import { v } from "convex/values";
import { query } from "./_generated/server";

export const getClassesByUserId = query({
    args: { userId: v.id("users") },
    handler: async (ctx, { userId }) => {
    return await ctx.db
        .query("classes")
        .filter((q) => q.eq(q.field("userId"), userId))
        .collect();
    },
});

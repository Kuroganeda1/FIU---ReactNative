import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    users: defineTable({
        username: v.string(),  // johndoe
        fullname: v.string(),  // John Doe
        email: v.string(),  // John.Doe@example.com
        bio: v.optional(v.string()),  // Bio
        image: v.string(),  // Profile picture
        studyGroupIds: v.optional(v.array(v.id("studyGroups"))),  // Groups user is part of
        tasks: v.optional(v.array(v.id("tasks"))),  // User's tasks
        classes: v.optional(v.array(v.id("classes"))),  // Classes user is enrolled in
        posts: v.number(),
        numOfClasses: v.optional(v.number()),
        clerkId: v.string(),  // Clerk authentication ID
    }).index("by_clerk_id", ["clerkId"]), 
    
    posts: defineTable({
        userId: v.id("users"), 
        imageUrl: v.string(), // Add this field
        storageId: v.id("_storage"),
        caption: v.optional(v.string()),
        likes: v.number(),
        comments: v.number(),
        }).index("by_userId", ["userId"]),

    classes: defineTable({
        userId: v.id("users"),
        imageUrl: v.optional(v.string()),  // Class image/icon
        name: v.string(),  // Class name
        professor: v.optional(v.string()),  // Professor's name
        schedule: v.optional(
        v.array(
            v.object({
            day: v.string(),  // "Monday", "Tuesday", etc.
            startTime: v.string(),  // "10:00"
            endTime: v.string(),  // "11:30"
            })
        )
        ),
    }),

    tasks: defineTable({
        userId: v.id("users"),
        title: v.string(),  // Task title
        dueDate: v.string(),  // Due date
        status: v.string(),  // "pending", "completed"
        priority: v.optional(v.string()),  // "high", "medium", "low"
    }), 

    studyGroups: defineTable({
        name: v.string(),  // Study group name
        members: v.array(v.id("users")),  // List of users in the group
        subject: v.string(),  // Subject focus
        meetingTimes: v.optional(
        v.array(
            v.object({
            date: v.string(),  // "2025-03-20"
            startTime: v.string(),  // "14:00"
            endTime: v.string(),  // "16:00"
            })
        )
        ),
    }),




        likes: defineTable({
            classId: v.id("classes"),
            userId: v.id("users"),
            }).index("by_class", ["classId"])
            .index("by_user_and_class", ["userId","classId"]),
    });

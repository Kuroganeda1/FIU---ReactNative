import { HttpRouter, httpRouter } from "convex/server";
import { Webhook } from "svix";
import { api } from "./_generated/api";
import { httpAction } from "./_generated/server";

const http: HttpRouter = httpRouter();

http.route({
    path: "/clerk-webhook",
    method: "POST",
    handler: httpAction(async (ctx, request) => {
        const webhookSecret = process.env.CLERK_WEBHOOK_SECRET;
        if (!webhookSecret) {
            throw new Error("Missing CLERK_WEBHOOK_SECRET environment variable");
        }

        // Validate headers
        const svix_id = request.headers.get("svix-id");
        const svix_signature = request.headers.get("svix-signature");
        const svix_timestamp = request.headers.get("svix-timestamp");

        if (!svix_id || !svix_signature || !svix_timestamp) {
            return new Response("Error: Missing Svix headers", { status: 400 });
        }

        const payload = await request.json();
        const body = JSON.stringify(payload);

        const wh = new Webhook(webhookSecret);
        let evt: any;

        // Verify the Webhook
        try {
            evt = wh.verify(body, {
                "svix-id": svix_id,
                "svix-timestamp": svix_timestamp,
                "svix-signature": svix_signature,
            }) as any;
        } catch (err) {
            console.error("Error verifying webhook:", err);
            return new Response("Error: Verification failed", { status: 400 });
        }

        const eventType = evt.type;
        const eventData = evt.data;

        // Handle user creation event
        if (eventType === "user.created") {
            const { id, first_name, last_name, email_addresses, image_url } = eventData;

            const email = email_addresses[0].email_address;
            const name = `${first_name || ""} ${last_name || ""}`.trim();

            try {
                await ctx.runMutation(api.users.createUser, {
                    email,
                    fullname: name,
                    image: image_url,
                    clerkId: id,
                    studyGroupIds: [],
                    tasks: [],
                    classes: [],
                    numOfClasses: 0,
                    username: email.split("@")[0],
                })
                }
                    
            catch (error) {
                console.log("Error creating User: ", error);
                return new Response("Error creating user", {status: 500});
                
            }

            return new Response("Webhook Processed Sucessfully", {status: 200});

        }

        return new Response("Webhook received", { status: 200 });
    }),
});

export default http;
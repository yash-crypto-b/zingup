import { Inngest } from "inngest";
import supabase from "../configs/db.js";

export const inngest = new Inngest({ id: "Pingup-app" });

const syncUserCreation = inngest.createFunction(
    { id: 'sync-user-from-clerk', event: 'clerk/user.created' },
    async ({ event }) => {
        const { id, first_name, last_name, email_addresses, image_url } = event.data
        let username = email_addresses[0].email_address.split('@')[0]

        const { data: existingUser } = await supabase
            .from('users')
            .select('username')
            .eq('username', username)
            .single()

        if (existingUser) {
            username = username + Math.floor(Math.random() * 10000)
        }

        await supabase.from('users').insert({
            id,
            email: email_addresses[0].email_address,
            full_name: first_name + " " + last_name,
            profile_picture: image_url,
            username
        })
    }
)

const syncUserUpdation = inngest.createFunction(
    { id: 'update-user-from-clerk', event: 'clerk/user.updated' },
    async ({ event }) => {
        const { id, first_name, last_name, email_addresses, image_url } = event.data

        await supabase.from('users').update({
            email: email_addresses[0].email_address,
            full_name: first_name + " " + last_name,
            profile_picture: image_url
        }).eq('id', id)
    }
)

const syncUserDeletion = inngest.createFunction(
    { id: 'delete-user-from-clerk', event: 'clerk/user.deleted' },
    async ({ event }) => {
        const { id } = event.data
        await supabase.from('users').delete().eq('id', id)
    }
)

export const functions = [
    syncUserCreation,
    syncUserUpdation,
    syncUserDeletion
];
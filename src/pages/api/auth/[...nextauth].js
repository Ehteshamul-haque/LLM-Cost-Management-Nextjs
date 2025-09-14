import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { compare } from "bcrypt";
import fs from 'fs';
import path from 'path';
import usersData from '@/utils/components/users/user.json';

export const authOptions = {
    session: {
        strategy: "jwt",
        // Seconds - How long until an idle session expires and is no longer valid.
        // maxAge: 24 * 60 * 60, // 24 hours

        // // Seconds - Throttle how frequently to write to database to extend a session.
        // // Use it to limit write operations. Set to 0 to always update the database.
        // // Note: This option is ignored if using JSON Web Tokens
        // updateAge: 24 * 60 * 60, // 24 hours

        // // The session token is usually either a random UUID or string, however if you
        // // need a more customized session token string, you can define your own generate function.
        // generateSessionToken: () => {
        //     return randomUUID?.() ?? randomBytes(32).toString("hex");
        // },
    },
    pages: {
        signIn: "/login",
        signOut: "/logout",
    },
    callbacks: {
        async jwt({ token, user }) {
            // console.log(user);
            // If the user object is available, add the custom user details to the token
            if (user) {
                token.name = user.name;
                token.email = user.email;
                token.userId = user.id;
                token.role = user.role;
                token.teamId = user.teamId;
                if (user.isSuperAdmin) {
                    token.isSuperAdmin = true;
                }
            }

            return token;
        },
        async session({ session, token }) {
            // Send properties to the client, like an access_token and user id from a provider.
            if (session?.user) {
                session.user.name = token.name;
                session.user.email = token.email;
                session.user.userId = token.userId;
                session.user.role = token.role;
                session.user.teamId = token.teamId;
                if (token.isSuperAdmin) {
                    session.user.isSuperAdmin = true;
                }
                session.accessToken = token; // Store the entire JWT payload as an access token
            }
            return session;
        },
    },
    providers: [
        CredentialsProvider({
            // The name to display on the sign in form (e.g. "Sign in with...")
            name: "Credentials",
            // `credentials` is used to generate a form on the sign in page.
            // You can specify which fields should be submitted, by adding keys to the `credentials` object.
            // e.g. domain, username, password, 2FA token, etc.
            // You can pass any HTML attribute to the <input> tag through the object.
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials, req) {
                // Add logic here to look up the user from the credentials supplied
                // await dbConnect(); // Removed dbConnect
                let matchedData = usersData.find(user => user.email === credentials.email);


                const checkPassword = await compare(
                    credentials?.password || "",
                    matchedData.password
                );
                
                if (checkPassword) {
                    return matchedData;
                }
                return null;
            },
        }),
    ],
};

export default NextAuth(authOptions);

import { connectDB } from "@/lib/db";
import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import users from '@/models/userModel'
import bcrypt from "bcryptjs";

const handler = NextAuth({
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {},
            async authorize(credentials: any) {
                await connectDB()
                const user = await users.findOne({ email: credentials.email })
                if (!user) {
                    return null
                }
                const isMatch = await bcrypt.compare(credentials.password, user.password)
                if (!isMatch) {
                    return null
                }
                return {
                    id: user._id,
                    name: user.name,
                    email: user.email

                }
            }
        })
    ],
    pages:{
        signIn:'/Login'
    },
    session:{
        strategy:'jwt'
    },
    secret:process.env.Next_Secret
})

export {handler as GET,handler as POST}
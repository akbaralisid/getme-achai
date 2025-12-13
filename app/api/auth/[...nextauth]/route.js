import NextAuth from "next-auth"
import GithubProvider from "next-auth/providers/github"
import mongoose from "mongoose";
import connectDB from "@/db/connectiondb";
import User from "@/models/User"
// import Payment from "@/models/payment";


const handler = NextAuth({
  providers: [
    // OAuth authentication providers...
     GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
callbacks: {
  async signIn({ user, account, profile, email, credentials }) {
    if (account.provider =="github"){
      await connectDB()
      const currentUser = await User.findOne({email:email})
      
      if(!currentUser) {
        const newUser = await User.create({
          email : user.email,
          username : user.email.split('@')[0],
        })
        
      }

    
  
      return true
    }
  
  },

    async session({ session, user, token }) {
      const dbUser = await User.findOne({email: session.user.email})
      session.user.name = dbUser.username
      console.log(dbUser)
      return session


    },

  
}




})

export {handler as GET, handler as POST} 
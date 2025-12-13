import React from 'react'
import PaymentPage from '@/component/paymentpage'
import { notFound } from "next/navigation"
import connectDB from '@/db/connectiondb'
import User from '@/models/User'


const Username = async ({ params }) => {

  const resparams = await params;

   // If the username is not present in the database, show a 404 page
  const checkUser = async () => {
    await connectDB()
    let u = await User.findOne({ username: resparams.username })
    if (!u) {
      return notFound()
    }
  }
  await checkUser()
  

  return (
    <>
    
  <PaymentPage username= {resparams.username }/>

     
    </>
  )
}

export default Username


export async function generateMetadata({ params }) {
  const resparams = await params;
 
  return {
    title: `${resparams.username}-get me chai `,
    description: ``,
  }
}



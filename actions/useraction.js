'use server'
import Razorpay from "razorpay";

import User from "@/models/User";
import connectDB from "@/db/connectiondb";
import Payment from "@/models/Payment";

export const initiate = async (amount, to_username, paymentform) => {
    await connectDB()
    let user = await User.findOne({ username: to_username })
   
        let secret = user.razorpaysecret

    var instance = new Razorpay({ key_id: user.razorpayid, key_secret: secret })


    let options = {
        amount: Number.parseInt(amount),
        currency: "INR"
    }

    let x = await instance.orders.create(options)
    // create payment which shows pending payment in database
    await Payment.create({
        oid: x.id, amount: amount/100, to_user: to_username, name: paymentform.name, message: paymentform.message

    })

    return x

}


export const fetchuser = async (username) => {
    await connectDB()
    console.log('Searching for username:', username);
    const user = await User.findOne({ username }).lean();
    if (!user) return null;

    return JSON.parse(JSON.stringify(user));


}
export const fetchpayments = async (username) => {
    await connectDB()
    // find all payments sorted by decressing order of amount and flatten object Ids

    let p = await Payment.find({ to_user: username, done: true }).sort({ amount: -1 }).limit(10).lean();
    return p


}

export const updateprofile = async (data, oldusername) => {
    await connectDB();
    //  check if username name is already exist 
    let ndata = Object.fromEntries(data)

    if (oldusername !== ndata.username) {
        let u = await User.findOne({ username: ndata.username })
        if (u) {
            return { error: "username already Exist" }

        }
        
        
        await User.updateOne({ email: ndata.email}, ndata)
        // Now update all the usernames in the Payments table 
         await Payment.updateMany({to_user: oldusername}, {to_user: ndata.username})
    }

    else {
        await User.updateOne({ email: ndata.email}, ndata) 
    }

}


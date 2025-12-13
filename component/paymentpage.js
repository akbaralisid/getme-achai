'use client'
import React from 'react'
import Script from 'next/script'
import { initiate } from '@/actions/useraction'
import { useState, useEffect } from 'react'
import { useSession, session } from 'next-auth/react'
import { fetchuser, fetchpayments } from '@/actions/useraction'
import { ToastContainer, toast } from 'react-toastify';
import { Bounce } from 'react-toastify'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {
  const [paymentform, setpaymentform] = useState({ name: "", message: "", amount: "" })
  const [currentuser, setcurrentuser] = useState({})
  const searchParams = useSearchParams()
  const [payments, setpayments] = useState([])
  const router = useRouter()
  const pay = async (amount) => {
    console.log(username)
    // get the order id 
    let a = await initiate(amount, username, paymentform)
    let orderId = a.id;

    var options = {
      "key": currentuser.razorpayid, // Enter the Key ID generated from the Dashboard
      "amount": amount, // Amount is in currency subunits. 
      "currency": "INR",
      "name": "GEt me a chai", //your business name
      "description": "Test Transaction",
      "image": "https://example.com/your_logo",
      "order_id": orderId, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
      "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
      "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
        "name": "Gaurav Kumar", //your customer's name
        "email": "gaurav.kumar@example.com",
        "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
      },
      "notes": {
        "address": "Razorpay Corporate Office"
      },
      "theme": {
        "color": "#3399cc"
      }
    }

    var rzp1 = new Razorpay(options);

    rzp1.open();







  }

  useEffect(() => {
    getdata()
  }, [])

  useEffect(() => {
    if (searchParams.get("paymentdone") == "true") {



      toast('Thanks for your Donation', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Bounce,
      });

    }
    router.push(`/${username}`)



  }, [])


  const handlechange = (e) => {
    setpaymentform({ ...paymentform, [e.target.name]: e.target.value })
    console.log(paymentform)

  }

  const getdata = async () => {
    let u = await fetchuser(username)
    setcurrentuser(u)
    let dbpayments = await fetchpayments(username)
    setpayments(dbpayments)
    console.log(u, dbpayments, payments)




  }



  return (
    <>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />




      <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>


      <div className='cover w-full relative'>
        <img className="object-cover h-48  md:h-[350] w-full" src={currentuser.coverpic} alt="HI what happen" />


        <div className='absolute -bottom-22 right-[34%] md:right-[46%] rounded-full size-28 '><img className="rounded-full size-28 border-1 border-white" width={80} height={80} src={currentuser.profilepic} alt="" /></div>
      </div>
      <div className='flex justify-center items-center'>
        <div className='my-32 flex flex-col items-center w-full '>
          <div className='text-white font-bold'>  @{username}</div>
          <div className='text-md text-slate-700'> lets help {username} to get chai </div>
          <div className='text-md text-slate-500'>{payments.length} payments. {currentuser.name} has been raised ₹ {payments.reduce((a, b) => a + b.amount, 0)}  </div>


          <div className='flex w-[80%] mt-8 flex-col md:flex-row  '>
            <div className="supporters  w-full md:w-1/2 bg-slate-900 p-8">
              <h2> Top 10 Supporters</h2>
              <ul className='my-2 flex flex-col'>
                {payments.length === 0 && <div>No payment yet</div>}
                {payments.map((p, i) => {

                  return <li key={i} className='flex gap-2 items-center text-md'>
                    <img width={33} src="/gif/avatar.gif" alt="" />
                    <div> {p.name} has paid you <span className='font-bold'> {p.amount} </span> {p.message} 💖</div>
                  </li>

                })}






              </ul>


            </div>
            <div className="makepayments w-full md:w-1/2  bg-slate-900 p-8">
              <h2 className='font-bold'>Make payments</h2>
              <div className='flex gap-2 flex-col px-5 py-2'>
                <div className='flex flex-col gap-2 '>

                  <input onChange={handlechange} value={paymentform.name} className="bg-slate-800 rounded-lg w-full py-3" placeholder=" Enter name" name="name" type="text" />
                  <input onChange={handlechange} value={paymentform.message} className="bg-slate-800 rounded-lg w-full py-3" placeholder=" Enter Message" name="message" type="text" />
                  <input onChange={handlechange} value={paymentform.amount} className="bg-slate-800 rounded-lg w-full py-3" placeholder=" Enter amount" name="amount" type="text" />
                  <button onClick={() => { pay(paymentform.amount * 100) }} type="button" disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length < 1} className="text-white disabled:bg-slate-800 disabled:from-purple-100 w-full mt-2 bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2 text-center me-2 mb-2">Pay</button>

                  <div className="butts flex flex-col md:flex-row  gap-6 p-4">
                    <button className='bg-slate-800 px-4  rounded-lg' onClick={() => { pay(1000) }}>₹10</button>
                    <button className='bg-slate-800 px-4  rounded-lg' onClick={() => { pay(2000) }}>₹20</button>
                    <button className='bg-slate-800 px-4  rounded-lg' onClick={() => { pay(3000) }}>₹30</button>
                  </div>
                </div>

              </div>



            </div>
          </div>

        </div>



      </div>





    </>

  )
}

export default PaymentPage

import Link from "next/link";

export default function Home() {
  return (
    <div>
      <div className="  flex justify-center items-center p-4 h-[40vh] text-white px-5  md:px-0 text-xs md:text-base">

        <div className="flex  flex-col gap-4 text-center  ">
          <div className="text-2xl md:text-4xl font-bold flex gap-3 justify-center items-center"> get me a chai <span ><img className="rounded-full invertimg" width={48} src="/gif/tea.gif" alt="fdfdfdgfsfsf" /></span></div>
          <p>chai with lover created </p>
          <div>

            <Link href={"/login"}>

              <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start here </button>
            </Link>
            <Link href={"/about"}>
            <button type="button" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">show more</button>
            </Link>
          </div>
        </div>


      </div>
      <div className="sep h-1 opacity-10 bg-white "> </div>
      <div className="text-white container mx-auto pt-14 pb-8 px-8 md:px-0">

        <h2 className="text-3xl font-bold text-center">your fans can buy you a tea</h2>
        <div className=" flex justify-center pt-8  px-6 md:px-0">
          <div className="items p-4 space-y-3 flex flex-col justify- items-center" ><img className=" bg-slate-500 rounded-full " width={88} src="/gif/man.gif" alt="" />
            <p>fans want to help </p>
            <p> your fans are availabe for you to help you </p>
          </div>
          <div className="items p-4 space-y-3 flex flex-col justify- items-center" ><img className=" bg-slate-500 rounded-full " width={88} src="/gif/coin.gif" alt="" />
            <p>fans want to help </p>
            <p> your fans are availabe for you to help you </p>
          </div>
          <div className="items p-4 space-y-3 flex flex-col justify- items-center" ><img className=" bg-slate-500 rounded-full " width={88} src="/gif/group.gif" alt="" />
            <p>fans want to help </p>
            <p> your fans are availabe for you to help you </p>
          </div>
        </div>
      </div>
      <div className="sep h-1 opacity-10 bg-white "> </div>
      <div className="text-white container mx-auto pt-14 pb-8 px-8 md:px-0">

        <h2 className="text-3xl font-bold text-center">learn more about us</h2>
        <div className=" flex justify-around pt-8">
          <iframe  src="https://www.youtube.com/embed/lENeZmjD2zc?si=X00y29eoOi5w5Zid" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
        </div>
      </div>

    </div>

  );
}


export const metadata = {
  title: 'Get me a chai ',
  description: '...',
}

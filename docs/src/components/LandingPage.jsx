// import React from 'react'

// const LandingPage = () => {
//   return (
//     <div className='w-full h-full bg-zinc-900 pt-1'>
//       <div className="textstructure mt-32 px-20">
//         {["we create", "eye opening", "presentation"].map((item,index)=>{
//             return 
      
//         <div className="masker ">
//             <h1 className="uppercase text-[7.5vw] leading-[5.5vw] tracking-tighter font-['Founders_Grotesk_Condensed'] font-semibold">
//                 {item}
//                 </h1>
//                 <div className="border-t-[1px] border-zinc-800 mt-32">
//                 {["for public and private companies","form the first pitch to  IPO"].map(item,index)=><p className="text-md font-light tracking-tight leading-none">{item}</p>}
//                 </div>
//         </div>
          
//           });
//           }
     
//       </div>
//     </div>
//   );
// }

// export default LandingPage


import React from 'react'

function LandingPage  () {
  return (
    <div className='w-full h-screen bg-zinc-900 border-t-1'>
        <div className='textstructure mt-52 px-20'>
            {["we crate","eyeopening","presentation"].map((item,index)=>{
                return <div className='marker '>
                <h1 className='uppercase text-[7.5vw] leading-[6vw] tracking-tighter Font-["Founders_Grotest"] font-medium'> 
                    {item}
                </h1>
            </div>
            })}
          

        </div>

            <div className="border-t-[1px] border-zinc-700 mt-32 flex justify-between items-center py-5 px-20">
                {["For public and private company","Form the first page IPO"].map((item,index)=><p className="text-md font-light tracking-tight leading-none">{item}</p>)}


                <div className="start">
                    <div className="px-4 py-2 border-[2-px] border-zinc-500 font-light rounded-full text-sm capitalize">start the project</div>
                    <div className="w-3 h-3 rounded-full"></div>
                </div>
            </div>

    </div>
  );
}

export default LandingPage;





  {/* <div className='marker '>
                <h1 className='uppercase  leading-[5.5vw] tracking-tighter Font-["Founders_Grotest"] font-medium'> we create</h1>
            </div>

               <div className='marker '>
                <h1 className='uppercase  leading-none tracking-tighter Font-["Founders_Grotest"] font-medium'> eye opening</h1>
            </div>

           <div className='marker '>
                <h1 className='uppercase  leading-none tracking-tighter Font-["Founders_Grotest"] font-medium'> we create</h1>
            </div> */}
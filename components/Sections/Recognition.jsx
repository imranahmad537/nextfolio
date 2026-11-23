import React from "react";

const Recognition = () => {
  const logos = [
    "/navttc2.PNG",
    "/smit.png",
    "/certiport.webp",
    "/nccs.png",
    "/pearson.svg",
    "/pm.png",
    "/certnexus.png",
    "/fgc.jpg",
  ];

  return (
    <section className="bg-white py-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative w-full overflow-hidden">
          {/* Marquee effect */}
          <div className="flex w-max animate-marquee gap-14">
            {logos.concat(logos).map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-28 md:w-32 lg:w-36 flex items-center justify-center"
              >
                <img
                  src={logo}
                  alt={`logo-${index}`}
                  className="h-16 object-contain opacity-90 hover:opacity-100 transition duration-300"
                />
              </div>
            ))}
          </div>

          {/* Left gradient fade */}
          <div className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-white via-white/90 to-transparent pointer-events-none" />
          {/* Right gradient fade */}
          <div className="absolute top-0 right-0 h-full w-24 bg-gradient-to-l from-white via-white/90 to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Tailwind custom animation */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            animation: marquee 30s linear infinite;
          }
        `}
      </style>
      {/* Buttons centered */}
    
    </section>
  );
};

export default Recognition;

// import React from 'react'

// const Recognition = () => {
//   return (
//     <section>
//       {/* <h1 className="text-4xl sm:text-5xl font-jost font-semibold pt-8 text-center">
//       Certification & Recognition
//     </h1> */}
//    {/* <div className="max-w-4xl mx-auto py-4">
//     <hr className="text-stone-400 font-bold" />
//   </div> */}
//       <div className="flex flex-wrap justify-center items-center gap-6 px-6  pb-18">
  
//   <div className="flex justify-center items-center w-13 md:w-32 lg:w-18">
//     <img src="/navttc2.PNG" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-20 md:w-32 lg:w-25">
//     <img src="/smit.png" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-24 md:w-36 lg:w-40">
//     <img src="/certiport.webp" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-24 md:w-36 lg:w-30">
//     <img src="/certnexus.png" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-24 md:w-36 lg:w-30">
//     <img src="/pearson.svg" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-24 md:w-36 lg:w-30">
//     <img src="/nccs.png" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-24 md:w-36 lg:w-35">
//     <img src="/pm.png" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
//   <div className="flex justify-center items-center w-15 md:w-28 lg:w-20">
//     <img src="/fgc.jpg" alt="" className="max-h-full max-w-full object-contain grayscale" />
//   </div>
// </div>
//     </section>
//   )
// }

// export default Recognition

//   <div className='flex flex-row justify-center gap-10 mx-auto py-15 px-17 '>

//       <div className="w-50 h-23 flex items-center justify-center">
//             <img src="/navttc2.PNG" alt="" className="max-h-full max-w-full object-contain grayscale"/>
//         </div>
       
//          <div className="w-50 h-25 flex items-center justify-center">
//             <img src="/smit.png" alt="" className="max-h-full max-w-full object-contain grayscale"/>
//         </div>
//          <div className="w-64 h-30 flex items-center justify-center">
//             <img src="/certiport.webp" alt="" className="max-h-full max-w-full object-contain grayscale"/>
//         </div>
//          <div className="w-64 h-30 flex items-center justify-center">
//             <img src="/certnexus.png" alt="" className="max-h-full max-w-full object-contain grayscale" />
//         </div>
//          <div className="w-64 h-25 flex items-center justify-center">
//             <img src="/pearson.svg" alt="" className="max-h-full max-w-full object-contain grayscale"/>
//         </div>
//          <div className="w-64 h-30 flex items-center justify-center">
//             <img src="/nccs.png" alt="" className="max-h-full max-w-full object-contain grayscale"/>
//         </div>
         
//         <div className="w-78 h-30 flex items-center justify-center">
//             <img src="/pm.png" alt="" className="max-h-full max-w-full object-contain grayscale" />
//         </div>
//         <div className="w-40 h-25 flex items-center justify-center">
//             <img src="/fgc.jpg" alt="" className="max-h-full max-w-full object-contain grayscale" />
//         </div>
       

      
//     </div>

// 90deg, rgba(28, 0, 47, 0.82) 0%, rgba(255, 0, 0, 0.42) 100%
// bg-transparent bg-[linear-gradient(120deg,_rgba(19,36,65,0.6)_38%,_rgba(3,192,88,0.6)_100%)]
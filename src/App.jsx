import "./index.css";
import Canvas from './Canvas';
import data from './data';
import { useEffect, useRef, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import image from './img/design.png'
import { useGSAP } from "@gsap/react";
import gsap from "gsap"

const App = () => {

  const [showcanvas, setShowCanvas] = useState(false);  
  const headingref = useRef(null);
  const growingSpan = useRef(null);
  const pageRef = useRef(null);          // container jisme data-scroll wale canvases aate hain
  const scrollRef = useRef(null);        // Locomotive Scroll instance yahan store hota hai
  const showRef = useRef(false);         // showcanvas ki latest value (click handler ke liye)

  // Locomotive Scroll sirf ek baar init hota hai (aur unmount par destroy)
  useEffect(()=>{
    const locomotiveScroll = new LocomotiveScroll();
    scrollRef.current = locomotiveScroll;
    return () => {
      locomotiveScroll.destroy();
      scrollRef.current = null;
    };
  }, []);

  // ROOT-CAUSE FIX:
  // Locomotive Scroll 5 sirf init ke time [data-scroll] elements dhoondta hai.
  // Canvases click ke baad render hote hain, isliye unhe manually register karna padta hai.
  useEffect(() => {
    if (showcanvas && scrollRef.current && pageRef.current) {
      scrollRef.current.addScrollElements(pageRef.current);
      scrollRef.current.resize();
    }
  }, [showcanvas]);

 useEffect(() => {
   
    const handleClick = (e) => {
      const next = !showRef.current;
      showRef.current = next;

      if (next) {
        gsap.set(growingSpan.current, {
          top: e.clientY,
          left: e.clientX,
        });

        gsap.to("body", {
          color: "#000",
          backgroundColor: "#fd2c2a",
          duration: 1.2,
          ease: "power2.inOut",
        });

        gsap.to(growingSpan.current, {
          scale: 1000,
          duration: 2,
          ease: "power2.inOut",
          onComplete: () => {
            gsap.set(growingSpan.current, {
              scale: 0,
              clearProps: "all",
            });
          },
        });
      } else {
        gsap.to("body", {
          color: "#fff",
          backgroundColor: "#000",
          duration: 1.2,
          ease: "power2.inOut",
        });

        // Canvases hide hone se pehle unhe Locomotive Scroll se unregister karo
        if (scrollRef.current && pageRef.current) {
          scrollRef.current.removeScrollElements(pageRef.current);
        }
      }

      setShowCanvas(next);
    };

    const headingElement = headingref.current;
    headingElement.addEventListener("click", handleClick);

    // Clean up event listener on unmount
    return () => headingElement.removeEventListener("click", handleClick);
  }, []);

   return (
    <>
    <span ref={growingSpan} className="growing block fixed top-[-20%] left-[-20%] w-5 h-5 rounded-full"> </span>
    <div ref={pageRef} className='w-full relative min-h-screen font-["Helvetica_Now_Display"]'> 
          {showcanvas &&       
           data[0].map((canvasdets, index) => 
                <Canvas key={index} details={canvasdets}/>
              )} 
        <div className="w-full relative  h-screen ">
            <nav className="w-full p-8 flex justify-between  z-50">
              <div className="brand text-2xl font-regular ">ThirtySixStudio</div>
              <div className="links flex gap-10"> 
                {["Home", "About", "Project", "Contact" ].map((link, index)=>(<a key={index}
                href={`${link.toLowerCase()}`}
                className="text-md hover:text-gray-300"
                >
                  {link}
                </a>
              ))}
              </div>
            </nav>
            <div className="textcontainer w-full px-[20%]  ">
            <div className="text w-[65%]">
                <h3 className="text-4xl leading-[1.2]">
                  At Thirtysixstudio, we build immersive digital experiences for brands with a purpose
                  </h3>
                  <p className="text-lg w-[80%] mt-5 font-normal">
                    We are a team of designers, developers, and strategists who are passionate about creating digital experiences that are both beautiful and functional.
                  </p>
                  <p className="text-md mt-5">Scroll</p>
            </div>
            </div>
            <div className="w-full absolute bottom-0 left-0">
              <h1 ref= {headingref} className="p-15 text-[15rem] font-normal tracking-tight leading-none ">
                Thirtysixstudio
                </h1>

            </div>
        </div>
         
        <div className="  relative w-full mt-20  px-25">
         {showcanvas &&
          data[1].map((canvasdets, index) => <Canvas key={index} details={canvasdets} />)}
          <div className="relative  ">
          <h1 className="text-4xl">About This Brand</h1>
          <h2 className="w-[70%] mt-5 px-5 ">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Enim sequi accusantium accusamus, nemo dolore ea amet ipsam itaque eum sit quis magnam aliquid unde corporis laudantium, expedita vero, deleniti ab facilis eveniet. Omnis perferendis beatae quod optio exercitationem placeat earum ad maiores, molestias deserunt tenetur, iure rerum fugiat ullam? Recusandae ipsa asperiores cum quos quam tempora et magnam exercitationem quas explicabo repudiandae debitis, modi veniam, ut voluptatem error facere harum unde molestias? Provident nulla adipisci assumenda! Corporis dolor deserunt enim quod eos voluptate quam vero tempore mollitia minima voluptatibus, excepturi animi nam, debitis explicabo maiores! Reiciendis debitis qui alias facilis repellat error nostrum sint provident, tempora ut eum hic? Aliquid eligendi distinctio quod repellat ipsum exercitationem ab expedita possimus reprehenderit in quos veniam, aliquam laudantium facilis nesciunt? Atque est excepturi optio labore facilis? <br />
          <br />
          debitis explicabo maiores! Reiciendis debitis qui alias facilis repellat error nostrum sint provident, tempora ut eum hic? Aliquid eligendi distinctio quod repellat ipsum exercitationem ab expedita possimus reprehenderit in quos veniam, aliquam laudantium facilis nesciunt? Atque est excepturi optio labore facilis?  </h2>
          </div>
          <div className=" flex   justify-end  ">
            <div className="mt-10">
              <img src={image} alt="image" className="h-[70%] w-[70%]"/>
            </div>
            <div className=" w-[40%]">
            <h1 className="text-4xl   mt-10">Features</h1>
            <p className=" mt-5 px-5 ">

                **1. Modern & Responsive Design**  <br />
                A clean, modern website that works smoothly on mobile, tablet, and desktop devices., <br />

                **2. Product Showcase**  <br />
                Display clothing products with images, names, prices, and detailed information. <br />

                **3. Product Categories**  <br />
                Browse products by categories such as T-Shirts, Shirts, Jeans, and more. <br />

                **4. WhatsApp Ordering**  <br />
                Customers can easily place product inquiries and orders directly through WhatsApp. <br />

                **5. Easy Navigation**  <br />
                Simple and user-friendly navigation to help customers find products quickly. <br />

                **6. Admin Dashboard**  <br />
                A demo admin panel to manage products, view orders, and monitor basic store information. <br />

                **7. Product Search**  <br />
                  Quickly find products using the search functionality. <br />

                **8. Professional Store Experience**  
                A visually appealing shopping experience designed to showcase the brand and its products.</p>
            </div>
            
          </div>
        </div>
      
    </div>  
    </>
   )
 }
 
 export default App 


 
import React, { useEffect, useRef, useState } from 'react'
import canvasimages from './canvasimages';
import {useGSAP} from "@gsap/react"
import gsap from "gsap"

const canvas = ({details}) => {
  const{startIndex, numImages, duration, size, top, left, zIndex, speed} = details;

  // Scroll speed ek baar fix hoti hai (re-render par change nahi hoti).
  // data.js mein `speed` diya ho to wahi use hogi, warna 0.1 se 1.0 ke beech random.
  // Note: 0 dene par parallax band ho jata hai, isliye random mein 0.0 nahi aata.
  const [scrollSpeed] = useState(() =>
    speed !== undefined ? speed : Number((0.1 + Math.random() * 0.9).toFixed(1))
  );
 
  const [index, setindex] = useState({value: startIndex})
  const canvasRef = useRef(null);

  useGSAP(()=>{
    gsap.to(index, {
      value: startIndex + numImages - 1,
      duration: duration,
      repeat: -1,
      ease: "linier",
      onUpdate: ()=>{
        setindex({value: Math.round(index.value)});
      },
    });
    gsap.from(canvasRef.current, {
      opacity: 0,
      duration: 1,
      ease:"power2.inOut"
    });
  });
  useEffect(()=>{
    const scale = window.devicePixelRatio;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = canvasimages[index.value]
    img.onload = () => {
      canvas.width =canvas.offsetWidth * scale ;
      canvas.height = canvas.offsetHeight * scale;
      canvas.style.width = canvas.offsetWidth + "px";
      canvas.style.height = canvas.offsetHight + "px";
      ctx.scale(scale, scale);
      ctx.drawImage(img, 0, 0, canvas.offsetWidth, canvas.offsetHeight);
    };
    
  }, [index]);

  return (
   <canvas 
   data-scroll
   data-scroll-speed={scrollSpeed}
   ref={canvasRef}
   className='absolute'
   style={{
    width:`${size*1.6}px`, 
    height:`${size*1.6}px`,
    top: `${top}%`,
    left:`${left}%`,
    zIndex:`${zIndex}`,  
  }}
   id='canvas'
   ></canvas>
  );
}

export default canvas;       
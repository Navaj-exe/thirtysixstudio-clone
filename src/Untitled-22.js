 useGSAP(()=>{
     headingref.current.addEventListener("click", (e)=>{
      setshowcanvas(!showcanvas);
      gsap.set(growingspan.current, {
        top: e.clientY,
        left: e.clientX,
      });
      gsap.to("body", {
        color:"#000",
        backgroundColor:"#fd2c2a",
        duration:1.2,
        ease: "power2.inOut"
      })
      gsap.to(growingspan.current, {
        scale:1000,
        duration: 2,
        ease: "power2.inOut",
        onComplete:()=>{
          gsap.set(growingspan.current, {
            scale:0,
            clearprops:"all",
          });
        }

      })
    });
  }, [showcanvas]);
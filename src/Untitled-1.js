
import React, { useEffect, useRef, useState } from "react";
import canvasimages from "./canvasimages";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Canvas = ({ startIndex = 0 }) => {
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);

  const [imagesReady, setImagesReady] = useState(false);

  // STEP 1: Preload images only once for this sequence
  useEffect(() => {
    let cancelled = false;

    setImagesReady(false);
    imagesRef.current = [];

    const frameImages = canvasimages
      .slice(startIndex, startIndex + 150)
      .map((src) => {
        const img = new Image();
        img.src = src;
        return img;
      });

    Promise.all(
      frameImages.map((img) =>
        img.decode().catch(() => null)
      )
    ).then(() => {
      if (cancelled) return;

      imagesRef.current = frameImages;

      const firstImage = frameImages.find(
        (img) => img.complete && img.naturalWidth > 0
      );

      if (!firstImage) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      canvas.width = firstImage.naturalWidth;
      canvas.height = firstImage.naturalHeight;

      ctx.drawImage(firstImage, 0, 0);

      setImagesReady(true);
    });

    return () => {
      cancelled = true;
    };
  }, [startIndex]);

  // STEP 2: GSAP animation
  useGSAP(
    () => {
      if (!imagesReady) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");

      const frame = { value: 0 };

      const renderFrame = () => {
        const frameIndex = Math.min(
          149,
          Math.max(0, Math.round(frame.value))
        );

        const img = imagesRef.current[frameIndex];

        if (img && img.complete && img.naturalWidth > 0) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
        }
      };

      gsap.to(frame, {
        value: 149,
        duration: 3,
        repeat: -1,
        ease: "none",
        onUpdate: renderFrame,
      });
    },
    {
      dependencies: [imagesReady, startIndex],
      scope: canvasRef,
      revertOnUpdate: true,
    }
  );

  return (
    <canvas
      ref={canvasRef}
      className="w-[18rem] h-[18rem]"
    />
  );
};

export default Canvas;

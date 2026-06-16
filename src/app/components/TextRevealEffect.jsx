"use client";
import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
import { useEffect, useRef } from "react";
gsap.registerPlugin(ScrollTrigger);

const TextRevealEffect = ({ text, py }) => {
  const words = text.split(" ");
  const TextCont = useRef();

  useEffect(() => {
    const TL = gsap.timeline({
      scrollTrigger: {
        trigger: TextCont.current,
        start: "top 90%",
        end: "bottom 55%",
        scrub: true,
      },
    });
    TL.to(".TextChar", {
      scale:1,
      opacity: 1,
      filter: "blur(0px)",
      stagger: 0.05,
      duration: 0.5,
      ease: "none",
    });
  }, []);

  return (
    <div
    style={
    {
        paddingTop:py,
        paddingBottom:py
    }
    }
    >
      <div ref={TextCont} className="w-full px-5 md:px-10 leading-tight ">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block mr-2">
            {word.split("").map((char, charIndex) => (
              <span
                key={charIndex}
                className={` text-white text-5xl md:text-[4vw] Font_M TextChar tracking-[-0.04em] inline-block blur-lg scale-[0.8] opacity-0 `}
              >
                {char}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TextRevealEffect;

import { useEffect, useRef } from "react";

const Pointer = () => {
  const dotRef = useRef(null);
  const circleRef = useRef(null);

  const mouse = useRef({ x: 0, y: 0 });
  const circlePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      // Update mouse position if mouse ref exists
      if (mouse.current) {
        mouse.current.x = e.clientX;
        mouse.current.y = e.clientY;
      }

    // dot sticks instantly - always update if dotRef exists
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }
    };
    
    window.addEventListener("mousemove", move);

    const animate = () => {
      // smooth follow (lerp)
      if (mouse.current && circlePos.current) {
        circlePos.current.x += (mouse.current.x - circlePos.current.x) * 0.12;
        circlePos.current.y += (mouse.current.y - circlePos.current.y) * 0.12;
      }
 
      if (circleRef.current && circlePos.current) {
        circleRef.current.style.left = `${circlePos.current.x}px`;
        circleRef.current.style.top = `${circlePos.current.y}px`;
      }

      requestAnimationFrame(animate);
    };

    animate();

    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      {/* Outer Circle (slow) */}
      <div ref={circleRef}
        className="fixed pointer-events-none z-[9999]
                   w-8 h-8 rounded-full border border-white
                   -translate-x-1/2 -translate-y-1/2
                   mix-blend-difference"
      ></div>

      {/* Inner Dot (fast) */}
      <div ref={dotRef}
        className="fixed pointer-events-none z-[9999]
                   w-2 h-2 rounded-full bg-white
                   -translate-x-1/2 -translate-y-1/2
                   mix-blend-difference"
      ></div>
    </>
  );
};

export default Pointer;

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const bigRef = useRef(null);
  const smallRef = useRef(null);
  const mouse = useRef({ x: 0, y: 0 });
  const bigPos = useRef({ x: 0, y: 0 });
  const smallPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Mobile & Tablet par disable
    if (window.innerWidth < 1024) return;

    const handleMouseMove = (e) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    let rafId;

    const animate = () => {
      // Bara circle
      bigPos.current.x += (mouse.current.x - bigPos.current.x) * 0.08;
      bigPos.current.y += (mouse.current.y - bigPos.current.y) * 0.08;

      // Chota circle
      smallPos.current.x += (mouse.current.x - smallPos.current.x) * 0.25;
      smallPos.current.y += (mouse.current.y - smallPos.current.y) * 0.25;

      if (bigRef.current) {
        bigRef.current.style.transform = `translate(${bigPos.current.x}px, ${bigPos.current.y}px) translate(-50%, -50%)`;
      }

      if (smallRef.current) {
        smallRef.current.style.transform = `translate(${smallPos.current.x}px, ${smallPos.current.y}px) translate(-50%, -50%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Big Glow */}
      <div
        ref={bigRef}
        className="fixed top-0 left-0 hidden lg:block w-10 h-10 rounded-full pointer-events-none z-[9998]"
        style={{
          background: "rgba(109, 40, 217, 0.45)",
          boxShadow: "0 0 30px 8px rgba(109, 40, 217, 0.4)",
        }}
      />

      {/* Small Dot */}
      <div
        ref={smallRef}
        className="fixed top-0 left-0 hidden lg:block w-4 h-4 rounded-full pointer-events-none z-[9999]"
        style={{
          background: "#8b5cf6",
          boxShadow: "0 0 15px 4px rgba(139, 92, 246, 0.6)",
        }}
      />
    </>
  );
}
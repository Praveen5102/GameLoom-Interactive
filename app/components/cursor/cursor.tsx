"use client";
import { useEffect } from "react";
import Image from "next/image";
import "./Cursor.css";

export default function Cursor() {
  useEffect(() => {
    const cursor = document.querySelector<HTMLDivElement>(".cursor-wrapper");

    const moveCursor = (e: MouseEvent) => {
      if (cursor) {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div className="cursor">
      <div className="cursor-wrapper">
        <Image
          src="https://cdn.prod.website-files.com/601a27d15148f65959c89ffd/60784fd17de0dc73aa40508d_Cursor%20White.svg"
          alt="Cursor"
          className="cursor-image"
          width={32} // adjust size
          height={32} // adjust size
          priority
        />
      </div>
    </div>
  );
}

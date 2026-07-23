"use client";

import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
    const [isHovering, setIsHovering] = useState(false);
    
    // Create motion values
    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);
    
    // Create springs for smooth following
    const cursorXSpring = useSpring(cursorX, { damping: 20, stiffness: 300 });
    const cursorYSpring = useSpring(cursorY, { damping: 20, stiffness: 300 });
    
    useEffect(() => {
        const moveCursor = (e) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };
        
        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, [cursorX, cursorY]);
    
    useEffect(() => {
        const handleMouseOver = (e) => {
            // Find if the target or its ancestors is an 'a', 'button', or has cursor-pointer
            const target = e.target.closest("a, button, [role='button']");
            const inNavbar = e.target.closest("#navbar-element, #navbar-overlay");
            
            if (target && !inNavbar) {
                setIsHovering(true);
            }
        };
        
        const handleMouseOut = (e) => {
            const target = e.target.closest("a, button, [role='button']");
            const inNavbar = e.target.closest("#navbar-element, #navbar-overlay");
            
            if (target && !inNavbar) {
                setIsHovering(false);
            }
        };

        window.addEventListener("mouseover", handleMouseOver);
        window.addEventListener("mouseout", handleMouseOut);
        
        return () => {
            window.removeEventListener("mouseover", handleMouseOver);
            window.removeEventListener("mouseout", handleMouseOut);
        };
    }, []);

    return (
        <motion.div
            className="fixed top-0 left-0 w-20 h-20 bg-[#D4FF59] rounded-full z-[9999] pointer-events-none items-center justify-center text-black hidden md:flex shadow-xl"
            style={{ 
                x: cursorXSpring, 
                y: cursorYSpring, 
                translateX: "-50%", 
                translateY: "-50%", 
                scale: isHovering ? 1 : 0, 
                opacity: isHovering ? 1 : 0 
            }}
        >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
        </motion.div>
    );
}

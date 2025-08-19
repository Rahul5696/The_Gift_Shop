"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

export default function Providers({ children }) {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger, SplitText);
    }, []);

    return <>{children}</>;
}

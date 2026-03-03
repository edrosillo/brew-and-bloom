"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const DetailedLeafSVG = () => (
    <svg width="116" height="199" viewBox="0 0 115.6994 198.9274" xmlns="http://www.w3.org/2000/svg">
        <path d="M114.6789,142.5249a56.8485,56.8485,0,1,1-113.66-2.8928C1.8176,108.2457,30.0276.2056,61.414,1.0044S115.4777,111.1386,114.6789,142.5249Z" fill="currentColor" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
        <line x1="56.4024" y1="197.9086" x2="61.414" y2="1.0044" fill="none" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
        <line x1="59.6549" y1="70.12" x2="89.6302" y2="31.7284" fill="none" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
        <line x1="58.2371" y1="125.8225" x2="104.7231" y2="77.1504" fill="none" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
        <line x1="56.8701" y1="179.5329" x2="114.1318" y2="129.8902" fill="none" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
        <line x1="57.3414" y1="155.1872" x2="6.0087" y2="106.3346" fill="none" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
        <line x1="59.2016" y1="87.9283" x2="20.2087" y2="56.9921" fill="none" stroke="var(--color-forest)" strokeMiterlimit="10" strokeWidth="2" />
    </svg>
);

export const LeafDecoration1 = ({ className }: { className?: string }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [100, -250]);
    const rotate = useTransform(scrollYProgress, [0, 1], [0, 120]);

    return (
        <motion.div
            ref={ref}
            style={{ y, rotate }}
            className={`absolute pointer-events-none text-primary -z-10 opacity-40 scale-150 ${className}`}
        >
            <DetailedLeafSVG />
        </motion.div>
    );
};

export const LeafDecoration2 = ({ className }: { className?: string }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const y = useTransform(scrollYProgress, [0, 1], [150, -150]);
    const rotate = useTransform(scrollYProgress, [0, 1], [-45, 60]);

    return (
        <motion.div
            ref={ref}
            style={{ y, rotate }}
            className={`absolute pointer-events-none text-sage -z-10 opacity-40 scale-150 ${className}`}
        >
            <DetailedLeafSVG />
        </motion.div>
    );
};

"use client";
import { useEffect, useState } from "react";
import Lottie from "lottie-react";

const LottieAnimation = ({ url, className = "", style = {} }) => {
    const [animationData, setAnimationData] = useState(null);

    useEffect(() => {
        let isMounted = true;
        fetch(url)
            .then((res) => res.json())
            .then((data) => {
                if (isMounted) setAnimationData(data);
            })
            .catch((err) => console.warn("Failed to load Lottie animation:", err));
        return () => {
            isMounted = false;
        };
    }, [url]);

    return (
        <div className={`w-full min-h-[320px] ss:min-h-[420px] md:min-h-[480px] aspect-square flex items-center justify-center ${className}`} style={style}>
            {animationData ? (
                <Lottie
                    animationData={animationData}
                    loop
                    autoplay
                    className="w-full h-full"
                />
            ) : (
                <div className="w-full h-full" aria-hidden="true" />
            )}
        </div>
    );
};

export default LottieAnimation;

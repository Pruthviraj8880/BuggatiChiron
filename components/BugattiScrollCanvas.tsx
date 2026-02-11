"use client";

import { useMotionValueEvent, useScroll, useTransform, MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface BugattiScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
}

const FRAME_COUNT = 181;
const IMAGES_DIR = "/images/chiron-sequence";

export default function BugattiScrollCanvas({ scrollYProgress }: BugattiScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [imagesLoaded, setImagesLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            const paddedIndex = i.toString().padStart(3, "0");
            img.src = `${IMAGES_DIR}/ezgif-frame-${paddedIndex}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === FRAME_COUNT) {
                    setImages(loadedImages);
                    setImagesLoaded(true);
                }
            };
            loadedImages.push(img);
        }
    }, []);

    // Frame index mapper
    // Map 0-1 progress to 0-(FRAME_COUNT-1)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !imagesLoaded || images.length === 0) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const clampedIndex = Math.min(
            FRAME_COUNT - 1,
            Math.max(0, Math.round(index))
        );

        const img = images[clampedIndex];
        if (!img) return;

        // Retina scaling
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        ctx.scale(dpr, dpr);

        // Draw image contain logic
        const canvasRatio = window.innerWidth / window.innerHeight;
        const imgRatio = img.width / img.height;

        let drawWidth = window.innerWidth;
        let drawHeight = window.innerHeight;
        let offsetX = 0;
        let offsetY = 0;

        if (canvasRatio > imgRatio) {
            // Canvas is wider than image (fit height)
            drawWidth = window.innerHeight * imgRatio;
            drawHeight = window.innerHeight;
            offsetX = (window.innerWidth - drawWidth) / 2;
        } else {
            // Canvas is taller than image (fit width)
            drawWidth = window.innerWidth;
            drawHeight = window.innerWidth / imgRatio;
            offsetY = (window.innerHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Render loop based on scroll changes
    useMotionValueEvent(frameIndex, "change", (latest) => {
        requestAnimationFrame(() => renderFrame(latest));
    });

    // Initial render when images load
    useEffect(() => {
        if (imagesLoaded) {
            renderFrame(frameIndex.get());
        }
    }, [imagesLoaded]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (imagesLoaded) renderFrame(frameIndex.get());
        }
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [imagesLoaded]);


    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-pagani-black"
        />
    );
}

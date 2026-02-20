'use client';

import { motion } from 'framer-motion';
import { VocabularyItem } from '@/data/vocabulary';
import { useState } from 'react';
import { clsx } from 'clsx';
import { MousePointerClick } from 'lucide-react';

interface FlashcardProps {
    item: VocabularyItem;
    isActive: boolean;
    onFlip?: (isFlipped: boolean) => void;
}

export default function Flashcard({ item, isActive, onFlip }: FlashcardProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    // Reset flip state when card changes
    if (!isActive && isFlipped) {
        setIsFlipped(false);
    }

    const handleFlip = () => {
        const newFlipState = !isFlipped;
        setIsFlipped(newFlipState);
        if (onFlip) onFlip(newFlipState);
    };

    return (
        <div className="relative w-full max-w-sm aspect-[3/4] perspective-1000 mx-auto cursor-pointer" onClick={handleFlip}>
            <motion.div
                className="w-full h-full relative preserve-3d"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                style={{ transformStyle: 'preserve-3d' }}
            >
                {/* Front Face (Japanese) */}
                <div
                    className="absolute w-full h-full backface-hidden bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center justify-center p-8 text-center"
                    style={{ backfaceVisibility: 'hidden' }}
                >
                    <span className="text-sm font-medium text-blue-500 bg-blue-50 px-3 py-1 rounded-full mb-8">
                        {item.category}
                    </span>
                    <h2 className="text-5xl font-bold text-gray-800 mb-4">{item.japanese}</h2>
                    <p className="text-xl text-gray-500 font-medium">{item.reading}</p>

                    <div className="absolute bottom-8 text-gray-400 flex items-center gap-2 text-sm animate-pulse">
                        <MousePointerClick size={16} />
                        <span>클릭해서 뒤집기</span>
                    </div>
                </div>

                {/* Back Face (Korean) */}
                <div
                    className="absolute w-full h-full backface-hidden bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-xl flex flex-col items-center justify-center p-8 text-center text-white rotate-y-180"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                >
                    <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full mb-8 backdrop-blur-sm">
                        의미
                    </span>
                    <h2 className="text-4xl font-bold mb-4">{item.meaning}</h2>
                    <p className="text-2xl text-blue-100 font-medium">{item.korean}</p>
                </div>
            </motion.div>
        </div>
    );
}

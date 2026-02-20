'use client';

import { useState } from 'react';
import { vocabulary } from '@/data/vocabulary';
import Flashcard from './Flashcard';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

export default function Deck() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const totalCards = vocabulary.length;

    const nextCard = () => {
        if (currentIndex < totalCards - 1) {
            setCurrentIndex(prev => prev + 1);
        }
    };

    const prevCard = () => {
        if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
        }
    };

    const resetDeck = () => {
        setCurrentIndex(0);
    };

    const currentItem = vocabulary[currentIndex];
    const progress = ((currentIndex + 1) / totalCards) * 100;

    return (
        <div className="flex flex-col items-center justify-center w-full max-w-4xl mx-auto p-4 md:p-8 min-h-[80vh]">

            {/* Progress Bar */}
            <div className="w-full max-w-sm mb-8">
                <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
                    <span>{currentIndex + 1} / {totalCards}</span>
                    <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>
            </div>

            {/* Card Area */}
            <div className="relative w-full flex justify-center items-center mb-12">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentIndex}
                        initial={{ x: 50, opacity: 0, scale: 0.95 }}
                        animate={{ x: 0, opacity: 1, scale: 1 }}
                        exit={{ x: -50, opacity: 0, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="w-full flex justify-center"
                    >
                        <Flashcard item={currentItem} isActive={true} />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6">
                <button
                    onClick={prevCard}
                    disabled={currentIndex === 0}
                    className="p-4 rounded-full bg-white shadow-md border border-gray-100 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                    aria-label="이전 카드"
                >
                    <ChevronLeft size={24} />
                </button>

                <button
                    onClick={resetDeck}
                    className="px-6 py-3 rounded-full bg-gray-100 text-gray-600 font-medium hover:bg-gray-200 flex items-center gap-2 transition-all active:scale-95"
                >
                    <RotateCcw size={18} />
                    <span className="hidden sm:inline">처음으로</span>
                </button>

                <button
                    onClick={nextCard}
                    disabled={currentIndex === totalCards - 1}
                    className="p-4 rounded-full bg-blue-600 shadow-lg shadow-blue-200 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95"
                    aria-label="다음 카드"
                >
                    <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );
}

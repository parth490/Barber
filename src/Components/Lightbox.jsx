import React, { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Download } from 'lucide-react';

const Lightbox = ({ 
    images = [], 
    currentIndex = 0, 
    isOpen = false, 
    onClose, 
    onPrev, 
    onNext,
    setCurrentIndex 
}) => {
    
    // Keyboard navigation
    const handleKeyDown = useCallback((e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'ArrowLeft') onPrev();
        if (e.key === 'ArrowRight') onNext();
    }, [onClose, onPrev, onNext]);

    // Add/remove event listeners and body scroll lock
    useEffect(() => {
        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'hidden';
        }
        
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            document.body.style.overflow = 'unset';
        };
    }, [isOpen, handleKeyDown]);

    // Close on backdrop click
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    // Handle thumbnail click
    const handleThumbnailClick = (index) => {
        if (setCurrentIndex) {
            setCurrentIndex(index);
        } else if (onNext) {
            // Fallback: use onNext with index
            onNext(index);
        }
    };

    if (!isOpen) return null;

    // Lightbox content
    const lightboxContent = (
        <div 
            className="fixed inset-0 z-[9999] flex items-center justify-center"
            onClick={handleBackdropClick}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" />

            <div className="absolute top-4 end-4 z-[10000] flex items-center justify-center gap-2"> 
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className=" z-[10000] w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-[var(--color-primary)]"
                >
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </button> 
                {/* Download Button */}
                <a
                    href={images[currentIndex]}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className=" w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 border border-white/20 hover:border-[var(--color-primary)]"
                >
                    <Download className="w-5 h-5 text-white" />
                </a> 
            </div>

            {/* Image Counter */}
            <div className="absolute top-4 start-4 z-[10000] bg-black/50 backdrop-blur-sm py-1 px-3 sm:px-4 sm:py-2 rounded-full border border-white/10">
                <span className="text-xs sm:text-sm font-medium">
                    {currentIndex + 1} / {images.length}
                </span>
            </div> 
         
            {/* Previous Button */}
            <button
                onClick={onPrev}
                disabled={currentIndex === 0}
                className={`absolute start-2 sm:start-4 top-1/2 -translate-y-1/2 z-[10000] w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 border ${
                    currentIndex === 0
                        ? 'bg-white/5 border-white/10 cursor-not-allowed opacity-50'
                        : 'bg-white/10 hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] border-white/20 group'
                }`}
            >
                <ChevronLeft 
                    className={`w-5 h-5 sm:w-6 sm:h-6 rtl:rotate-180 transition-colors ${
                        currentIndex === 0 ? 'text-white/50' : ' group-hover:text-[var(--color-primary-default-text)]'
                    }`} 
                />
            </button>

            {/* Next Button */}
            <button
                onClick={() => onNext()}
                disabled={currentIndex === images.length - 1}
                className={`absolute end-2 sm:end-4 top-1/2 -translate-y-1/2 z-[10000] w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 border ${
                    currentIndex === images.length - 1
                        ? 'bg-white/5 border-white/10 cursor-not-allowed opacity-50'
                        : 'bg-white/10 hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] border-white/20 group'
                }`}
            >
                <ChevronRight 
                    className={`w-5 h-5 sm:w-6 sm:h-6 rtl:rotate-180 transition-colors ${
                        currentIndex === images.length - 1 ? 'text-white/50' : ' group-hover:text-[var(--color-primary-default-text)]'
                    }`} 
                />
            </button>

            {/* Main Image Container */}
            <div className="relative z-[9999] w-full max-w-5xl mx-4 sm:mx-8">
                <div className="relative aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden bg-black/50">
                    <img
                        src={images[currentIndex]}
                        alt={`Gallery ${currentIndex + 1}`}
                        className="w-full h-full object-contain animate-fadeIn"
                    />
                </div>
 
                {/* Thumbnails */}
                <div className="mt-4 max-w-2xl mx-auto relative px-2 sm:px-4">
                    <div 
                        className="flex justify-start sm:justify-center gap-2 overflow-x-auto py-2 scrollbar-hide snap-x snap-mandatory touch-pan-x"
                        style={{
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none',
                            WebkitOverflowScrolling: 'touch'
                        }}
                    >
                        {images.map((image, index) => (
                            <button
                                key={index}
                                onClick={() => handleThumbnailClick(index)}
                                className={`relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden transition-all duration-300 snap-center ${
                                    index === currentIndex
                                        ? 'ring-2 ring-[var(--color-primary)] scale-105'
                                        : 'opacity-50 hover:opacity-100'
                                }`}
                            >
                                <img
                                    src={image}
                                    alt={`Thumbnail ${index + 1}`}
                                    className="w-full h-full object-cover"
                                />
                                {/* Active Overlay */}
                                {index === currentIndex && (
                                    <div className="absolute inset-0 bg-[var(--color-primary)]/20" />
                                )}
                            </button>
                        ))}
                    </div>
                    
                    {/* Swipe Hint - Shows when more images than visible */}
                    {images.length > 4 && (
                        <div className="flex justify-center items-center mt-3 gap-2">
                            <div className="flex gap-1">
                                {Array.from({ length: Math.min(images.length, 8) }).map((_, i) => (
                                    <div 
                                        key={i}
                                        className={`h-1 rounded-full transition-all duration-300 ${
                                            currentIndex === i 
                                                ? 'bg-[var(--color-primary)] w-4' 
                                                : 'bg-white/20 w-1'
                                        }`}
                                    />
                                ))}
                                {images.length > 8 && (
                                    <span className="text-white/40 text-xs ml-1">+{images.length - 8}</span>
                                )}
                            </div>
                        </div>
                    )}
                </div>  


            </div>
        </div>
    );

    // Use Portal to render at document.body level
    return createPortal(lightboxContent, document.body);
};

export default Lightbox;
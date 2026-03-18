// Components/ReviewModal.jsx
import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from './Common/Button';

const ReviewModal = ({ isOpen, onClose, onSubmit }) => {
    const { t } = useTranslation('ReviewModal');
    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [feedback, setFeedback] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Reset form when modal opens
    useEffect(() => {
        if (isOpen) {
            setRating(0);
            setHoveredRating(0);
            setFeedback('');
        }
    }, [isOpen]);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Handle backdrop click
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    };

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (rating === 0) {
            alert(t('ReviewModal.selectRatingAlert'));
            return;
        }

        setIsSubmitting(true);
        
        try {
            await onSubmit?.({ rating, feedback });
            onClose();
        } catch (error) {
            console.error('Error submitting review:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Handle escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const modalContent = (
        <div 
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            {/* Backdrop */}
           <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

            {/* Modal */}
             <div className="relative w-full max-w-md bg-[#18181b] rounded-2xl shadow-2xl border border-white/10 overflow-hidden animate-fadeIn">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 end-4 w-8 h-8 border border-white/10 flex items-center justify-center text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-all duration-200"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Content */}
                <div className="p-4 sm:p-6">
                    {/* Title */}
                    <h3 className="text-xl font-semibold mb-4">
                        {t('ReviewModal.title')}
                    </h3> 
                    {/* Star Rating */}
                    <div className="flex items-center gap-2 mb-4">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                onClick={() => setRating(star)}
                                onMouseEnter={() => setHoveredRating(star)}
                                onMouseLeave={() => setHoveredRating(0)}
                                className="p-1 transition-transform duration-200 hover:scale-110"
                            >
                                <Star 
                                    className={`w-7 h-7 sm:w-12 sm:h-12 transition-colors duration-200 ${
                                        star <= (hoveredRating || rating)
                                            ? 'text-[var(--color-primary)] fill-[var(--color-primary)]'
                                            : 'text-white/20 stroke-white/40'
                                    }`}
                                />
                            </button>
                        ))}
                    </div>

                    {/* Feedback Form */}
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="block text-white text-sm font-medium mb-2">
                                {t('ReviewModal.feedbackLabel')}
                            </label>
                            <textarea
                                value={feedback}
                                onChange={(e) => setFeedback(e.target.value)}
                                placeholder={t('ReviewModal.feedbackPlaceholder')}
                                rows={4}
                                className="w-full bg-[#0c0c12d4] border border-white/10 rounded-xl px-4 py-3  text-sm placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)]/50 resize-none transition-colors duration-200"
                            />
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? t('ReviewModal.submitting') : t('ReviewModal.submitButton')}
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default ReviewModal;
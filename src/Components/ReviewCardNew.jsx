import React from 'react'
import { Star } from "lucide-react";

// Review Card - New Design
const ReviewCardNew = ({ review, t }) => (
    <div className="h-full w-full bg-[var(--color-secondary)] rounded-2xl p-4 sm:p-5 border border-white/10 hover:border-[var(--color-primary)]/30 transition-all duration-300">
        <div className="flex items-start gap-3">
            {/* Avatar */}
            <img
                src={review.avatar}
                alt={review.nameKey ? t(`SalonDetails.reviews.${review.nameKey}.name`) : review.name}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover flex-shrink-0 ring-2 ring-white/10"
            />
            {/* Content */}
            <div className="flex-1 min-w-0">
                {/* Header Row */}
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h5 className="font-semibold mb-1 text-sm sm:text-base">
                            {review.nameKey ? t(`SalonDetails.reviews.${review.nameKey}.name`) : review.name}
                        </h5>
                        <p className="text-white/50 text-xs sm:text-sm">
                            {review.locationKey ? t(`SalonDetails.reviews.${review.locationKey}.location`) : review.location}
                        </p>
                    </div>
                    <div className="text-end flex-shrink-0">
                        {/* Star Rating */}
                        <div className="flex items-center gap-0.5 mb-1 justify-end">
                            {[...Array(5)].map((_, index) => (
                                <Star
                                    key={index}
                                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                                        index < review.rating
                                            ? 'text-yellow-500 fill-yellow-500'
                                            : 'text-white/20'
                                    }`}
                                />
                            ))}
                        </div>
                        <span className="text-white/40 text-xs">{review.date}</span>
                    </div>
                </div>
            </div>
        </div>
        {/* Comment */}
            <p className="text-white/70 text-sm leading-relaxed mt-3">
                {review.commentKey ? t(`SalonDetails.reviews.${review.commentKey}.comment`) : review.comment}
            </p>
    </div>
);

export default ReviewCardNew;
// Components/Common/CommonBanner.jsx
import React, { useState } from 'react';
import { ChevronLeft, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const CommonBanner = ({ 
    image = 'assets/images/common-banner-bg.png', 
    showBackButton = true,
    showFavorite = true,
    onFavoriteClick,
    isFavorite = false,
    height = 'h-[580px]'
}) => {
    const { t } = useTranslation('commonBanner');
    const navigate = useNavigate();
    const [favorite, setFavorite] = useState(isFavorite); 
    const handleFavoriteClick = () => {
        setFavorite(!favorite);
        if (onFavoriteClick) {
            onFavoriteClick(!favorite);
        }
    }; 
    return (
        <div className={`relative ${height} w-full`}>
            {/* Background Image */}
            <div className="w-full h-full relative">
                <img src={image} alt={t('altText')} className="w-full h-full object-cover" />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent"></div>
            </div> 
            {/* Top Navigation */}
            <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                {/* Back Button */}
                {showBackButton && (
                    <button onClick={() => navigate(-1)} className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors border border-white/10" aria-label={t('goBack')} >
                        <ChevronLeft className="w-5 h-5 text-white"/>
                    </button>
                )} 
                {/* Favorite Button */}
                {showFavorite && (
                    <button onClick={handleFavoriteClick} className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors border border-white/10" aria-label={t('favorite')}>
                        <Heart className={`w-5 h-5 transition-colors ${favorite ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                    </button>
                )}
            </div>
        </div>
    );
};

export default CommonBanner;
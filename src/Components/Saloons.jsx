import React, { useState, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Heart, Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const Saloons = () => {
    const [swiper, setSwiper] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [isRTL, setIsRTL] = useState(false);
    const { t } = useTranslation('nearbySalons');

    // Check RTL direction //
    useEffect(() => {
        const checkRTL = () => {
            setIsRTL(document.documentElement.dir === 'rtl');
        };
        checkRTL();
 
        const observer = new MutationObserver(checkRTL);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] }); 
        return () => observer.disconnect();
    }, []);

    const salons = useMemo(() => [
        {
            id: 1,
            name: t('salons.maisonGlamour.name'),
            location: t('salons.maisonGlamour.location'),
            image: "/assets/images/salon-1.png",
            rating: t('salons.maisonGlamour.rating'),
            distance: t('salons.maisonGlamour.distance'),
            isOpen: true
        },
        {
            id: 2,
            name: t('salons.glowCraftStudio.name'),
            location: t('salons.glowCraftStudio.location'),
            image: "/assets/images/salon-2.png",
            rating: t('salons.glowCraftStudio.rating'),
            distance: t('salons.glowCraftStudio.distance'),
            isOpen: false
        },
        {
            id: 3,
            name: t('salons.styleHub.name'),
            location: t('salons.styleHub.location'),
            image: "/assets/images/salon-3.png",
            rating: t('salons.styleHub.rating'),
            distance: t('salons.styleHub.distance'),
            isOpen: true
        },
        {
            id: 4,
            name: t('salons.eleganceSpa.name'),
            location: t('salons.eleganceSpa.location'),
            image: "/assets/images/salon-4.png",
            rating: t('salons.eleganceSpa.rating'),
            distance: t('salons.eleganceSpa.distance'),
            isOpen: true
        },
        {
            id: 5,
            name: t('salons.primeCuts.name'),
            location: t('salons.primeCuts.location'),
            image: "/assets/images/salon-5.png",
            rating: t('salons.primeCuts.rating'),
            distance: t('salons.primeCuts.distance'),
            isOpen: false
        },
        {
            id: 6,
            name: t('salons.glamourHouse.name'),
            location: t('salons.glamourHouse.location'),
            image: "/assets/images/salon-6.png",
            rating: t('salons.glamourHouse.rating'),
            distance: t('salons.glamourHouse.distance'),
            isOpen: true
        }
    ], [t]);

    const toggleFavorite = (id, e) => {
        e.preventDefault();
        e.stopPropagation();
        setFavorites(prev =>
            prev.includes(id)
                ? prev.filter(item => item !== id)
                : [...prev, id]
        );
    };
  
    return (
        <section className="saloons primary-top-padding bg-[#00010D]">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-6 sm:mb-8">
                    <h2>
                        {t('title')}
                    </h2>
                    <Link to="/explore" className="flex items-center gap-1 text-[var(--color-primary)] text-sm sm:text-base font-medium hover:gap-2 transition-all duration-300">
                        {t('seeAll')}
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
                    </Link>
                </div>
                {/* Slider */}
                <div className="slider relative group/slider">
                    <Swiper
                        onSwiper={setSwiper}
                        modules={[Navigation]}
                        spaceBetween={16}
                        slidesPerView={1}
                        dir={isRTL ? 'rtl' : 'ltr'}
                        key={isRTL ? 'rtl' : 'ltr'}
                        breakpoints={{
                            480: {
                                slidesPerView: 1.2,
                                spaceBetween: 16,
                            },
                            640: {
                                slidesPerView: 1.5,
                                spaceBetween: 16,
                            },
                            768: {
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 2.5,
                                spaceBetween: 20,
                            },
                            1280: {
                                slidesPerView: 3,
                                spaceBetween: 24,
                            },
                            1536: {
                                slidesPerView: 4,
                                spaceBetween: 24,
                            },
                        }}
                        className="nearby-salons-slider"
                    >
                        {salons.map((salon) => (
                            <SwiperSlide key={salon.id}>
                                <Link to={`/salon-details`} className="block group">
                                    {/* Card */}
                                    <div className="bg-[#191A25] rounded-2xl overflow-hidden transition-all duration-300">
                                        {/* Image Container */}
                                        <div className="relative aspect-[16/10] overflow-hidden">
                                            <img
                                                src={salon.image}
                                                alt={salon.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            /> 
                                            {/* Status Badge */}
                                            <div className="absolute top-3 start-3">
                                                {salon.isOpen ? (
                                                    <span className="inline-flex items-center px-4 py-1.5 bg-green-600 text-white text-xs font-semibold rounded-full uppercase tracking-wide">
                                                        {t('status.open')}
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center px-4 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-full uppercase tracking-wide">
                                                        {t('status.close')}
                                                    </span>
                                                )}
                                            </div> 
                                            {/* Favorite Button */}
                                            <button
                                                onClick={(e) => toggleFavorite(salon.id, e)}
                                                className={`absolute top-3 end-3 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${
                                                    favorites.includes(salon.id)
                                                        ? 'bg-red-500 text-white'
                                                        : 'bg-[#1a1a1a] text-white hover:bg-[#252525]'
                                                }`}
                                            >
                                                <Heart
                                                    className={`w-4 h-4 ${
                                                        favorites.includes(salon.id) ? 'fill-current' : ''
                                                    }`}
                                                />
                                            </button>
                                        </div> 
                                        {/* Info */}
                                        <div className="p-4">
                                            <div className="flex items-start justify-between gap-3">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="text-lg font-semibold truncate group-hover:text-[var(--color-primary)] transition-colors duration-300">
                                                        {salon.name}
                                                    </h3>
                                                    <p className="text-gray-400 text-sm mt-1 truncate">
                                                        {salon.location}
                                                    </p>
                                                </div>
                                                <div className="flex flex-col items-end gap-1">
                                                    {/* Distance */}
                                                    <div className="flex items-center gap-1 text-white">
                                                        <MapPin className="w-4 h-4 text-[var(--color-primary)]" />
                                                        <span className="text-sm font-medium">
                                                            {salon.distance}
                                                        </span>
                                                    </div>
                                                    {/* Rating */}
                                                    <div className="flex items-center gap-1">
                                                        <Star className="w-4 h-4 text-[var(--color-primary)] fill-[var(--color-primary)]" />
                                                        <span className="text-white text-sm font-medium">
                                                            {salon.rating}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Buttons */}
                    <button
                        onClick={() => swiper?.slidePrev()}
                        className="swipe-btn absolute -start-3 top-1/2 -translate-y-1/2 hidden sm:flex"
                    >
                       <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-black transition-colors rtl:rotate-180" />
                    </button>
                    <button
                        onClick={() => swiper?.slideNext()}
                        className="swipe-btn absolute -end-3 top-1/2 -translate-y-1/2 hidden sm:flex"
                    >
                       <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-black transition-colors rtl:rotate-180" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Saloons;
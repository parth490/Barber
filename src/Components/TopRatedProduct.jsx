import React, { useState, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const TopRatedSalon = () => {
    const [swiper, setSwiper] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [isRTL, setIsRTL] = useState(false);
    const { t } = useTranslation('TopRated');

    // Check RTL direction
    useEffect(() => {
        const checkRTL = () => {
            setIsRTL(document.documentElement.dir === 'rtl');
        };
        checkRTL();
        
        // Observer for direction changes
        const observer = new MutationObserver(checkRTL);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] }); 
        return () => observer.disconnect();
    }, []);

    const salons = useMemo(() => [
        {
            id: 1,
            name: t('TopRated.salons.luxeCuts.name'),
            location: t('TopRated.salons.luxeCuts.address'),
            image: "/assets/images/top-rated-1.png",
            rating: 4.5,
            isOpen: true
        },
        {
            id: 2,
            name: t('TopRated.salons.glowCraft.name'),
            location: t('TopRated.salons.glowCraft.address'),
            image: "/assets/images/top-rated-2.png",
            rating: 4.8,
            isOpen: false
        },
        {
            id: 3,
            name: t('TopRated.salons.styleHub.name'),
            location: t('TopRated.salons.styleHub.address'),
            image: "/assets/images/top-rated-3.png",
            rating: 4.7,
            isOpen: true
        },
        {
            id: 4,
            name: t('TopRated.salons.eleganceSpa.name'),
            location: t('TopRated.salons.eleganceSpa.address'),
            image: "/assets/images/top-rated-4.png",
            rating: 4.9,
            isOpen: true
        },
        {
            id: 5,
            name: t('TopRated.salons.primeCuts.name'),
            location: t('TopRated.salons.primeCuts.address'),
            image: "/assets/images/top-rated-5.png",
            rating: 4.6,
            isOpen: false
        },
        {
            id: 6,
            name: t('TopRated.salons.glamourHouse.name'),
            location: t('TopRated.salons.glamourHouse.address'),
            image: "/assets/images/top-rated-6.png",
            rating: 4.4,
            isOpen: true
        }
    ], [t]);

    const toggleFavorite = (id) => {
        setFavorites(prev => 
            prev.includes(id) 
                ? prev.filter(item => item !== id) 
                : [...prev, id]
        );
    };

    return (
        <section className="primary-top-padding">
            <div className="container mx-auto pe-0 xs:pe-[15px]">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between mb-6 sm:mb-8 pe-[15px] sm:pe-0 gap-2">
                    <h2>
                        {t('TopRated.title')}
                    </h2>
                    <Link
                        to="/toprated"
                        className="flex items-center gap-1 text-[var(--color-primary)] text-sm sm:text-base font-medium hover:gap-2 transition-all duration-300"
                    >
                        {t('TopRated.seeAll')}
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
                    </Link>
                </div>

                {/* Slider */}
                <div className="relative slider">
                    <Swiper
                        onSwiper={setSwiper}
                        modules={[Navigation]}
                        spaceBetween={16}
                        slidesPerView={1.2}
                        dir={isRTL ? 'rtl' : 'ltr'}
                        key={isRTL ? 'rtl' : 'ltr'}
                        breakpoints={{
                            480: {
                                slidesPerView: 1.5,
                                spaceBetween: 14,
                            },
                            640: {
                                slidesPerView: 2.5,
                                spaceBetween: 14,
                            },
                            768: {
                                slidesPerView: 3.5,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 3.5,
                                spaceBetween: 20,
                            },
                            1280: {
                                slidesPerView: 4,
                                spaceBetween: 24,
                            },
                            1536: {
                                slidesPerView: 5,
                                spaceBetween: 24,
                            },
                        }}
                        className="top-rated-slider"
                    >
                        {salons.map((salon) => (
                            <SwiperSlide key={salon.id}>
                                <Link to={`/salon-details`} className="block group">
                                    {/* Card */}
                                    <div className="relative rounded-2xl overflow-hidden">
                                        {/* Image */}
                                        <div className="relative aspect-[4/5] overflow-hidden">
                                            <img src={salon.image} alt={salon.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                            {/* Gradient Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                                        </div>

                                        {/* Status Badge */}
                                        <div className="absolute top-3 start-3">
                                            {salon.isOpen ? (
                                                <span className="inline-flex items-center px-3 py-1.5 bg-green-600 text-white text-xs font-semibold rounded-lg uppercase tracking-wide">
                                                    {t('TopRated.status.open')}
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white text-xs font-semibold rounded-lg uppercase tracking-wide">
                                                    {t('TopRated.status.closed')}
                                                </span>
                                            )}
                                        </div>

                                        {/* Favorite Button */}
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                toggleFavorite(salon.id);
                                            }}
                                            className={`
                                                absolute top-3 end-3 w-9 h-9 flex items-center justify-center rounded-full transition-all duration-300 ${
                                                favorites.includes(salon.id)
                                                    ? 'bg-red-500 text-white'
                                                    : 'bg-black/50 backdrop-blur-sm text-white hover:bg-black/70'
                                            }`}
                                        >
                                            <Heart
                                                className={`w-4 h-4 ${
                                                    favorites.includes(salon.id) ? 'fill-current' : ''
                                                }`}
                                            />
                                        </button>

                                        {/* Rating Badge */}
                                        <div className="absolute bottom-3 end-3">
                                            <div className="flex items-center gap-1 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-lg">
                                                <Star className="w-3.5 h-3.5 text-[var(--color-primary)] fill-[var(--color-primary)]" />
                                                <span className="text-white text-sm font-medium">
                                                    {salon.rating}
                                                </span>
                                            </div>
                                        </div>
                                    </div> 
                                    {/* Info */}
                                    <div className="mt-3">
                                        <h3 className="text-base sm:text-lg font-semibold truncate group-hover:text-[var(--color-primary)] transition-colors duration-300">
                                            {salon.name}
                                        </h3>
                                        <p className="text-gray-400 text-sm mt-1 truncate">
                                            {salon.location}
                                        </p>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    {/* Navigation Buttons */}
                    <button onClick={() => swiper?.slidePrev()} className="swipe-btn absolute -start-3 top-[40%] -translate-y-1/2 hidden sm:flex" >
                        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-black transition-colors rtl:rotate-180" />
                    </button>
                    <button onClick={() => swiper?.slideNext()} className="swipe-btn absolute -end-3 top-[40%] -translate-y-1/2 hidden sm:flex" >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-black transition-colors rtl:rotate-180" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TopRatedSalon;
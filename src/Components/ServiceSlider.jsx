import React, { useRef, useState, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const ServiceSlider = () => {
    const swiperRef = useRef(null);
    const [isRTL, setIsRTL] = useState(false);
    const { t } = useTranslation('serviceSlider');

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

    const services = useMemo(() => [
        {
            id: 1,
            name: t('services.items.haircut'),
            icon: "./assets/images/service-1.png",
            link: "/services/haircut"
        },
        {
            id: 2,
            name: t('services.items.shaving'),
           icon: "/assets/images/service-2.png",
            link: "/services/shaving"
        },
        {
            id: 3,
            name: t('services.items.skincare'),
            icon: "/assets/images/service-3.png",
            link: "/services/skincare"
        },
        {
            id: 4,
            name: t('services.items.manicure'),
            icon: "/assets/images/service-4.png",
            link: "/services/manicure"
        },
        {
            id: 5,
            name: t('services.items.massage'),
            icon: "/assets/images/service-6.png",
            link: "/services/massage"
        },
        {
            id: 6,
            name: t('services.items.hairColor'),
            icon: "/assets/images/service-5.png",
            link: "/services/hair-color"
        },
        {
            id: 7,
            name: t('services.items.facial'),
            icon: "/assets/images/service-7.png",
            link: "/services/facial"
        },
        {
            id: 8,
            name: t('services.items.pedicure'),
            icon: "/assets/images/service-8.png",
            link: "/services/cleanup"
        }
    ], [t]);

    const handlePrev = () => {
        if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.slidePrev();
        }
    };

    const handleNext = () => {
        if (swiperRef.current && swiperRef.current.swiper) {
            swiperRef.current.swiper.slideNext();
        }
    };

    return (
        <section className="primary-top-padding">
            <div className="container mx-auto pe-0 xs:pe-[15px]">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between mb-6 sm:mb-8 pe-[15px] sm:pe-0 gap-2">
                    <h2>
                        {t('services.title')}
                    </h2>
                    <Link
                        to="/services"
                        className="flex items-center gap-1 text-[var(--color-primary)] text-sm sm:text-base font-medium hover:gap-2 transition-all duration-300"
                    >
                        {t('services.seeAll')}
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 rtl:rotate-180" />
                    </Link>
                </div> 
                {/* Slider */}
                <div className="relative slider">
                    <Swiper
                        ref={swiperRef}
                        modules={[Navigation]}
                        spaceBetween={16}
                        slidesPerView={2}
                        dir={isRTL ? 'rtl' : 'ltr'}
                        key={isRTL ? 'rtl' : 'ltr'}
                        breakpoints={{
                            0: {
                                slidesPerView: 2.5,
                                spaceBetween: 14,
                            },
                            400: {
                                slidesPerView: 3.5,
                                spaceBetween: 14,
                            },
                            480: {
                                slidesPerView: 4.5,
                                spaceBetween: 14,
                            },
                            640: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                            768: {
                                slidesPerView: 5,
                                spaceBetween: 20,
                            },
                            1024: {
                                slidesPerView: 6,
                                spaceBetween: 24,
                            },
                            1280: {
                                slidesPerView: 7,
                                spaceBetween: 24,
                            },
                        }}
                        className="service-slider"
                    >
                        {services.map((service) => (
                            <SwiperSlide key={service.id}>
                               <Link to="/services" className="block group">
                                    <div className="flex flex-col items-center">
                                        {/* Icon Box */} 
                                        <div className="h-24 p-2 w-full lg:h-32 bg-[#1a1a1a] rounded-2xl sm:rounded-3xl flex items-center justify-center mb-3 sm:mb-4 transition-all duration-300 group-hover:bg-[#252525] group-hover:shadow-lg group-hover:shadow-[var(--color-primary)]/10 border border-white/5 group-hover:border-[var(--color-primary)]/30">
                                            <img
                                                src={service.icon}
                                                alt={service.name}
                                                className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain transition-transform duration-300 group-hover:scale-110"
                                            />
                                        </div>
                                        {/* Service Name */}
                                        <h3 className="text-sm sm:text-base font-medium text-center transition-colors duration-300 group-hover:text-[var(--color-primary)]">
                                            {service.name}
                                        </h3>
                                    </div>
                                </Link>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    {/* Navigation Buttons */}
                    <button
                        onClick={handlePrev}
                        className="swipe-btn absolute -start-3 top-1/2 -translate-y-1/2 hidden sm:flex"
                    >
                        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-black transition-colors rtl:rotate-180" />
                    </button>
                    <button
                        onClick={handleNext}
                        className="swipe-btn absolute -end-3 top-1/2 -translate-y-1/2 hidden sm:flex"
                    >
                        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-white group-hover:text-black transition-colors rtl:rotate-180" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ServiceSlider;
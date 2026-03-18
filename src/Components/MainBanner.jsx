import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from './Common/Button';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { useNavigate } from 'react-router-dom';

const MainBanner = () => {
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isRTL, setIsRTL] = useState(false);
    const [maxHeight, setMaxHeight] = useState(0);
    const slideRefs = useRef([]);
    const navigate = useNavigate();
    const { t } = useTranslation('mainBanner');

    // Check RTL direction
    useEffect(() => {
        const checkRTL = () => {
            setIsRTL(document.documentElement.dir === 'rtl');
        };
        checkRTL();
        const observer = new MutationObserver(checkRTL);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] }); 
        return () => observer.disconnect();
    }, []);

    const bannerData = useMemo(() => [
        {
            id: 1,
            badge: t('mainBanner.slides.slide1.badge'),
            title: t('mainBanner.slides.slide1.title'),
            description: t('mainBanner.slides.slide1.description'),
            image: "/assets/images/banner-1.png",
            buttonText: t('mainBanner.slides.slide1.buttonText'),
            buttonLink: "/booking"
        },
        {
            id: 2,
            badge: t('mainBanner.slides.slide2.badge'),
            title: t('mainBanner.slides.slide2.title'),
            description: t('mainBanner.slides.slide2.description'),
            image: "/assets/images/banner-2.png",
            buttonText: t('mainBanner.slides.slide2.buttonText'),
            buttonLink: "/services"
        },
        {
            id: 3,
            badge: t('mainBanner.slides.slide3.badge'),
            title: t('mainBanner.slides.slide3.title'),
            description: t('mainBanner.slides.slide3.description'),
            image: "/assets/images/banner-3.png",
            buttonText: t('mainBanner.slides.slide3.buttonText'),
            buttonLink: "/packages"
        }
    ], [t]);

    const highlightWords = useMemo(() => ['Special', 'Premium', 'Complete', '50%', 'خاص', 'مميز', 'كامل'], []);
 
    useEffect(() => {
        const updateHeight = () => { 
            slideRefs.current.forEach(ref => {
                if (ref) ref.style.minHeight = 'auto';
            });   
            requestAnimationFrame(() => {
                const heights = slideRefs.current.map(ref => ref?.offsetHeight || 0);
                const max = Math.max(...heights);
                if (max > 0) {
                    setMaxHeight(max); 
                    slideRefs.current.forEach(ref => {
                        if (ref) ref.style.minHeight = `${max}px`;
                    });
                }
            });
        };

        updateHeight();
        window.addEventListener('resize', updateHeight);
        return () => window.removeEventListener('resize', updateHeight);
    }, [bannerData, t, isRTL]);

    // Handle Navigation
    const handlePrev = () => {
        if (swiperInstance) {
            swiperInstance.slidePrev();
        } 
    };

    const handleNext = () => {
        if (swiperInstance) {
            swiperInstance.slideNext();
        }
    };

    // CountUp Component
    const CountUp = ({ end, suffix = '', duration = 2000 }) => {
        const [count, setCount] = useState(0);
        const ref = useRef(null);
        const hasAnimated = useRef(false);

        useEffect(() => {
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting && !hasAnimated.current) {
                        hasAnimated.current = true;
                        let start = 0;
                        const increment = end / (duration / 16);
                        const timer = setInterval(() => {
                            start += increment;
                            if (start >= end) {
                                setCount(end);
                                clearInterval(timer);
                            } else {
                                setCount(Math.floor(start));
                            }
                        }, 16);
                    }
                },
                { threshold: 0.5 }
            ); 
            if (ref.current) observer.observe(ref.current);
            return () => observer.disconnect();
        }, [end, duration]);

        return (
            <span ref={ref}>
                {end >= 1000 ? `${(count / 1000).toFixed(count >= end ? 0 : 1)}k` : count}{suffix}
            </span>
        );
    };

    return (
        <section className="main-banner relative bg-black">
            <Swiper
                onSwiper={setSwiperInstance}
                modules={[Autoplay, Pagination, Navigation, EffectFade]}
                effect="fade"
                dir={isRTL ? 'rtl' : 'ltr'}
                key={isRTL ? 'rtl' : 'ltr'}
                pagination={{
                    clickable: true,
                    bulletClass: 'swiper-pagination-bullet !w-3 !h-3 !bg-white/70 !opacity-100 !rounded-full !transition-all !duration-300',
                    bulletActiveClass: '!bg-[var(--color-primary)] !w-8 !rounded-md',
                }}
                loop={true}
                className=""
            >
                {bannerData.map((slide, index) => (
                    <SwiperSlide key={slide.id} className="opacity-100">
                        <div ref={el => (slideRefs.current[index] = el)} className="relative w-full py-[50px] sm:py-[100px] overflow-hidden" style={{ minHeight: maxHeight ? `${maxHeight}px` : undefined }}>
                            {/* Background Image */}
                            <div className="absolute inset-0">
                                <img src={slide.image} alt={slide.title} className="w-full h-full object-cover object-center" />
                                {/* Overlay Gradient - RTL aware */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent rtl:bg-gradient-to-l"></div>
                            </div>
                            {/* Content */}
                            <div className="container mx-auto h-full relative z-10 px-4">
                                <div className="flex items-center h-full">  
                                    <div className="max-w-xl lg:max-w-2xl">
                                        {/* Badge */}
                                        <div className="inline-block mb-4 sm:mb-6">
                                            <span className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-2.5 bg-black/60 backdrop-blur-sm border border-white/20 rounded-full text-white text-xs sm:text-sm font-medium tracking-wider">
                                                <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full me-2 animate-pulse"></span>
                                                {slide.badge}
                                            </span>
                                        </div>
                                        {/* Title */}
                                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 sm:mb-6">
                                            {slide.title.split(' ').map((word, index) => (
                                                <span key={index}>
                                                    {highlightWords.includes(word) ? (
                                                        <span className="text-[var(--color-primary)]">{word} </span>
                                                    ) : (
                                                        `${word} `
                                                    )}
                                                </span>
                                            ))}
                                        </h1> 
                                        {/* Description */}
                                        <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed max-w-lg">
                                            {slide.description}
                                        </p>

                                        {/* Buttons */}
                                        <div className="flex flex-wrap gap-3 w-full">
                                            <Button onClick={() => navigate(slide.buttonLink)}>
                                                <span className="relative z-10">{slide.buttonText}</span>
                                            </Button>
                                            <Button
                                                onClick={() => navigate('/services')}
                                                className="bg-transparent border-2 border-white/30 text-white text-sm sm:text-base rounded-full transition-all duration-300 hover:border-[var(--color-primary)] before:bg-transparent"
                                            >
                                                {t('mainBanner.ourServices')}
                                            </Button>
                                        </div> 
                                          
                                        <div className="flex items-center gap-4 sm:gap-8 mt-8 sm:mt-12 pt-5 border-t border-white/10">
                                            <div className="text-center sm:text-start">
                                                <h4 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-1">
                                                    <CountUp end={15} suffix="+" />
                                                </h4>
                                                <p className="text-gray-400 text-xs sm:text-sm">{t('mainBanner.stats.yearsExperience')}</p>
                                            </div>
                                            <div className="text-center sm:text-start">
                                                <h4 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-1">
                                                    <CountUp end={50} suffix="+" />
                                                </h4>
                                                <p className="text-gray-400 text-xs sm:text-sm">{t('mainBanner.stats.expertStylists')}</p>
                                            </div>
                                            <div className="text-center sm:text-start">
                                                <h4 className="text-2xl sm:text-3xl font-bold text-[var(--color-primary)] mb-1">
                                                    <CountUp end={10} suffix="k+" />
                                                </h4>
                                                <p className="text-gray-400 text-xs sm:text-sm">{t('mainBanner.stats.happyClients')}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            
            {/* Custom Navigation Buttons - RTL aware */}
            <button
                onClick={handlePrev}
                className="absolute hidden sm:flex start-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full cursor-pointer transition-all duration-300 hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] group"
            >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-black transition-colors rtl:rotate-180" />
            </button>
            <button
                onClick={handleNext}
                className="absolute hidden sm:flex end-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 items-center justify-center bg-white/10 backdrop-blur-sm border border-white/20 rounded-full cursor-pointer transition-all duration-300 hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] group"
            >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-black transition-colors rtl:rotate-180" />
            </button>

            {/* Bottom Gradient */}
            <div className="absolute bottom-0 start-0 w-full h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent z-10 pointer-events-none"></div>

            {/* Decorative Blur Elements - RTL aware */}
            <div className="absolute top-20 end-20 w-72 h-72 bg-[var(--color-primary)]/10 rounded-full blur-[100px] pointer-events-none hidden lg:block"></div>
            <div className="absolute bottom-20 start-20 w-96 h-96 bg-[var(--color-primary)]/5 rounded-full blur-[120px] pointer-events-none hidden lg:block"></div>
        </section>
    );
};

export default MainBanner;
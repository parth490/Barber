import React, { useState, useEffect, useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Heart, ChevronRight, ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';

const LocalServices = ({ className = '' }) => {
    const [activeTab, setActiveTab] = useState('haircut');
    const [favorites, setFavorites] = useState([]);
    const [swiperInstance, setSwiperInstance] = useState(null);
    const [isRTL, setIsRTL] = useState(false);
    const { t } = useTranslation('localServices');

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

    const tabs = useMemo(() => [
        {
            id: 'haircut',
            label: t('localServices.tabs.haircut'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" className='h-[12px] w-[12px] sm:h-[20px] sm:w-[20px]'>
                    <path d="M15.0018 3.99436H13.5018L7.28493 6.19623L5.43711 5.20904C5.54771 4.68971 5.47149 4.148 5.22188 3.67934C4.97228 3.21069 4.5653 2.84514 4.07264 2.6471C3.57997 2.44905 3.03322 2.43121 2.52869 2.59672C2.02416 2.76222 1.59422 3.10045 1.31459 3.55184C1.03497 4.00323 0.923594 4.53881 1.00009 5.06425C1.07659 5.5897 1.33605 6.07129 1.73278 6.42421C2.1295 6.77712 2.63804 6.97873 3.16882 6.9935C3.69959 7.00828 4.21856 6.83528 4.6343 6.50498L6.26555 7.49623L6.0018 8.65061L4.63805 9.48686C4.22113 9.15586 3.70003 8.98402 3.168 9.00209C2.63598 9.02015 2.12774 9.22695 1.73423 9.58547C1.34073 9.94399 1.08764 10.4308 1.02025 10.9589C0.952868 11.4869 1.07558 12.0217 1.36644 12.4676C1.6573 12.9134 2.09732 13.2412 2.60776 13.3923C3.1182 13.5434 3.66576 13.508 4.15244 13.2923C4.63912 13.0766 5.03317 12.6948 5.26408 12.2151C5.49499 11.7355 5.54769 11.1893 5.41274 10.6744L15.0018 4.99436V3.99436ZM3.23555 5.99436C2.98833 5.99436 2.74665 5.92104 2.54109 5.78369C2.33553 5.64634 2.17531 5.45112 2.0807 5.22271C1.98609 4.9943 1.96134 4.74297 2.00957 4.50049C2.0578 4.25802 2.17685 4.03529 2.35167 3.86047C2.52648 3.68566 2.74921 3.56661 2.99169 3.51837C3.23417 3.47014 3.4855 3.4949 3.71391 3.58951C3.94231 3.68412 4.13754 3.84433 4.27489 4.04989C4.41224 4.25545 4.48555 4.49713 4.48555 4.74436C4.48555 4.90851 4.45322 5.07105 4.3904 5.22271C4.32758 5.37437 4.23551 5.51217 4.11944 5.62824C4.00336 5.74431 3.86556 5.83639 3.71391 5.8992C3.56225 5.96202 3.3997 5.99436 3.23555 5.99436ZM3.23555 12.4944C2.98833 12.4944 2.74665 12.421 2.54109 12.2837C2.33553 12.1463 2.17531 11.9511 2.0807 11.7227C1.98609 11.4943 1.96134 11.243 2.00957 11.0005C2.0578 10.758 2.17685 10.5353 2.35167 10.3605C2.52648 10.1857 2.74921 10.0666 2.99169 10.0184C3.23417 9.97014 3.4855 9.9949 3.71391 10.0895C3.94231 10.1841 4.13754 10.3443 4.27489 10.5499C4.41224 10.7555 4.48555 10.9971 4.48555 11.2444C4.48555 11.5759 4.35386 11.8938 4.11944 12.1282C3.88501 12.3627 3.56707 12.4944 3.23555 12.4944ZM7.98555 7.99436C7.88666 7.99436 7.78999 7.96503 7.70777 7.91009C7.62554 7.85515 7.56146 7.77706 7.52361 7.6857C7.48577 7.59433 7.47587 7.4938 7.49516 7.39681C7.51445 7.29982 7.56207 7.21073 7.632 7.1408C7.70193 7.07088 7.79102 7.02326 7.88801 7.00396C7.985 6.98467 8.08553 6.99457 8.17689 7.03242C8.26826 7.07026 8.34635 7.13435 8.40129 7.21657C8.45623 7.29879 8.48555 7.39546 8.48555 7.49436C8.48555 7.62696 8.43287 7.75414 8.33911 7.84791C8.24534 7.94168 8.11816 7.99436 7.98555 7.99436Z" fill="#E9B458"/>
                    <path d="M10.7419 8.11719L8.125 9.62281L13.4984 11.4963H14.9981L14.9984 10.4963L10.7419 8.11719Z" fill="#E9B458"/>
                </svg>
            )
        },
        {
            id: 'makeup',
            label: t('localServices.tabs.makeup'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" className='h-[12px] w-[12px] sm:h-[20px] sm:w-[20px]'>
                    <path d="M11 10.0061H10.96C11.528 10.0061 12 10.4671 12 11.0461V12.0061H12.2715C12.67 12.0061 13 12.3411 13 12.7461V15.0061H3.5V12.7461C3.5 12.3411 3.83 12.0061 4.2285 12.0061H4.5V11.0461C4.5 10.4781 4.961 10.0061 5.54 10.0061H5.5V2.15113C5.4935 1.77713 5.6025 1.46513 5.84 1.25913C5.89767 1.20913 5.961 1.16646 6.03 1.13113C6.21402 1.01477 6.42728 0.953047 6.645 0.953125C7.622 0.953125 8.621 1.59262 9.4155 2.44812C9.4685 2.49946 9.521 2.55212 9.573 2.60612C10.5375 3.60512 11.0585 4.73712 10.9945 5.52712C10.9982 5.57712 11 5.62579 11 5.67312V10.0061ZM5.5 12.0061H11V11.0461C10.9998 11.0356 10.9955 11.0255 10.988 11.0181C10.9806 11.0106 10.9706 11.0063 10.96 11.0061H5.54C5.52945 11.0063 5.51939 11.0106 5.512 11.0181C5.50446 11.0255 5.50015 11.0356 5.5 11.0461V12.0061ZM8.8535 3.30062C8.2735 2.69962 7.6485 2.30063 7.1415 2.11763C6.7575 1.97913 6.5725 2.00212 6.5095 2.01712C6.4945 2.07412 6.4795 2.22013 6.5685 2.51813C6.7095 2.99163 7.0655 3.60962 7.6465 4.21162C8.2265 4.81262 8.8515 5.21162 9.3585 5.39462C9.7425 5.53312 9.9275 5.51012 9.9905 5.49512C10.0055 5.43812 10.0205 5.29212 9.9315 4.99412C9.7905 4.52062 9.4345 3.90262 8.8535 3.30062Z" fill="#E9B458"/>
                </svg>
            )
        },
        {
            id: 'pedicure',
            label: t('localServices.tabs.pedicure'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" className='h-[12px] w-[12px] sm:h-[20px] sm:w-[20px]'>
                    <path d="M6.23576 4.65425C5.61901 4.3325 5.01701 4.22525 4.63701 4.495C4.36851 4.68625 4.24976 5.0425 4.24401 5.4735C3.61889 4.87205 3.11324 4.15773 2.75376 3.36825V0.5H1.60851V3.36925H1.61426C1.41701 4.04825 1.24851 4.8445 1.25001 5.59275C1.25201 7.10275 2.43451 7.86275 3.39651 7.86275C3.41026 7.86275 3.42276 7.85975 3.43651 7.8595C3.59722 7.85792 3.75671 7.83135 3.90926 7.78075L3.91801 7.77725C4.07576 7.7225 4.21726 7.643 4.33001 7.5325C4.33001 7.5325 4.16301 7.41475 3.91451 7.1755C4.07026 7.18675 4.24076 7.183 4.41101 7.1645C4.54126 7.78 4.82301 8.43875 5.04726 8.74275L9.97076 15.5H11.173L6.71801 9.024C7.06226 9.01625 7.39476 8.8805 7.70326 8.661C8.46451 8.1205 8.79301 7.29075 7.92451 6.10925C7.72304 5.83927 7.49479 5.59033 7.24326 5.36625C7.54901 5.56025 7.92401 5.882 8.33201 6.41175C9.85651 8.3875 14.75 15.1455 14.75 15.1455V14.2592C14.75 14.2592 10.273 8.09575 8.74426 6.11375C7.69051 4.7475 6.65426 4.44225 6.23576 4.65425ZM2.42201 6.61875C2.66951 7.24375 3.69001 7.54075 3.69001 7.54075C3.04201 7.905 1.44151 7.02975 1.43951 5.5925C1.43851 4.8485 1.61176 4.0465 1.81201 3.369H2.11176C2.73276 5.50625 4.24351 6.0585 4.24351 6.0585C3.60451 6.0585 2.85476 5.86675 2.85476 5.86675C3.48951 6.5935 4.84101 6.738 4.84101 6.738C3.65776 6.996 2.42201 6.61875 2.42201 6.61875ZM7.64301 6.22725C8.42176 7.2855 8.09026 7.882 7.83626 8.0625C7.58276 8.24275 7.60376 7.86725 6.82501 6.8085C6.04576 5.7505 4.90301 4.8095 5.15701 4.62925C5.41076 4.4495 6.86426 5.169 7.64301 6.22725ZM14.0865 5.8035C14.142 5.89275 14.75 6.95975 14.75 6.96V5.91025C14.75 5.91025 14.5835 5.63625 14.5263 5.54575C13.867 4.492 12.9975 3.91225 12.479 3.884C12.3613 3.8785 12.272 3.9015 12.206 3.934C11.6615 3.60075 11.1185 3.464 10.7465 3.684C10.3075 3.9435 10.202 4.63975 10.328 5.4115C10.1678 6.07675 10.5073 7.29675 10.788 7.755L14.75 14.0125V12.2817L12.3745 8.15475C12.6953 8.169 13.0155 8.0665 13.3203 7.8865C14.0878 7.4325 14.4688 6.67025 13.7388 5.478C13.5864 5.23273 13.412 5.00185 13.2178 4.78825C13.4878 5.01 13.7935 5.33575 14.0865 5.8035ZM13.4955 7.32825C13.2403 7.479 13.291 7.1235 12.637 6.056C11.983 4.9885 10.974 4.0035 11.2293 3.8525C11.485 3.70125 12.8078 4.5005 13.4613 5.568C14.1158 6.63575 13.7525 7.17675 13.4955 7.32825Z" fill="#E9B458"/>
                    <path d="M3.66234 10.5156L3.66584 10.5201C3.04134 10.2461 2.44259 10.1799 2.09509 10.4699C1.70484 10.7964 1.71659 11.5011 1.96859 12.2426C1.92159 12.9246 2.45784 14.0729 2.81084 14.4801L3.63484 15.4971H4.98059L4.31159 14.6299C4.67984 14.6246 5.02359 14.4619 5.33059 14.2051C6.01284 13.6344 6.26234 12.8209 5.34484 11.7619C5.15009 11.5369 4.92109 11.3244 4.67634 11.1334C4.97759 11.3056 5.34909 11.5884 5.74384 12.0281C6.50059 12.8716 8.74759 15.4971 8.74759 15.4971H9.40159C9.40159 15.4971 6.89334 12.5494 6.13209 11.7016C5.22334 10.6891 4.13984 10.1681 3.66234 10.5156ZM5.08659 11.8949C5.90834 12.8439 5.63884 13.4356 5.41184 13.6266C5.18434 13.8161 5.17559 13.4574 4.35334 12.5084C3.53159 11.5594 2.37334 10.7496 2.59984 10.5589C2.82684 10.3686 4.26434 10.9464 5.08659 11.8949Z" fill="#E9B458"/>
                </svg>
            )
        },
        {
            id: 'massage',
            label: t('localServices.tabs.massage'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" className='h-[12px] w-[12px] sm:h-[20px] sm:w-[20px]'>
                    <path d="M6 2C6.554 2 7 2.446 7 3C7 3.554 6.554 4 6 4C5.446 4 5 3.554 5 3C5 2.446 5.446 2 6 2ZM5.006 4.5C5.0814 4.50108 5.15559 4.51919 5.223 4.553L6.199 5.041C6.27856 5.07536 6.34782 5.1298 6.4 5.199L7.75 7H8.5C9.176 6.99 9.176 8.01 8.5 8H7.5C7.42238 8 7.34582 7.98193 7.27639 7.94721C7.20697 7.9125 7.14657 7.8621 7.1 7.8C6.837 7.471 6.592 7.182 6.373 6.908L6.233 8.457L4.186 8.748L4.502 4.959C4.51236 4.83293 4.57013 4.71547 4.66365 4.6303C4.75718 4.54512 4.87951 4.49856 5.006 4.5ZM9.523 8.994C9.61256 8.99881 9.69918 9.02762 9.77377 9.07741C9.84837 9.1272 9.9082 9.19614 9.947 9.277L10.447 10.277L11.31 12H12.5C13.176 11.99 13.176 13.01 12.5 13H11C10.9071 12.9999 10.8161 12.9739 10.7371 12.925C10.6582 12.8761 10.5944 12.8061 10.553 12.723L9.69 11H3V9.924L9.43 9.006C9.448 9.00333 9.466 9.002 9.484 9.002C9.498 9.002 9.509 8.992 9.524 8.994M12 9C12.554 9 13 9.446 13 10C13 10.554 12.554 11 12 11C11.446 11 11 10.554 11 10C11 9.446 11.446 9 12 9ZM8.5 12C8.63261 12 8.75979 12.0527 8.85355 12.1464C8.94732 12.2402 9 12.3674 9 12.5C9 12.6326 8.94732 12.7598 8.85355 12.8536C8.75979 12.9473 8.63261 13 8.5 13H3V12H8.5Z" fill="#E9B458"/>
                </svg>
            )
        },
        {
            id: 'facial',
            label: t('localServices.tabs.facial'),
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" className='h-[12px] w-[12px] sm:h-[20px] sm:w-[20px]'>
                    <path d="M12.5333 4.27187C11.2773 2.59721 9.68001 1.67188 8.00001 1.67188C6.32001 1.67188 4.72268 2.59721 3.46668 4.27187C2.52201 5.53121 1.38268 7.23187 1.22534 9.02121C1.14468 9.94387 1.32334 10.8885 1.90468 11.7879C2.47868 12.6759 3.41668 13.4752 4.78134 14.1745C5.62068 14.6045 6.53468 14.0279 6.65401 13.1859C6.37036 12.9948 6.11032 12.7708 5.87934 12.5185C5.20401 11.7819 4.66601 10.7032 4.66601 9.33854C4.66601 7.05321 5.84601 5.51521 7.26601 5.10921C7.45401 5.05587 7.66601 5.19721 7.68868 5.39187C7.78277 6.19787 8.16764 6.94186 8.77112 7.48435C9.3746 8.02683 10.1552 8.33054 10.9667 8.33854C11.416 8.34254 11.3333 9.04521 11.3333 9.33854C11.3333 10.7032 10.796 11.7819 10.12 12.5185C9.87868 12.7825 9.61334 13.0079 9.34401 13.1872C9.45068 14.0325 10.356 14.6139 11.196 14.2079C12.6393 13.5119 13.6247 12.7125 14.2213 11.8179C14.826 10.9099 14.9967 9.95321 14.8927 9.02187C14.6927 7.22854 13.468 5.51721 12.5333 4.27187Z" fill="#E9B458"/>
                </svg>
            )
        },
    ], [t]); 
    
    const servicesData = useMemo(() => ({
        haircut: [
            { id: 1, name: t('localServices.serviceNames.classicCropCut'), price: 100, image: '/assets/images/local-service-1.png' },
            { id: 2, name: t('localServices.serviceNames.modernFade'), price: 120, image: '/assets/images/local-service-2.png' },
            { id: 3, name: t('localServices.serviceNames.beardTrim'), price: 80, image: '/assets/images/local-service-3.png' },
            { id: 4, name: t('localServices.serviceNames.hairStyling'), price: 150, image: '/assets/images/local-service-4.png' },
            { id: 5, name: t('localServices.serviceNames.bridalMakeup'), price: 250, image: '/assets/images/local-service-5.png' },
            { id: 6, name: t('localServices.serviceNames.partyMakeup'), price: 150, image: '/assets/images/local-service-6.png' },
        ],
        makeup: [
            { id: 5, name: t('localServices.serviceNames.bridalMakeup'), price: 250, image: '/assets/images/local-service-5.png' },
            { id: 6, name: t('localServices.serviceNames.partyMakeup'), price: 150, image: '/assets/images/local-service-6.png' },
            { id: 7, name: t('localServices.serviceNames.naturalLook'), price: 100, image: '/assets/images/local-service-7.png' },
            { id: 8, name: t('localServices.serviceNames.hdMakeup'), price: 200, image: '/assets/images/local-service-8.png' },
            { id: 1, name: t('localServices.serviceNames.classicCropCut'), price: 100, image: '/assets/images/local-service-1.png' },
            { id: 2, name: t('localServices.serviceNames.modernFade'), price: 120, image: '/assets/images/local-service-2.png' },
        ],
        pedicure: [
            { id: 5, name: t('localServices.serviceNames.bridalMakeup'), price: 250, image: '/assets/images/local-service-5.png' },
            { id: 6, name: t('localServices.serviceNames.partyMakeup'), price: 150, image: '/assets/images/local-service-6.png' },
            { id: 1, name: t('localServices.serviceNames.classicCropCut'), price: 100, image: '/assets/images/local-service-1.png' },
            { id: 2, name: t('localServices.serviceNames.modernFade'), price: 120, image: '/assets/images/local-service-2.png' },
            { id: 3, name: t('localServices.serviceNames.beardTrim'), price: 80, image: '/assets/images/local-service-3.png' },
            { id: 4, name: t('localServices.serviceNames.hairStyling'), price: 150, image: '/assets/images/local-service-4.png' },
        ],
        facial: [
            { id: 2, name: t('localServices.serviceNames.modernFade'), price: 120, image: '/assets/images/local-service-2.png' },
            { id: 3, name: t('localServices.serviceNames.beardTrim'), price: 80, image: '/assets/images/local-service-3.png' },
            { id: 4, name: t('localServices.serviceNames.hairStyling'), price: 150, image: '/assets/images/local-service-4.png' },
            { id: 8, name: t('localServices.serviceNames.hdMakeup'), price: 200, image: '/assets/images/local-service-8.png' },
            { id: 1, name: t('localServices.serviceNames.classicCropCut'), price: 100, image: '/assets/images/local-service-1.png' },
            { id: 5, name: t('localServices.serviceNames.bridalMakeup'), price: 250, image: '/assets/images/local-service-5.png' },
        ],
        massage: [
            { id: 8, name: t('localServices.serviceNames.swedishMassage'), price: 150, image: '/assets/images/local-service-8.png' },
            { id: 1, name: t('localServices.serviceNames.deepTissue'), price: 180, image: '/assets/images/local-service-1.png' },
            { id: 5, name: t('localServices.serviceNames.hotStone'), price: 200, image: '/assets/images/local-service-5.png' },
            { id: 2, name: t('localServices.serviceNames.aromatherapy'), price: 170, image: '/assets/images/local-service-2.png' },
            { id: 3, name: t('localServices.serviceNames.hotStone'), price: 200, image: '/assets/images/local-service-3.png' },
            { id: 4, name: t('localServices.serviceNames.aromatherapy'), price: 170, image: '/assets/images/local-service-4.png' },
        ],

    }), [t]);

    const toggleFavorite = (id) => {
        setFavorites(prev => 
            prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]
        );
    };

    const handlePrev = () => {
        if (swiperInstance) swiperInstance.slidePrev();
    };

    const handleNext = () => {
        if (swiperInstance) swiperInstance.slideNext();
    };

    // Reset slider to first slide when tab changes
    const handleTabChange = (tabId) => {
        setActiveTab(tabId);
        if (swiperInstance) swiperInstance.slideTo(0);
    };

    return (
        <section className={`local-services ${className}`}>
            <div className="container mx-auto px-[15px] pe-0 xs:pe-[15px]">
                {/* Header */}
                <div className="flex items-center justify-between flex-wrap mb-6 pe-[15px] sm:pe-0 gap-2">
                    <h2 className="text-white">{t('localServices.title')}</h2>
                    <Link
                        to="/services"
                        className="flex items-center gap-1 text-[var(--color-primary)] text-sm font-medium hover:underline transition-all"
                    >
                        {t('localServices.seeAll')}
                        <ChevronRight className="w-4 h-4 rtl:rotate-180"/>
                    </Link>
                </div>

                {/* Tabs */}
                <div className="flex gap-3 mb-4 lg:mb-6 overflow-x-auto pb-2 me-[15px] sm:me-0 scrollbar-modal modal-scrollbar scrollbar-hide">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-300 border ${
                                activeTab === tab.id
                                    ? 'bg-[var(--color-primary)] text-black border-[var(--color-primary)]'
                                    : 'bg-[#191A25] text-white border-white/10 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                            }`}
                        >
                            <span className="flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#00010D]">{tab.icon}</span>
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Services Slider */}
                <div className="slider relative group/slider">
                    <Swiper
                        onSwiper={setSwiperInstance}
                        modules={[Navigation]}
                        spaceBetween={16}
                        slidesPerView={2}
                        dir={isRTL ? 'rtl' : 'ltr'}
                        key={isRTL ? 'rtl' : 'ltr'}
                        breakpoints={{
                            480: { slidesPerView: 2, spaceBetween: 15 },
                            640: { slidesPerView: 3, spaceBetween: 20 },
                            1024: { slidesPerView: 4, spaceBetween: 22 },
                            1280: { slidesPerView: 5, spaceBetween: 25 },
                        }}
                        className="overflow-visible"
                    >
                        {servicesData[activeTab].map((service) => (
                            <SwiperSlide key={service.id}> 
                                <Link to={`/salon-details`} className="group overflow-hidden cursor-pointer">
                                    {/* Image Container */}
                                    <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-3">
                                        <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        {/* Overlay on hover */}
                                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>                              
                                        {/* Favorite Button */}
                                        <button onClick={(e) => { e.stopPropagation(); toggleFavorite(service.id); }}
                                            className={`absolute top-3 end-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                                favorites.includes(service.id)
                                                    ? 'bg-[var(--color-primary)] text-black'
                                                    : 'bg-black/50 backdrop-blur-sm text-white hover:bg-black/70'
                                            }`}
                                        >
                                            <Heart 
                                                className={`w-4 h-4 ${favorites.includes(service.id) ? 'fill-current' : ''}`} 
                                            />
                                        </button>
                                    </div> 
                                    {/* Service Info */}
                                    <div>
                                        <h4 className="text-white text-sm md:text-base font-medium mb-1 group-hover:text-[var(--color-primary)] transition-colors">
                                            {service.name}
                                        </h4>
                                        <p className="text-[var(--color-primary)] text-sm md:text-base font-semibold">
                                            ${service.price}
                                        </p>
                                    </div>
                                </Link> 
                            </SwiperSlide>
                        ))}
                    </Swiper>
                    {/* Custom Navigation Buttons */}
                    <button onClick={handlePrev} className="swipe-btn absolute -start-3 top-1/2 -translate-y-1/2 hidden sm:flex" >
                        <ChevronLeft className="w-5 h-5 text-white rtl:rotate-180" />
                    </button>
                    <button onClick={handleNext} className="swipe-btn absolute -end-3 top-1/2 -translate-y-1/2 hidden sm:flex" >
                        <ChevronRight className="w-5 h-5 text-white rtl:rotate-180" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default LocalServices;
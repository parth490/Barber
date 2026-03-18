// Pages/SalonDetails/SalonDetails.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
    Phone, 
    MessageCircle, 
    Navigation, 
    Share2, 
    Clock, 
    Award,
    MapPin,
    Star,
    ChevronRight, 
    Scissors,
    Users, 
    Calendar, 
    CheckCircle, 
    Camera,
    Sparkles,
    Shield,
    ThumbsUp,
    ExternalLink,
    Plus, 
    ZoomIn, 
} from 'lucide-react';
import Lightbox from '../../Components/Lightbox';
import CommonBanner from '../../Components/CommonBanner';
import Button from '../../Components/Common/Button';
import ButtonSecondary from '../../Components/Common/ButtonSecondary';
import ReviewCardNew from '../../Components/ReviewCardNew';
import ReviewModal from '../../Components/ReviewModal';
import StylistModal from '../../Components/StylistModal';

// =========== //
// Constants //
// =========== //
const SALON_DATA = {
    id: 1,  
    lat: 40.75,
    lng: -73.98,
    name: 'LuxeCuts Studio',
    tagline: 'Where Style Meets Perfection',
    address: '84 Green Square, Collins street, NYC',
    distance: '1.5 Km',
    rating: 4.8,
    reviews: 256,
    reviewCount: 256,
    totalBookings: 1250,
    experience: '8+ Years',
    isOpen: true,  
    phone: '+1234567890',  
    phoneDisplay: '+1 234 567 890',      
    email: 'hello@luxecuts.com',
    website: 'www.luxecuts.com', 
    description: 'LuxeCuts Studio delivers stylish haircuts, grooming, and beauty services with expert care and a luxe, modern feel. Our team of experienced professionals is dedicated to making you look and feel your best.',
    highlights: [
        { icon: Shield, label: 'Verified Business', key: 'verifiedBusiness' },
        { icon: ThumbsUp, label: '98% Satisfaction', key: 'satisfaction' },
        { icon: Award, label: 'Award Winning', key: 'awardWinning' },
        { icon: Sparkles, label: 'Premium Services', key: 'premiumServices' },
    ],
    workingHours: [
        { day: 'Monday', dayKey: 'monday', time: '9:00 AM to 10:00 PM', isClosed: false },
        { day: 'Tuesday', dayKey: 'tuesday', time: '9:00 AM to 10:00 PM', isClosed: false },
        { day: 'Wednesday', dayKey: 'wednesday', time: '9:00 AM to 10:00 PM', isClosed: false },
        { day: 'Thursday', dayKey: 'thursday', time: '9:00 AM to 10:00 PM', isClosed: false },
        { day: 'Friday', dayKey: 'friday', time: 'Closed', timeKey: 'closed', isClosed: true },
        { day: 'Saturday', dayKey: 'saturday', time: '9:00 AM to 11:00 PM', isClosed: false },
        { day: 'Sunday', dayKey: 'sunday', time: '9:00 AM to 11:00 PM', isClosed: false },
    ],
    awards: [
        {
            id: 1,
            title: 'Elite Excellence Salon Award',
            organization: 'Urban Style Awards Committee',
            year: '2024',
            description: 'Recognizes LuxeCuts Studio for outstanding service quality, premium styling, and consistently delivering top-tier client satisfaction.',
        },
        {
            id: 2,
            title: 'Best Modern Styling Studio Award',
            organization: 'Urban Style Awards Committee',
            year: '2023',
            description: 'Recognizes LuxeCuts Studio for outstanding service quality, premium styling, and consistently delivering top-tier client satisfaction.',
        },
    ],
    services: [
        { id: 1, name: 'Haircut', nameKey: 'haircut', price: 25, duration: '30 min', image: '/assets/images/men-services-1.png', rating: 4.9, bookings: 450 },
        { id: 2, name: 'Nail Art', nameKey: 'nailArt', price: 15, duration: '20 min', image: '/assets/images/female-services-3.png', rating: 4.8, bookings: 320 },
        { id: 3, name: 'Hair Color', nameKey: 'hairColor', price: 50, duration: '60 min', image: '/assets/images/female-services-2.png', rating: 4.7, bookings: 180 },
        { id: 4, name: 'Facial', nameKey: 'facial', price: 40, duration: '45 min', image: '/assets/images/female-services-4.png', rating: 4.9, bookings: 290 },
        { id: 5, name: 'Hair Spa', nameKey: 'hairSpa', price: 60, duration: '50 min', image: '/assets/images/female-services-5.png', rating: 4.8, bookings: 150 },
        { id: 6, name: 'Massage', nameKey: 'massage', price: 55, duration: '45 min', image: '/assets/images/female-services-6.png', rating: 4.9, bookings: 200 },
    ],
    packages: [
        { id: 1, name: 'Basic Grooming', nameKey: 'basicGrooming', price: 45, originalPrice: 55, services: ['Haircut', 'Beard Trim'], servicesKeys: ['haircut', 'beardTrim'], image: '/assets/images/package-1.png', popular: false },
        { id: 2, name: 'Premium Package', nameKey: 'premiumPackage', price: 99, originalPrice: 130, services: ['Haircut', 'Beard Trim', 'Facial', 'Hair Wash'], servicesKeys: ['haircut', 'beardTrim', 'facial', 'hairWash'], image: '/assets/images/package-2.png', popular: true },
        { id: 3, name: 'Deluxe Experience', nameKey: 'deluxeExperience', price: 149, originalPrice: 180, services: ['Haircut', 'Beard Trim', 'Facial', 'Hair Spa', 'Massage'], servicesKeys: ['haircut', 'beardTrim', 'facial', 'hairSpa', 'massage'], image: '/assets/images/package-3.png', popular: false },
        { id: 4, name: 'Bridal Package', nameKey: 'bridalPackage', price: 299, originalPrice: 380, services: ['Makeup', 'Hair Styling', 'Facial', 'Manicure', 'Pedicure'], servicesKeys: ['makeup', 'hairStyling', 'facial', 'manicure', 'pedicure'], image: '/assets/images/package-5.png', popular: true },
        { id: 5, name: 'Spa Retreat', nameKey: 'spaRetreat', price: 129, originalPrice: 160, services: ['Full Body Massage', 'Facial', 'Hair Spa', 'Steam Bath'], servicesKeys: ['fullBodyMassage', 'facial', 'hairSpa', 'steamBath'], image: '/assets/images/package-4.png', popular: false },
        { id: 6, name: 'Men\'s Executive', nameKey: 'mensExecutive', price: 89, originalPrice: 110, services: ['Haircut', 'Beard Trim', 'Facial', 'Head Massage'], servicesKeys: ['haircut', 'beardTrim', 'facial', 'headMassage'], image: '/assets/images/package-6.png', popular: false },
    ],
    stylists: [
        { id: 1, name: 'John Smith', nameKey: 'stylist1', role: 'Senior Stylist', roleKey: 'stylist1', rating: 4.9, reviews: 128, experience: '10 years', image: '/assets/images/chat-avatar-3.png', specialties: ['Haircut', 'Styling'], specialtiesKeys: ['haircut', 'styling'] },
        { id: 2, name: 'Sarah Johnson', nameKey: 'stylist2', role: 'Hair Colorist', roleKey: 'stylist2', rating: 4.8, reviews: 96, experience: '8 years', image: '/assets/images/chat-avatar-4.png', specialties: ['Coloring', 'Highlights'], specialtiesKeys: ['coloring', 'highlights'] },
        { id: 3, name: 'Mike Wilson', nameKey: 'stylist3', role: 'Barber', roleKey: 'stylist3', rating: 4.7, reviews: 84, experience: '6 years', image: '/assets/images/chat-avatar-1.png', specialties: ['Beard', 'Shaving'], specialtiesKeys: ['beard', 'shaving'] },
        { id: 4, name: 'Emily Davis', nameKey: 'stylist4', role: 'Spa Specialist', roleKey: 'stylist4', rating: 4.9, reviews: 112, experience: '7 years', image: '/assets/images/chat-avatar-5.png', specialties: ['Facial', 'Massage'], specialtiesKeys: ['facialSpecialty', 'massageSpecialty'] },
    ],
    gallery: [
        '/assets/images/gallery-1.png',
        '/assets/images/gallery-2.png',
        '/assets/images/gallery-3.png',
        '/assets/images/gallery-4.png',
        '/assets/images/gallery-5.png',
        '/assets/images/gallery-6.png',
        '/assets/images/gallery-7.png',
        '/assets/images/gallery-8.png',
    ], 
    reviews: [
        { id: 1, nameKey: 'review1', locationKey: 'review1', commentKey: 'review1', avatar: '/assets/images/chat-avatar-2.png', rating: 5, date: '20 Nov, 2025' },
        { id: 2, nameKey: 'review2', locationKey: 'review2', commentKey: 'review2', avatar: '/assets/images/chat-avatar-3.png', rating: 5, date: '20 Nov, 2025' },
        { id: 3, nameKey: 'review3', locationKey: 'review3', commentKey: 'review3', avatar: '/assets/images/chat-avatar-4.png', rating: 5, date: '20 Nov, 2025' },
    ],
};

// ================================= //
     // ===== Sub Components ==== //
// ================================= // 

// Stats Card  
const StatsCard = ({ icon: Icon, value, label, color }) => (
    <div className="text-center">
        <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-2 ${color}`}>
            <Icon className="w-5 h-5"/>
        </div>
        <p className="font-semibold xs:font-bold text-sm xs:text-lg">{String(value)}</p>
        <p className="text-white/50 text-xs">{label}</p>
    </div>
); 

// Quick Action Button 
const QuickActionButton = ({ icon: Icon, label, onClick, primary = false }) => {
    return (
        <button 
            onClick={onClick}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 flex-1 ${
                primary 
                    ? 'bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary-hover-bg)]' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[var(--color-primary)]/50'
            }`}
        >
            <Icon className="w-6 h-6" />
            <span className="text-xs xs:text-sm font-medium">{label}</span>
        </button>
    );
};

const CallButton = ({ icon: Icon, label, phone, primary = false }) => {
    return (
        <a href={`tel:${phone}`}
            className={`flex flex-col items-center gap-2 p-4 rounded-xl transition-all duration-300 flex-1 ${
                primary 
                    ? 'bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary-hover-bg)]' 
                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[var(--color-primary)]/50'
            }`}
        >
            <Icon className="w-6 h-6" />
            <span className="text-xs xs:text-sm font-medium">{label}</span>
        </a>
    );
};

// Service Card with 3D Hover Effect
const ServiceCard = ({ service, onBookNow, t, tMain }) => (
    <div className="group ">
        <div className="relative bg-[#12121f] rounded-2xl overflow-hidden border border-white/10
            transition-all duration-500 ease-out hover:border-[var(--color-primary)]/50
            hover:shadow-2xl hover:shadow-[var(--color-primary)]/20 group-hover:-translate-y-2
            group-hover:scale-[1.02] [transform-style:preserve-3d]"
        >
            {/* Image Section */}
            <div className="relative w-full h-48 sm:h-64 overflow-hidden">
                <img src={service.image} alt={service.nameKey ? tMain(`SalonDetails.services.${service.nameKey}`) : service.name} className="w-full h-full object-cover transition-all duration-700 ease-out "/>

                <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-[#12121f]/20 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/0 to-[var(--color-primary)]/0 group-hover:from-[var(--color-primary)]/10 group-hover:to-transparent transition-all duration-500"></div>

                <div className="absolute top-3 end-3 bg-black/70 backdrop-blur-md px-2.5 py-1.5 rounded-full flex items-center gap-1.5 border border-white/10
                    transform transition-all duration-300 group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:border-[var(--color-primary)]">
                    <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500 group-hover:text-black" />
                    <span className="text-xs font-bold group-hover:text-black">{service.rating}</span>
                </div>

                {service.rating >= 4.9 && (
                    <div className="absolute top-3 start-3 bg-gradient-to-r from-[var(--color-primary)] to-yellow-500 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="text-xs font-bold text-black">{t('popularTag')}</span>
                    </div>
                )}

                {/* Floating Glow Effect */}
                <div className="absolute -bottom-10 start-1/2 -translate-x-1/2 w-32 h-32 bg-[var(--color-primary)]/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Content Section */}
            <div className="p-3.5 relative">
                {/* Title */}
                <h4 className="font-semibold text-lg mb-3 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                    {service.nameKey ? tMain(`SalonDetails.services.${service.nameKey}`) : service.name}
                </h4> 

                {/* Meta Info */}
                <div className="flex items-center justify-between mb-3 gap-2">
                    <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full">
                        <Clock className="w-4 h-4 text-[var(--color-primary)]" />
                        <span className="text-white/70 text-sm font-medium">{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-white/40 text-xs">
                        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                        {service.bookings}+ {t('bookingsCount')}
                    </div>
                </div>
                
                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-2"></div>

                {/* Price & Action */}
                <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-col gap-2">
                        <span className="text-white/40 text-xs">{t('startingFrom')}</span>
                        <span className="text-[var(--color-primary)] text-semibold sm:font-bold text-xl sm:text-2xl">${service.price}</span>
                    </div>
                    <ButtonSecondary onClick={() => onBookNow(service)}>
                        {t('bookNow')}
                        <ChevronRight className="w-4 h-4 rtl:-scale-x-100 transition-transform duration-300 group-hover/btn:translate-x-1 rtl:group-hover/btn:-translate-x-1" />
                    </ButtonSecondary>
                </div>
            </div>

            {/* Card Border Glow on Hover */}
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border border-[var(--color-primary)]/50"></div>
        </div>
    </div>
); 
 
// Package Card with 3D Hover Effect  
const PackageCard = ({ pkg, onBookNow, t, tMain }) => (
    <div className="group [perspective:1000px] flex h-full">
            <div className={`relative flex flex-col justify-between w-full bg-[#12121f]
                rounded-2xl overflow-hidden border transition-all duration-500 ease-out
                group-hover:-translate-y-2 group-hover:scale-[1.02]
                group-hover:shadow-2xl group-hover:shadow-[var(--color-primary)]/20
                [transform-style:preserve-3d] border-white/10 hover:border-white/20
                `}
            >
                 
            {pkg.popular && (
                <div className="absolute top-4 start-4 z-20 bg-gradient-to-r from-[var(--color-primary)] to-yellow-500 text-black text-xs font-bold px-4 py-1.5 rounded-full shadow-lg shadow-[var(--color-primary)]/30 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5"/>
                    {t('mostPopular')}
                </div>
            )}
 
            <div className="absolute top-4 end-4 z-20 bg-green-500 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                {Math.round(((pkg.originalPrice - pkg.price) / pkg.originalPrice) * 100)}% {t('off')}
            </div>

            {/* Image Section */}
            <div className="relative w-full h-64 overflow-hidden"> 
                <img src={pkg.image} alt={pkg.name} className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"/> 
                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-[#12121f]/40 to-transparent"></div> 
                {/* Floating Glow Effect */}
                <div className="absolute -bottom-10 start-1/2 -translate-x-1/2 w-40 h-40 bg-[var(--color-primary)]/30 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div> 
            {/* Content Section */}
            <div className="p-4 sm:p-5 relative flex flex-col">
                {/* Title & Rating */}
                <div className="flex items-start justify-between item-center mb-4">
                    <h4 className="text-semibold sm:font-bold text-lg sm:text-xl group-hover:text-[var(--color-primary)] transition-colors duration-300">
                        {pkg.nameKey ? tMain(`SalonDetails.packages.${pkg.nameKey}`) : pkg.name}
                    </h4>
                    {pkg.popular && (
                        <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-full">
                            <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                            <span className="text-yellow-500 text-xs font-semibold">{t('topRated')}</span>
                        </div>
                    )}
                </div> 
                {/* Services Included */}
                <div className="mb-4">
                    <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{t('servicesIncluded')}</p>
                    <div className="flex flex-wrap gap-2">
                        {pkg.servicesKeys ? pkg.servicesKeys.map((serviceKey, index) => (
                            <span key={index} className="bg-white/5 text-white/80 text-xs xs:text-sm px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 group-hover:border-[var(--color-primary)]/30 transition-colors">
                                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                                {tMain(`SalonDetails.packageServices.${serviceKey}`)}
                            </span>
                        )) : pkg.services.map((service, index) => (
                            <span key={index} className="bg-white/5 text-white/80 text-xs xs:text-sm px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5 group-hover:border-[var(--color-primary)]/30 transition-colors" >
                                <CheckCircle className="w-3.5 h-3.5 text-green-500"/>
                                {service}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-5"></div>

                {/* Price & Action */}
                <div className="flex items-center justify-between gap-2">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <span className="text-white/40 text-sm line-through">${pkg.originalPrice}</span>
                            <span className="bg-green-500/20 text-green-400 text-xs font-semibold px-2 py-0.5 rounded-full">
                                {t('save')} ${pkg.originalPrice - pkg.price}
                            </span>
                        </div>
                        <div className="flex items-baseline gap-1">
                            <span className="text-white/50 text-sm">{t('from')}</span>
                            <span className="text-[var(--color-primary)] font-semibold sm:font-bold text-xl sm:text-2xl">${pkg.price}</span>
                        </div>
                    </div>
                    <ButtonSecondary
                        icon={ChevronRight}
                        onClick={() => onBookNow(pkg)}
                    >
                        {t('bookNow')}
                    </ButtonSecondary>
                </div>
            </div>

            {/* Card Border Glow on Hover */}
            <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none border ${
                pkg.popular ? 'border-[var(--color-primary)]' : 'border-[var(--color-primary)]/50'
            }`}></div>
 
        </div>
    </div>
);

// Stylist Card
const StylistCard = ({ stylist, onViewProfile, t, tMain }) => (
    <div className="group bg-[#12121f] rounded-2xl p-5 border border-white/10 hover:border-[var(--color-primary)]/50 transition-all duration-300 hover:shadow-lg">
        {/* RTL: -right-1 → -end-1 */}
        <div className="relative w-24 h-24 mx-auto mb-4">
            <img src={stylist.image} alt={stylist.nameKey ? tMain(`SalonDetails.stylists.${stylist.nameKey}.name`) : stylist.name} className="w-full h-full rounded-full object-cover ring-4 ring-white/10 group-hover:ring-[var(--color-primary)]/50 transition-all" />
            <div className="absolute -bottom-1 -end-1 bg-green-500 w-5 h-5 rounded-full border-2 border-[#12121f] flex items-center justify-center">
                <CheckCircle className="w-3 h-3 text-white" />
            </div>
        </div>
        <div className="text-center">
            <h4 className="font-semibold text-lg mb-1">{stylist.nameKey ? tMain(`SalonDetails.stylists.${stylist.nameKey}.name`) : stylist.name}</h4>
            <p className="text-[var(--color-primary)] text-sm mb-2">{stylist.roleKey ? tMain(`SalonDetails.stylists.${stylist.roleKey}.role`) : stylist.role}</p>
            <p className="text-white/50 text-xs mb-3">{stylist.experience} {t('experienceSuffix')}</p>
            <div className="flex items-center justify-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="font-medium">{stylist.rating}</span>
                </div>
                <span className="text-white/30">|</span>
                <span className="text-white/50 text-sm">{stylist.reviews} {t('reviewsCount')}</span>
            </div>
            <div className="flex flex-wrap justify-center gap-2 mb-4">
                {stylist.specialtiesKeys ? stylist.specialtiesKeys.map((specialtyKey, index) => (
                    <span key={index} className="bg-white/5 text-white/60 text-xs px-2 py-1 rounded-full">
                        {tMain(`SalonDetails.specialties.${specialtyKey}`)}
                    </span>
                )) : stylist.specialties.map((specialty, index) => (
                    <span key={index} className="bg-white/5 text-white/60 text-xs px-2 py-1 rounded-full">
                        {specialty}
                    </span>
                ))}
            </div>
            <Button className="w-full" onClick={() => onViewProfile(stylist)}>
                {t('viewProfile')}
            </Button>
        </div>
    </div>
);

// Award Card
const AwardCard = ({ award, t }) => (
    <div className="bg-gradient-to-br from-[var(--color-primary)]/10 to-transparent rounded-2xl p-4 sm:p-5 border border-white/20">
        <div className="flex flex-col sm:flex-row items-start gap-3">
            <div className="w-10 h-10 sm:w-14 sm:h-14 bg-[#00010D] rounded-md sm:rounded-xl border border-white/10 flex items-center justify-center flex-shrink-0">
                <Award className="w-5 h-5 sm:w-7 sm:h-7 text-[var(--color-primary)]" />
            </div>
            <div className="flex-1 w-full">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h5 className="font-medium">{t(`SalonDetails.awards.award${award.id}.title`)}</h5>
                    <span className="bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-medium px-2 py-1 rounded-full">{award.year}</span>
                </div>
                <p className="text-[var(--color-primary)] text-sm mb-2">{t(`SalonDetails.awards.award${award.id}.organization`)}</p>
            </div>
        </div>
        <p className="pt-2 text-white/50 text-sm leading-relaxed">{t(`SalonDetails.awards.award${award.id}.description`)}</p>
    </div>
);

// Review Card
const ReviewCard = ({ review, t }) => (
    <div className="bg-white/5 rounded-2xl p-4 sm:p-5 border border-white/10">
        <div className="flex flex-col sm:flex-row items-start gap-3">
            <img src={review.avatar} alt={review.nameKey ? t(`SalonDetails.reviews.${review.nameKey}.name`) : review.name} className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1 w-full">
                <div className="flex items-center justify-between gap-2 mb-2">
                    <h5 className="font-medium">{review.nameKey ? t(`SalonDetails.reviews.${review.nameKey}.name`) : review.name}</h5>
                    <span className="text-white/40 text-xs">{review.date}</span>
                </div>
                <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, index) => (
                        <Star
                            key={index}
                            className={`w-4 h-4 ${index < review.rating ? 'text-yellow-500 fill-yellow-500' : 'text-white/20'}`}
                        />
                    ))}
                </div>
                <p className="text-white/70 text-sm leading-relaxed">{review.commentKey ? t(`SalonDetails.reviews.${review.commentKey}.comment`) : review.comment}</p>
            </div>
        </div>
    </div>
);
// ============================= //
        // Main Component //
// ============================= //
const SalonDetails = () => {

    const navigate = useNavigate();
    const { t } = useTranslation('SalonDetails');
    const [activeTab, setActiveTab] = useState('about');
    const [isFavorite, setIsFavorite] = useState(false);
    const salon = SALON_DATA;

    // Tabs with translations
    const TABS = [
        { id: 'about', label: t('SalonDetails.tabs.about'), icon: Users },
        { id: 'service', label: t('SalonDetails.tabs.service'), icon: Scissors },
        { id: 'package', label: t('SalonDetails.tabs.package'), icon: Sparkles },
        { id: 'stylist', label: t('SalonDetails.tabs.stylist'), icon: Users },
        { id: 'gallery', label: t('SalonDetails.tabs.gallery'), icon: Camera },
        { id: 'review', label: t('SalonDetails.tabs.review'), icon: Star },
    ];

    // Lightbox State
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    // Stylist Modal State
    const [isStylistModalOpen, setIsStylistModalOpen] = useState(false);
    const [selectedStylist, setSelectedStylist] = useState(null);

    // Review Modal State
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

    // Handle Book Now - Navigate to Booking Page
    const handleBookNow = (item) => { 
        const isPackage = item.hasOwnProperty('originalPrice'); 
        navigate('/booking', { 
            state: { 
                selectedService: isPackage ? null : item,
                selectedPackage: isPackage ? item : null,
                salonId: salon.id,
                salonName: salon.name,
                salonAddress: salon.address
            } 
        });
    };

    // Stylist Modal Handler
    const openStylistModal = (stylist) => {
        setSelectedStylist(stylist);
        setIsStylistModalOpen(true);
    };

    const closeStylistModal = () => {
        setIsStylistModalOpen(false);
        setSelectedStylist(null);
    };

    // Lightbox Handlers
    const openLightbox = (index) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
    };

    const goToPrev = () => {
        setLightboxIndex((prev) => (prev > 0 ? prev - 1 : prev));
    };

    const goToNext = (index) => {
        if (typeof index === 'number') {
            setLightboxIndex(index);
        } else {
            setLightboxIndex((prev) => (prev < salon.gallery.length - 1 ? prev + 1 : prev));
        }
    };

    const handleCall = () => {
        window.location.href = `tel:${salon.phone}`;
    };

    const handleMessage = () => {
        console.log('Open message');
    }; 

    const handleDirection = () => {
        window.open(`https://www.google.com/maps/dir/?api=1&destination=${salon.lat},${salon.lng}`, '_blank');
    };

    const handleShare = () => {
        if (navigator.share) {
            navigator.share({
                title: salon.name,
                text: `Check out ${salon.name} - ${salon.address}`,
                url: window.location.href,
            });
        } else {
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    // Review Submit Handler
    const handleReviewSubmit = (reviewData) => {
        console.log('Review submitted:', reviewData);
        alert(`Thank you for your ${reviewData.rating}-star review!`);
    };

    return (
        <div className="salon-details-page min-h-screen bg-[#0a0a0a]">
            {/* Hero Section */}
            <div className="relative">
                <CommonBanner  
                    rating={salon.rating}
                    isOpen={salon.isOpen}
                    isFavorite={isFavorite}
                    onFavoriteClick={setIsFavorite}
                    height="h-[350px] sm:h-[400px] lg:h-[450px]"
                /> 
                {/* Gradient Overlay */}
                <div className="absolute bottom-0 start-0 end-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto -mt-20 ">
                <div className="relative z-10 primary-bottom-padding">
                    {/* Salon Info Card */}
                    <div className="bg-[#12121f] rounded-3xl border border-white/10 p-4 lg:p-8 mb-4 sm:mb-8 shadow-2xl">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:gap-6">
                            {/* Left - Info */}
                            <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h1 className="text-xl sm:text-2xl lg:text-4xl font-medium mb-1">{t('SalonDetails.salon.name')}</h1>
                                        <p className="text-[var(--color-primary)] font-medium">{t('SalonDetails.salon.tagline')}</p>
                                    </div>
                                </div> 
                                <div className="flex flex-wrap items-center gap-4 mt-4 mb-6">
                                    <div className="flex items-center gap-1.5 text-white/70">
                                        <MapPin className="w-4 h-4 text-[var(--color-primary)]" />
                                        <span className="text-sm">{salon.address}</span>
                                    </div>
                                    <span className="text-white/20">|</span>
                                    <div className="flex items-center gap-1.5 text-white/70">
                                        <Navigation className="w-4 h-4 text-[var(--color-primary)]" />
                                        <span className="text-sm">{salon.distance}</span>
                                    </div>
                                </div>  
                                {/* Highlights */}
                                <div className="flex flex-wrap gap-3">
                                    {salon.highlights.map((item, index) => {
                                        const Icon = item.icon;
                                        return (
                                            <div key={index} className="flex items-center gap-2 bg-white/5 px-3 py-2 rounded-full">
                                                <Icon className="w-4 h-4 text-[var(--color-primary)]" />
                                                <span className="text-white/70 text-sm">{t(`SalonDetails.highlights.${item.key}`)}</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Right - Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-white/5 rounded-2xl lg:bg-transparent lg:p-0">
                                <StatsCard
                                    icon={Star}
                                    value={salon.rating}
                                    label={t('SalonDetails.stats.rating')}
                                    color="bg-yellow-500/20 text-yellow-500"
                                />
                                <StatsCard
                                    icon={Users}
                                    value={`${salon.reviewCount}+`}
                                    label={t('SalonDetails.stats.reviews')}
                                    color="bg-blue-500/20 text-blue-500"
                                />
                                <StatsCard
                                    icon={Calendar}
                                    value={`${salon.totalBookings}+`}
                                    label={t('SalonDetails.stats.bookings')}
                                    color="bg-green-500/20 text-green-500"
                                />
                                <StatsCard
                                    icon={Award}
                                    value={salon.experience}
                                    label={t('SalonDetails.stats.experience')}
                                    color="bg-purple-500/20 text-purple-500"
                                />
                            </div>
                        </div>
                        {/* Quick Actions */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 mt-5 sm:pt-4 sm:pt-6 border-t border-white/10">
                            <CallButton icon={Phone} label={t('SalonDetails.quickActions.callNow')} phone={salon.phone} />
                            <QuickActionButton icon={MessageCircle} label={t('SalonDetails.quickActions.message')} onClick={() => navigate('/messages')} />
                            <QuickActionButton icon={Navigation} label={t('SalonDetails.quickActions.getDirections')} onClick={handleDirection} />
                            <QuickActionButton icon={Share2} label={t('SalonDetails.quickActions.share')} onClick={handleShare} />
                        </div>
                    </div> 
                    {/* Tabs Navigation */}
                    <div className="bg-[#12121f] rounded-2xl border border-white/10 p-2 mb-4 sm:mb-8">
                        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                            {TABS.map((tab) => {
                                const Icon = tab.icon;
                                return (
                                    <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 flex-1 justify-center ${
                                            activeTab === tab.id
                                                ? 'bg-[var(--color-primary)] text-black'
                                                : 'text-white/60 hover:hover:bg-white/5'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4" />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div> 
                    {/* Tab Content */}
                    <div className="tab-content">
                        {/* About Tab */}
                        {activeTab === 'about' && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 xl:gap-5">
                                {/* Main Content */}
                                <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                                    {/* Description */}
                                    <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
                                        <h3 className="font-semibold">{t('SalonDetails.sections.aboutUs')}</h3>
                                        <p className="mt-2 text-sm sm:text-base text-white/70 leading-relaxed">{t('SalonDetails.salon.description')}</p>
                                    </div>
                                    {/* Awards */}
                                    <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
                                        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
                                            <h3 className="font-semibold flex-1">{t('SalonDetails.sections.awardsRecognition')}</h3>
                                            <span className="bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs sm:text-sm px-3 py-1 rounded-full">{salon.awards.length} {t('SalonDetails.ui.awards')}</span>
                                        </div>
                                        <div className="space-y-4">
                                            {salon.awards.map((award) => (
                                                <AwardCard key={award.id} award={award} t={t} />
                                            ))}
                                        </div>
                                    </div>
                                    {/* Reviews */}
                                    <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
                                        <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
                                            <h3 className="font-semibold">{t('SalonDetails.sections.customerReviews')}</h3>
                                            <button className="text-[var(--color-primary)] text-sm font-medium hover:underline flex items-center gap-1"> 
                                                {t('SalonDetails.ui.viewAll')} <ChevronRight className="w-4 h-4 rtl:-scale-x-100" />
                                            </button>
                                        </div>
                                        <div className="space-y-4">
                                            {salon.reviews.map((review) => (
                                                <ReviewCard key={review.id} review={review} t={t} />
                                            ))}
                                        </div>
                                    </div>
                                </div> 
                                {/* Sidebar */}
                                <div className="space-y-4 sm:space-y-6">
                                    {/* Working Hours */}
                                    <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
                                        <div className="flex items-center gap-3 mb-4 sm:mb-6">
                                            <div className="w-10 h-10 bg-[var(--color-primary)]/20 rounded-xl flex items-center justify-center">
                                                <Clock className="w-5 h-5 text-[var(--color-primary)]" />
                                            </div>
                                            <h3 className="font-bold text-lg">{t('SalonDetails.sections.workingHours')}</h3>
                                        </div>
                                        <div className="space-y-3">
                                            {salon.workingHours.map((schedule, index) => (
                                                <div
                                                    key={index}
                                                    className={`flex items-center justify-between py-2.5 px-3 gap-2 rounded-lg ${
                                                        schedule.isClosed ? 'bg-red-500/10' : 'bg-white/5'
                                                    }`}
                                                >
                                                    {/* <span className="text-white/70 text-sm">{t(`SalonDetails.days.${schedule.dayKey}`)}</span> */}
                                                    <span className={`text-sm font-medium ${ schedule.isClosed ? 'text-red-400' : 'text-white' }`}>
                                                        {schedule.timeKey ? t(`SalonDetails.days.${schedule.timeKey}`) : schedule.time}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    {/* Contact Info */}
                                    <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
                                        <h3 className="font-bold text-md sm:text-lg mb-4">{t('SalonDetails.sections.contactInfo')}</h3>
                                        <div className="space-y-3 sm:space-y-4">
                                            <a href="tel:+1234567890" className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)] transition-colors" >
                                                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                                                    <Phone className="w-5 h-5" />
                                                </div>
                                                <span className="text-sm sm:text-base">{salon.phone}</span>
                                            </a>
                                            <a href={`mailto:${salon.email}`} className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)] transition-colors">
                                                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                                                    <MessageCircle className="w-5 h-5" />
                                                </div>
                                                <span>{salon.email}</span>
                                            </a>
                                            <a href={`https://${salon.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)] transition-colors">
                                                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                                                    <ExternalLink className="w-5 h-5" />
                                                </div>
                                                <span>{salon.website}</span>
                                            </a>
                                        </div>
                                    </div>  
                                    {/* Location Map */}
                                    <div className="bg-[#12121f] rounded-2xl border border-white/10 overflow-hidden mb-5">
                                        <div className="h-48 relative">
                                            <iframe
                                                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d${salon.lng}!3d${salon.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLocation!5e0!3m2!1sen!2sus!4v1699000000000`}
                                                width="100%" height="100%" style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                                                allowFullScreen="" loading="lazy" title="Location Map"
                                            />
                                        </div>
                                        <div className="p-3 sm:p-4">
                                            <Button
                                                onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${salon.lat},${salon.lng}`, '_blank')}
                                                className="w-full bg-[var(--color-primary)] text-black font-semibold py-3 rounded-xl hover:bg-[var(--color-primary-hover-bg)] transition-colors flex items-center justify-center gap-2"
                                            >
                                                <Navigation className="w-5 h-5" />
                                                {t('SalonDetails.quickActions.getDirections')}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )} 
                        {/* Service Tab - Redesigned with 3D Effects */}
                        {activeTab === 'service' && (
                            <div>
                                {/* Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
                                    <div>
                                        <h2 className="font-semibold mb-2">{t('SalonDetails.sections.ourServices')}</h2>
                                        <p className="text-sm sm:text-base text-white/50">{t('SalonDetails.ui.professionalGrooming')}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-2 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium border border-[var(--color-primary)]/20">
                                            {salon.services.length} {t('SalonDetails.ui.servicesAvailable')}
                                        </span>
                                    </div>
                                </div> 
                                {/* Services Grid */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-6">
                                    {salon.services.map((service, index) => (
                                        <div
                                            key={service.id}
                                            className="animate-fadeInUp"
                                            style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                                        >
                                            <ServiceCard service={service} onBookNow={handleBookNow} t={(key) => t(`SalonDetails.ui.${key}`)} tMain={t} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {/* Package Tab */}
                        {activeTab === 'package' && (
                            <div>
                                {/* Header */}
                                <div className="flex flex-wrap flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 sm:mb-8">
                                    <div>
                                        <h2 className="font-semibold mb-2">{t('SalonDetails.sections.specialPackages')}</h2>
                                        <p className="text-sm sm:text-base text-white/50">{t('SalonDetails.ui.saveMore')}</p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="bg-green-500/10 text-green-400 px-3 py-2 rounded-full text-xs sm:text-sm font-medium border border-green-500/20 flex items-center gap-2">
                                            <Sparkles className="w-4 h-4" />
                                            {t('SalonDetails.ui.upTo25Off')}
                                        </span>
                                        <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-3 py-2 rounded-full text-xs sm:text-sm font-medium border border-[var(--color-primary)]/20">
                                            {salon.packages.length} {t('SalonDetails.ui.packages')}
                                        </span>
                                    </div>
                                </div> 
                                {/* Packages Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                                    {salon.packages.map((pkg, index) => (
                                        <div key={pkg.id} className="animate-fadeInUp" style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }} >
                                            <PackageCard pkg={pkg} onBookNow={handleBookNow} t={(key) => t(`SalonDetails.ui.${key}`)} tMain={t} />
                                        </div>
                                    ))}
                                </div>   
                                <div className="my-5 sm:mt-8 bg-gradient-to-r from-[var(--color-primary)]/10 via-[#12121f] to-[var(--color-primary)]/10 rounded-2xl border border-white/10 p-6 sm:p-8">
                                    <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                                        <div className="text-center sm:text-start">
                                            <h3 className="font-bold text-xl mb-2">{t('SalonDetails.ui.cantFind')}</h3>
                                            <p className="text-sm sm:text-base text-white/50">{t('SalonDetails.ui.createCustomDesc')}</p>
                                        </div>
                                        <ButtonSecondary 
                                            icon={Plus}
                                            onClick={() => console.log('Create custom package')}
                                            className="whitespace-nowrap"
                                        >
                                            {t('SalonDetails.ui.createCustomPackage')}
                                        </ButtonSecondary>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Stylist Tab */}
                        {activeTab === 'stylist' && (
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6">
                                    <div>
                                        <h2 className="font-semibold mb-2">{t('SalonDetails.sections.meetOurStylists')}</h2>
                                        <p className="text-sm sm:text-base text-white/50">{t('SalonDetails.ui.expertProfessionals')}</p>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6 pb-6">
                                    {salon.stylists.map((stylist) => (
                                        <StylistCard
                                            key={stylist.id}
                                            stylist={stylist}
                                            onViewProfile={openStylistModal}
                                            t={(key) => t(`SalonDetails.ui.${key}`)}
                                            tMain={t}
                                        />
                                    ))}
                                </div>

                                {/* Stylist Modal */}
                                <StylistModal
                                    isOpen={isStylistModalOpen}
                                    onClose={closeStylistModal}
                                    stylist={selectedStylist}
                                />
                            </div>
                        )}

                        {/* Gallery Tab */}
                        {activeTab === 'gallery' && (
                            <div>
                                <div className="flex items-center justify-between gap-2 mb-6">
                                    <div>
                                        <h2 className="font-semibold mb-2">{t('SalonDetails.sections.photoGallery')}</h2>
                                        <p className="text-sm sm:text-base text-white/50">{t('SalonDetails.ui.takeLook')}</p>
                                    </div>
                                    <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-nowrap px-3 py-2 rounded-full text-xs sm:text-sm font-medium border border-[var(--color-primary)]/20">
                                        {salon.gallery.length} {t('SalonDetails.ui.photos')}
                                    </span>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 pb-6">
                                    {salon.gallery.map((image, index) => (
                                        <div
                                            key={index}
                                            className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
                                            onClick={() => openLightbox(index)}
                                        >
                                            <img src={image} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            {/* Hover Overlay */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center">
                                                    <div
                                                        className="w-12 h-12 sm:w-14 sm:h-14 backdrop-blur-sm rounded-full flex items-center justify-center mb-2 transition-all duration-300 border border-white/20"
                                                        style={{ backgroundColor: 'var(--color-primary)' }}
                                                    >
                                                    <ZoomIn className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: 'var(--color-primary-default-text)' }} />
                                                </div>
                                                <span className="text-white text-sm font-medium">{t('SalonDetails.ui.viewImage')}</span>
                                            </div> 
                                            <div className="absolute top-3 start-3 bg-black/60 backdrop-blur-sm p-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                <span className="text-xs p-2 font-medium">{index + 1}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        
                        {/* Review Tab */} 
                        {activeTab === 'review' && (
                            <div>
                                {/* Header */}
                                <div className="flex items-center justify-between gap-4 mb-6">
                                    <div className="flex items-center gap-3">
                                        <h2 className="font-semibold">{t('SalonDetails.tabs.review')}</h2>
                                        <span className="bg-white/10 px-3 py-1 rounded-full text-sm font-medium">
                                            ({salon.reviews.length})
                                        </span>
                                    </div>
                                    <button onClick={() => setIsReviewModalOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 border border-white/30 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-black">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M12 20h9" />
                                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                        </svg>
                                        {t('SalonDetails.ui.add')}
                                    </button>
                                </div> 
                                {/* Reviews Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                    {salon.reviews.map((review, index) => (
                                        <div
                                            key={review.id}
                                            className="animate-fadeInUp"
                                            style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                                        >
                                            <ReviewCardNew review={review} t={t} />
                                        </div>
                                    ))}
                                </div> 
                                {/* Review Modal */}
                                <ReviewModal isOpen={isReviewModalOpen} onClose={() => setIsReviewModalOpen(false)} onSubmit={handleReviewSubmit} />
                            </div>
                        )} 
                        
                        {/* Lightbox */}
                        <Lightbox
                            images={salon.gallery}
                            currentIndex={lightboxIndex}
                            isOpen={lightboxOpen}
                            onClose={closeLightbox}
                            onPrev={goToPrev}
                            onNext={goToNext}
                            setCurrentIndex={setLightboxIndex}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SalonDetails;
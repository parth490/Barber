// Components/StylistModal.jsx
import React, { useEffect , useState} from 'react';
import { createPortal } from 'react-dom';
import {
    X,
    Star,
    Clock,
    Award,
    Calendar,
    Phone,
    MessageCircle,
    MapPin,
    CheckCircle,
    Scissors,
    Users
} from 'lucide-react';
import Button from './Common/Button'; 
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const StylistModal = ({ isOpen, onClose, stylist }) => {
    const { t } = useTranslation('StylistModal'); 
    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);
    // ==== Identity Uddhyan DO ==== // 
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

    // Handle backdrop click
    const handleBackdropClick = (e) => {
        if (e.target === e.currentTarget) {
            onClose();
        }
    }; 
    
    if (!isOpen || !stylist) return null; 
    const modalContent = (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4" onClick={handleBackdropClick} >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"/> 
            {/* Modal */}
            <div className="relative w-full max-w-2xl bg-[var(--color-secondary)] overflow-hidden rounded-2xl shadow-2xl border border-white/10 animate-fadeIn">
                <div className="max-h-[90vh] overflow-y-auto scrollbar-modal modal-scrollbar scrollbar-hide">
                    {/* Close Button */}
                    <button onClick={onClose} className="absolute top-4 end-4 z-10 w-10 h-10 flex items-center justify-center text-white/50 hover:text-white rounded-full bg-black/30 hover:bg-black/50 transition-all duration-200">
                        <X className="w-5 h-5" />
                    </button> 
                    {/* Header Section with Image */}
                    <div className="relative">
                        {/* Background Gradient */}
                        <div className="h-28 sm:h-40" style={{ 
                                background: `linear-gradient(135deg, var(--color-primary) 0%, rgba(var(--color-primary-rgb), 0.3) 100%)` 
                            }}
                        /> 
                        {/* Profile Image */}
                        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2">
                            <div className="relative">
                                <img src={stylist.image} alt={stylist.name} className="w-28 h-28 sm:w-32 sm:h-32 rounded-full object-cover ring-4 ring-[#1a1a2e] shadow-xl"/>
                                {/* Online Status */}
                                <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 rounded-full border-4 border-[#1a1a2e] flex items-center justify-center">
                                    <CheckCircle className="w-3 h-3"/>
                                </div>
                            </div>
                        </div>
                    </div> 
                    {/* Content */} 
                    <div className="pt-20 pb-6 px-4 xs:px-6">
                        {/* Name & Role */}
                        <div className="text-center mb-6">
                            <h2 className="text-xl xs:text-2xl font-semibold xs:font-bold mb-1">{stylist.name}{t('StylistModal.nameKey')}</h2>
                            <p className="text-[var(--color-primary)] font-medium">{stylist.role}{t('StylistModal.roleKey')}</p>
                        </div> 
                        {/* Stats Row */}
                        <div className="grid grid-cols-1 xs:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                    <Star className="min-w-5 h-5 text-yellow-500 fill-yellow-500" />
                                    <span className="text-xl font-bold">{stylist.rating}</span>
                                </div>
                                <p className="text-white/50 text-xs">{t('StylistModal.rating')}</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                    <Users className="min-w-5 h-5 text-blue-500" />
                                    <span className="text-xl font-bold ">{stylist.reviews}</span>
                                </div>
                                <p className="text-white/50 text-xs">{t('StylistModal.reviews')}</p>
                            </div>
                            <div className="bg-white/5 rounded-xl p-4 text-center border border-white/10">
                                <div className="flex items-center justify-center gap-1 mb-1">
                                    <Clock className="min-w-5 h-5 text-green-500" />
                                    <span className="text-xl font-bold ">{stylist.experience.split('')[0]}</span>
                                </div>
                                <p className="text-white/50 text-xs">{t('StylistModal.yearsExp')}</p>
                            </div>
                        </div> 
                        {/* About Section */}
                        <div className="mb-4 sm:mb-6">
                            <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-3">{t('StylistModal.about')}</h3>
                            <p className="text-white/70 text-sm leading-relaxed">
                                {stylist.name} {t('StylistModal.aboutDescription', { role: stylist.role.toLowerCase(), experience: stylist.experience })}
                            </p>
                        </div> 
                        {/* Specialties */}
                        <div className="mb-4 sm:mb-6">
                            <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-3">{t('StylistModal.specialties')}</h3>
                            <div className="flex flex-wrap gap-2">
                                {stylist.specialties.map((specialty, index) => (
                                    <span key={index} className="flex items-center gap-2 bg-[var(--color-primary)]/10 text-[var(--color-primary)] px-4 py-2 rounded-full text-sm font-medium border border-[var(--color-primary)]/20" >
                                        <Scissors className="w-4 h-4" />
                                        {specialty}
                                    </span>
                                ))}
                            </div>
                        </div> 
                        {/* Working Hours */}
                        <div className="mb-4 sm:mb-6">
                            <h3 className="ext-sm font-semiboldt text-white/40 uppercase tracking-wider mb-3">{t('StylistModal.availability')}</h3>
                            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">{t('StylistModal.workingDays')}</p>
                                    <p className="text-white font-medium text-sm">{t('StylistModal.workingDaysValue')}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3 border border-white/10">
                                    <p className="text-white/50 text-xs mb-1">{t('StylistModal.workingHours')}</p>
                                    <p className="text-white font-medium text-sm">{t('StylistModal.workingHoursValue')}</p>
                                </div>
                            </div>
                        </div> 
                        {/* Recent Reviews */}
                        <div className="mb-4 sm:mb-6">
                            <h3 className="text-sm font-semibold text-white/40 uppercase tracking-wider mb-3">{t('StylistModal.recentReviews')}</h3>
                            <div className="space-y-3">
                                {[1, 2].map((_, index) => (
                                    <div key={index} className="bg-white/5 rounded-xl p-4 border border-white/10 gap-2">
                                        <div className="flex items-start flex-col xs:flex-row gap-3">
                                            <img src={`/assets/images/chat-avatar-${index + 1}.png`} alt="Reviewer" className="w-10 h-10 rounded-full object-cover"/>
                                            <div className="flex-1">
                                                <div className="flex items-center justify-between mb-1">
                                                    <h5 className="font-medium text-sm">{t('StylistModal.happyCustomer')}</h5>
                                                    <div className="flex items-center gap-0.5">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                                        ))}
                                                    </div>
                                                </div>
                                                <p className="text-white/60 text-xs leading-relaxed">
                                                    {t('StylistModal.reviewComment', { name: stylist.name })}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div> 
                        {/* Action Buttons */}
                        <div className="flex gap-3">
                            <Link to="/booking" className="flex-1">
                                <Button className="w-full">
                                    <Calendar className="w-4 h-4" />
                                    {t('StylistModal.bookNow')}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export default StylistModal;
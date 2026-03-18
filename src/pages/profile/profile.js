import React, { useState, useEffect } from 'react';
import {
    User, Calendar, Star, Settings, Bell, CreditCard, Gift,
    LogOut, Heart, History, Clock, Plus, Scissors, Crown,
    Edit3, MapPin, Phone, Mail,
    Sparkles,
    Globe,
    DollarSign,
    Moon,
    Info,
    Shield,
    FileText,
    X,
    Camera
} from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ProfilePage = () => {
    const { t } = useTranslation('Profile');
 
    const getTabFromURL = () => {
        const path = window.location.pathname;
        const parts = path.split('/');
        const tabIndex = parts.indexOf('profile') + 1;
        const tab = parts[tabIndex];
        const validTabs = ['bookings', 'favorites', 'history', 'rewards', 'notifications', 'settings'];
        return validTabs.includes(tab) ? tab : 'bookings';
    };

    const [activeSection, setActiveSection] = useState(getTabFromURL());
    const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
    const [focusedField, setFocusedField] = useState(null);
    const [avatarPreview, setAvatarPreview] = useState(null); 

    // Handle avatar image upload
    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert(t('Profile.editProfileModal.imageTypeError'));
                return;
            }
            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert(t('Profile.editProfileModal.imageSizeError'));
                return;
            }
            // Create preview URL
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatarPreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // User data state for editing //
    const [user, setUser] = useState({
        name: 'James Anderson',
        phone: '+1 555 123 4567',
        email: 'james.anderson@email.com',
        avatar: '/assets/images/user-avatar.png',
        tier: 'Gold',
        points: 1420,
        visits: 47,
        memberSince: 'Mar 2023',
        preferredStylist: 'John Smith'
    });

    // Form data for editing 
    const [formData, setFormData] = useState({
        name: user.name,
        phone: user.phone,
        email: user.email
    });

    // Handle form input change  
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
 
    // Handle form submit
    const handleSaveProfile = (e) => {
        e.preventDefault();
        setUser(prev => ({
            ...prev,
            name: formData.name,
            phone: formData.phone,
            email: formData.email
        }));
        setIsEditProfileOpen(false);
    };

    // Open edit modal and sync form data
    const openEditProfile = () => {
        setFormData({
            name: user.name,
            phone: user.phone,
            email: user.email
        });
        setIsEditProfileOpen(true);
    };

    // Handle tab change and update URL
    const handleTabChange = (tabId) => {
        setActiveSection(tabId);
        window.history.pushState({}, '', `/profile/${tabId}`);
    };

    // Listen for browser back/forward buttons
    useEffect(() => {
        const handlePopState = () => {
            setActiveSection(getTabFromURL());
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    // Close modal on Escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                setIsEditProfileOpen(false);
            }
        };
        if (isEditProfileOpen) {
            document.addEventListener('keydown', handleEscape);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEscape);
            document.body.style.overflow = 'unset';
        };
    }, [isEditProfileOpen]);

    const bookings = [
        { id: 1, service: 'Haircut & Beard', serviceKey: 'service1', stylist: 'John Smith', stylistKey: 'stylist1', image: '/assets/images/package-2.png', date: 'Jan 28', time: '10:00 AM' },
        { id: 2, service: 'Hair Color', serviceKey: 'service2', stylist: 'Sarah Johnson', stylistKey: 'stylist2', image: '/assets/images/men-services-2.png', date: 'Feb 5', time: '2:30 PM' },
        { id: 3, service: 'Premium Package', serviceKey: 'service3', stylist: 'Mike Wilson', stylistKey: 'stylist3', image: '/assets/images/package-6.png', date: 'Feb 12', time: '11:00 AM' },
        { id: 4, service: 'Beard Styling', serviceKey: 'service4', stylist: 'John Smith', stylistKey: 'stylist1', image: '/assets/images/salon-2.png', date: 'Feb 20', time: '3:00 PM' },
    ];

    const favorites = [
        { id: 1, name: 'Premium Haircut', nameKey: 'name1', image: '/assets/images//package-5.png', price: 35, rating: 4.9 },
        { id: 2, name: 'Beard Trim', nameKey: 'name2', image: '/assets/images/men-services-6.png', price: 15, rating: 4.8 },
        { id: 3, name: 'Hair Spa', nameKey: 'name3', image: '/assets/images/notification-6.png', price: 60, rating: 4.9 },
        { id: 4, name: 'Hair Color', nameKey: 'name4', image: '/assets/images/men-services-4.png', price: 50, rating: 4.7 },
    ];

    // -- // Classic Pro Premium Haircut // -- //

    const historyItems = [
        { id: 1, service: 'Classic Haircut', serviceKey: 'service1', image: '/assets/images/men-services-1.png', date: 'Jan 15', price: 35 },
        { id: 2, service: 'Beard Trim', serviceKey: 'service2', image: '/assets/images/men-hair-6.png', date: 'Jan 2', price: 25 },
        { id: 3, service: 'Premium Package', serviceKey: 'service3', image: '/assets/images/female-services-3.png', date: 'Dec 20', price: 99 },
        { id: 4, service: 'Hair Spa', serviceKey: 'service4', image: '/assets/images/female-services-5.png', date: 'Dec 5', price: 60 },
    ];

    const rewards = [
        { id: 1, title: 'Free Beard Trim', titleKey: 'title1', points: 500, image: '/assets/images/men-services-4.png' },
        { id: 2, title: '20% Off Haircut', titleKey: 'title2', points: 800, image: '/assets/images/men-services-6.png' },
        { id: 3, title: 'Free Hair Spa', titleKey: 'title3', points: 1200, image: '/assets/images/local-service-2.png' },
    ];

    const menuItems = [
        { id: 'bookings', icon: Calendar, label: t('Profile.menuItems.bookings') },
        { id: 'favorites', icon: Heart, label: t('Profile.menuItems.favorites') },
        { id: 'history', icon: History, label: t('Profile.menuItems.history') },
        { id: 'rewards', icon: Gift, label: t('Profile.menuItems.rewards') },
        { id: 'notifications', icon: Bell, label: t('Profile.menuItems.notifications') },
        { id: 'settings', icon: Settings, label: t('Profile.menuItems.settings') },
    ];

    const renderContent = () => {
        switch(activeSection) {
            case 'bookings':
                return (
                    // Tab Content // 
                    <div className="bookings-tab">
                        <div className="mb-3 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-semibold mb-2">{t('Profile.bookings.title')}</h2>
                            <p className="text-white/50 text-sm">{t('Profile.bookings.subtitle')}</p>
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {bookings.map((booking) => (
                                <div key={booking.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
                                    <div className="aspect-[4/3] bg-white/5">
                                        <img src={booking.image}
                                            alt={booking.serviceKey ? t(`Profile.bookingsData.${booking.serviceKey}`) : booking.service}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${booking.service}&background=1a1a1a&color=d4a853&size=200`; }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    </div>
                                    <div className="absolute bottom-0 start-0 end-0 p-3">
                                        <h3 className="font-semibold text-sm mb-1">
                                            {booking.serviceKey ? t(`Profile.bookingsData.${booking.serviceKey}`) : booking.service}
                                        </h3>
                                        <p className="text-[var(--color-primary)] text-xs">{booking.date} • {booking.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ); 
            case 'favorites':
                return (
                    <div className="favorites-tab">
                        <div className="mb-3 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-semibold mb-2">{t('Profile.favorites.title')}</h2>
                            <p className="text-white/50 text-sm">{t('Profile.favorites.subtitle')}</p>
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {favorites.map((item) => (
                                <div key={item.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
                                    <div className="aspect-[4/3] bg-white/5">
                                        <img src={item.image}
                                            alt={item.nameKey ? t(`Profile.favoritesData.${item.nameKey}`) : item.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                e.target.src = `https://ui-avatars.com/api/?name=${item.name}&background=1a1a1a&color=d4a853&size=200`;
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                        <button className="absolute top-2 end-2 p-1.5 bg-black/50 rounded-full">
                                            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                                        </button>
                                    </div>
                                    <div className="absolute bottom-0 start-0 end-0 p-3">
                                        <h3 className="font-semibold text-sm mb-1">
                                            {item.nameKey ? t(`Profile.favoritesData.${item.nameKey}`) : item.name}
                                        </h3>
                                        <p className="text-[var(--color-primary)] text-xs">${item.price} • ⭐ {item.rating}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            case 'history':
                return (
                    <div className="history-tab">
                        <div className="mb-3 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-semibold mb-1">{t('Profile.history.title')}</h2>
                            <p className="text-white/50 text-sm">{t('Profile.history.subtitle')}</p>
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {historyItems.map((item) => (
                                <div key={item.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
                                    <div className="aspect-[4/3] bg-white/5">
                                        <img src={item.image} alt={item.serviceKey ? t(`Profile.historyData.${item.serviceKey}`) : item.service} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={(e) => { e.target.src = `https://ui-avatars.com/api/?name=${item.service}&background=1a1a1a&color=d4a853&size=200`; }} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    </div>
                                    <div className="absolute bottom-0 start-0 end-0 p-3">
                                        <h3 className="font-semibold text-sm mb-1">
                                            {item.serviceKey ? t(`Profile.historyData.${item.serviceKey}`) : item.service}
                                        </h3>
                                        <p className="text-[var(--color-primary)] text-xs">{item.date} • ${item.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
 
            case 'rewards':
                return (
                    <div className="rewards-tab">
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-6">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-semibold mb-1">{t('Profile.rewards.title')}</h2>
                                <p className="text-white/50 text-sm">{t('Profile.rewards.subtitle')}</p>
                            </div>
                            <div className="px-2 py-2 bg-[var(--color-primary)]/10 rounded-xl border border-[var(--color-primary)]/30">
                                <span className="text-xs sm:text-sm text-[var(--color-primary)] font-bold">{user.points} {t('Profile.points')}</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {rewards.map((reward) => (
                                <div key={reward.id} className="group relative rounded-xl overflow-hidden cursor-pointer">
                                    <div className="aspect-[4/3] bg-white/5">
                                        <img
                                            src={reward.image}
                                            alt={reward.titleKey ? t(`Profile.rewardsData.${reward.titleKey}`) : reward.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                            onError={(e) => {
                                                e.target.src = `https://ui-avatars.com/api/?name=${reward.title}&background=1a1a1a&color=d4a853&size=200`;
                                            }}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                                    </div>
                                    <div className="absolute bottom-0 start-0 end-0 p-3">
                                        <h3 className="font-semibold text-sm mb-1">
                                            {reward.titleKey ? t(`Profile.rewardsData.${reward.titleKey}`) : reward.title}
                                        </h3>
                                        <p className="text-[var(--color-primary)] text-xs">{reward.points} {t('Profile.points')}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ); 
   
            case 'notifications':
                return (
                    <div className="notification-tab">
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-6">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-semibold mb-1">{t('Profile.notifications.title')}</h2>
                                <p className="text-white/50 text-sm">{t('Profile.notifications.subtitle')}</p>
                            </div>
                            <button className="text-xs sm:text-sm text-[var(--color-primary)] hover:underline">
                                {t('Profile.notifications.markAllRead')}
                            </button>
                        </div>
                        <div className="space-y-3">
                            {[
                                {
                                    id: 1,
                                    icon: Calendar,
                                    titleKey: 'bookingConfirmed',
                                    descKey: 'bookingConfirmedDesc',
                                    time: `2 ${t('Profile.notifications.hoursAgo')}`,
                                    isRead: false,
                                    type: 'booking'
                                },
                                {
                                    id: 2,
                                    icon: Gift,
                                    titleKey: 'specialOffer',
                                    descKey: 'specialOfferDesc',
                                    time: `5 ${t('Profile.notifications.hoursAgo')}`,
                                    isRead: false,
                                    type: 'promo'
                                },
                                {
                                    id: 3,
                                    icon: Star,
                                    titleKey: 'rateVisit',
                                    descKey: 'rateVisitDesc',
                                    time: `1 ${t('Profile.notifications.dayAgo')}`,
                                    isRead: true,
                                    type: 'review'
                                },
                                {
                                    id: 4,
                                    icon: Bell,
                                    titleKey: 'reminder',
                                    descKey: 'reminderDesc',
                                    time: `1 ${t('Profile.notifications.dayAgo')}`,
                                    isRead: true, 
                                    // type: ''
                                    type: 'reminder'
                                },
                                {
                                    id: 5,
                                    icon: Sparkles,
                                    titleKey: 'newService',
                                    descKey: 'newServiceDesc',
                                    time: `2 ${t('Profile.notifications.daysAgo')}`,
                                    isRead: true,
                                    type: 'new'
                                },
                                {
                                    id: 6,
                                    icon: Crown,
                                    titleKey: 'pointsEarned',
                                    descKey: 'pointsEarnedDesc',
                                    time: `3 ${t('Profile.notifications.daysAgo')}`,
                                    isRead: true,
                                    type: 'reward'
                                },
                            ].map((item) => (
                                <div key={item.id} className={`relative overflow-hidden rounded-2xl p-4 border border-white/10 transition-all cursor-pointer hover:border-[var(--color-primary)]/30 `} >       
                                <div className="flex items-start gap-3 flex-col xs:flex-row">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 flex-shrink-0 ${
                                        item.type === 'booking' ? 'bg-green-500/20' :
                                        item.type === 'promo' ? 'bg-orange-500/20' :
                                        item.type === 'review' ? 'bg-yellow-500/20' :
                                        item.type === 'reminder' ? 'bg-blue-500/20' :
                                        item.type === 'new' ? 'bg-purple-500/20' :
                                        item.type === 'reward' ? 'bg-[var(--color-primary)]/20' :
                                        'bg-white/10'
                                    }`}>
                                    <item.icon className={`w-5 h-5 ${
                                        item.type === 'booking' ? 'text-green-400' :
                                        item.type === 'promo' ? 'text-orange-400' :
                                        item.type === 'review' ? 'text-yellow-400' :
                                        item.type === 'reminder' ? 'text-blue-400' :
                                        item.type === 'new' ? 'text-purple-400' :
                                        item.type === 'reward' ? 'text-[var(--color-primary)]' :
                                        'text-white/70'
                                    }`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-2">
                                            <h5 className={`font-semibold text-sm ${!item.isRead ? 'text-white' : 'text-white/80'}`}>
                                                {t(`Profile.notifications.types.${item.titleKey}`)}
                                            </h5>
                                            <span className="text-xs text-white/40 whitespace-nowrap">{item.time}</span>
                                        </div>
                                        <p className={`text-sm leading-relaxed ${!item.isRead ? 'text-white/70' : 'text-white/50'}`}>
                                            {t(`Profile.notifications.types.${item.descKey}`)}
                                        </p>
                                    </div>
                                </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ); 
            case 'settings':
                return (
                    <div className="setting-tab">
                        <div className="mb-4">
                            <h2 className="text-xl sm:text-2xl font-semibold mb-1">{t('Profile.settings.title')}</h2>
                            <p className="text-white/50 text-sm">{t('Profile.settings.subtitle')}</p>
                        </div>
                        {/* Settings Grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-4">
                            {[
                                { labelKey: 'language', valueKey: 'languageValue', icon: Globe },
                                { labelKey: 'currency', valueKey: 'currencyValue', icon: DollarSign },
                                { labelKey: 'version', value: '2.1.0', icon: Info },
                            ].map((item, i) => (
                                <div key={i} className="bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-3 border border-white/10 hover:border-[var(--color-primary)]/30 transition-all cursor-pointer group">
                                    <div className="w-10 h-10 bg-[var(--color-primary)]/10 rounded-xl flex items-center justify-center mb-3 border border-white/10 group-hover:bg-[var(--color-primary)]/20 transition-colors">
                                        <item.icon className="w-5 h-5 text-[var(--color-primary)]" />
                                    </div>
                                    <p className="text-white/50 text-xs mb-1">{t(`Profile.settings.${item.labelKey}`)}</p>
                                    <p className="font-semibold">{item.valueKey ? t(`Profile.settings.${item.valueKey}`) : item.value}</p>
                                </div>
                            ))}
                        </div> 
                        {/* Account Actions */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
                            <button className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/10 transition-all group">
                                <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center border border-white/10">
                                    <Shield className="w-6 h-6 text-blue-400" />
                                </div>
                                <div className="text-start">
                                    <h6 className="font-semibold mb-2">{t('Profile.settings.privacyPolicy')}</h6>
                                    <p className="text-sm text-white/50">{t('Profile.settings.privacyPolicyDesc')}</p>
                                </div>
                            </button>
                            <button className="flex items-center gap-3 bg-white/5 hover:bg-white/10 rounded-2xl p-3 sm:p-4 border border-white/10 transition-all group">
                                <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center border border-white/10">
                                    <FileText className="w-6 h-6 text-purple-400" />
                                </div>
                                <div className="text-start">
                                    <h6 className="font-semibold mb-2">{t('Profile.settings.termsOfService')}</h6>
                                    <p className="text-sm text-white/50">{t('Profile.settings.termsOfServiceDesc')}</p>
                                </div>
                            </button>
                        </div>  
                    </div>
                ); 
            default:
            return null;
        }
    };

    return (
        <section className="profile-section pt-16">
            <div className="container mx-auto py-8"> 
                <div className="flex flex-col lg:flex-row gap-4">
                    {/* Left Sidebar */}
                    <div className="lg:w-64 flex-shrink-0 space-y-5 "> 
                        {/* Profile Card */}
                        <div className="bg-[#111] rounded-2xl p-5 border border-white/10">
                            <div className="flex items-start justify-between mb-6 gap-2">
                                <div className="relative">
                                    <div className="w-14 h-14 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-black text-xl font-bold">
                                        {user.name.charAt(0)}
                                    </div> 
                                    <div className="absolute -bottom-1 -end-1 px-1.5 py-0.5 bg-gradient-to-r from-yellow-500 to-amber-600 rounded text-[8px] font-bold text-black">
                                        {user.tier}
                                    </div>
                                </div>
                                <button onClick={openEditProfile} className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--color-primary)] text-black text-xs font-semibold rounded-full hover:bg-[var(--color-primary)]/90 transition-colors" >
                                    {t('Profile.editProfile')}
                                    <Edit3 className="w-3 h-3"/>
                                </button>
                            </div>
                            <h5 className="font-semibold mb-1">{user.name}</h5>
                            <p className="text-white/50 text-sm">{user.phone}</p>
                        </div> 
                        {/* Menu */}
                        <div className="bg-[#111] rounded-2xl border border-white/10 overflow-hidden">
                            {/* Mobile: Horizontal Scrollable */}
                            <div className="lg:hidden flex overflow-x-auto scrollbar-hide">
                                {menuItems.map((item) => (
                                    <button 
                                        key={item.id}
                                        onClick={() => handleTabChange(item.id)}
                                        className={`flex items-center gap-2 px-4 py-3 whitespace-nowrap transition-colors ltr:border-r rtl:border-l border-white/5 last:border-0 ${
                                            activeSection === item.id 
                                                ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-b-2 border-b-[var(--color-primary)]' 
                                                : 'hover:bg-white/5 text-white/70'
                                        }`}
                                    >
                                        <item.icon className={`w-4 h-4 ${activeSection === item.id ? 'text-[var(--color-primary)]' : 'text-white/40'}`} />
                                        <span className="font-medium text-sm">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                            {/* Desktop: Vertical List */}
                            <div className="hidden lg:block">
                                {menuItems.map((item) => (
                                    <button 
                                        key={item.id}
                                        onClick={() => handleTabChange(item.id)}
                                        className={`w-full flex items-center gap-3 px-4 py-3.5 transition-colors border-b border-white/5 last:border-0 ${
                                            activeSection === item.id 
                                                ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
                                                : 'hover:bg-white/5 text-white/70'
                                        }`}
                                    >
                                        <item.icon className={`w-5 h-5 ${activeSection === item.id ? 'text-[var(--color-primary)]' : 'text-white/40'}`} />
                                        <span className="font-medium text-sm">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div> 
                    </div> 
                    {/* Right Content */}
                    <div className="flex flex-col flex-1 gap-4">
                        {/* Account Overview Header */}
                        <div className="bg-[#111] rounded-2xl p-4 sm:p-5 border border-white/10 order-last lg:order-first">
                            <div className="mb-4">
                                <h1 className="text-xl font-semibold mb-1">{t('Profile.accountOverview')}</h1>
                                <p className="text-white/50 text-sm">{t('Profile.accountOverviewDesc')}</p>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-4">
                                <div className="bg-white/5 rounded-xl p-3">
                                    <p className="text-white/40 text-xs mb-1">{t('Profile.memberSince')}</p>
                                    <p className="font-medium text-sm">{user.memberSince}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3">
                                    <p className="text-white/40 text-xs mb-1">{t('Profile.membership')}</p>
                                    <p className="text-[var(--color-primary)] font-semibold text-sm">{user.tier}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3">
                                    <p className="text-white/40 text-xs mb-1">{t('Profile.totalVisits')}</p>
                                    <p className="font-medium text-sm">{user.visits}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3">
                                    <p className="text-white/40 text-xs mb-1">{t('Profile.rewardPoints')}</p>
                                    <p className="text-[var(--color-primary)] font-semibold text-sm">{user.points}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-3">
                                    <p className="text-white/40 text-xs mb-1">{t('Profile.preferredStylist')}</p>
                                    <p className="font-medium text-sm">{user.preferredStylist}</p>
                                </div>
                            </div>
                        </div> 
                        {/* Content Section */}
                        <div className="bg-[#111] rounded-2xl p-4 sm:p-5 border border-white/10 min-h-auto order-first lg:order-last">
                            {renderContent()}
                        </div>
                    </div> 
                </div>
            </div>

            {/* Edit Profile Modal */}
            {isEditProfileOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <div 
                        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                        onClick={() => setIsEditProfileOpen(false)}
                    />   
                    {/* Modal */}
                    <div className="relative w-full max-w-md bg-[#111] rounded-2xl border border-white/10 overflow-hidden animate-in fade-in zoom-in duration-200">
                        {/* Header */}
                        <div className="flex items-center justify-between  gap-1 p-3 sm:p-5 border-b border-white/10">
                            <div>
                                <h2 className="text-xl font-semibold mb-1">{t('Profile.editProfileModal.title')}</h2>
                                <p className="text-white/50 text-sm">{t('Profile.editProfileModal.subtitle')}</p>
                            </div>
                            <button onClick={() => setIsEditProfileOpen(false)}
                                className="w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                            >
                                <X className="w-4 h-4 sm:w-5 sm:h-5 text-white/70" />
                            </button>
                        </div> 
                        {/* Form */}
                        <form onSubmit={handleSaveProfile} className="p-5 space-y-5">
                            {/* Avatar Upload */}
                            <div className="flex justify-center">
                                <div className="relative group">
                                    {/* Avatar Image or Initial */}
                                    <div className="w-24 h-24 rounded-full bg-[var(--color-primary)] flex items-center justify-center text-black text-3xl font-bold overflow-hidden">
                                        {avatarPreview ? (
                                            <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                                        ) : (
                                            formData.name.charAt(0)
                                        )}
                                    </div> 
                                    <label htmlFor="avatar-upload" className="absolute bottom-0 end-0 w-8 h-8 bg-[var(--color-primary)] rounded-full flex items-center justify-center text-black hover:bg-[var(--color-primary)]/90 transition-colors cursor-pointer">
                                        <Camera className="w-4 h-4"/>
                                    </label>     
                                    {/* Hidden File Input */}
                                    <input id="avatar-upload" type="file" accept="image/*" onChange={handleAvatarChange} className="hidden" /> 
                                    {avatarPreview && (
                                        <button type="button" onClick={() => setAvatarPreview(null)} className="absolute -top-1 -end-1 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center hover:bg-red-600 transition-colors" >
                                            <X className="w-3 h-3" />
                                        </button>
                                    )}
                                </div>
                            </div> 
 

                            {/* Optional: Upload hint text */}
                            <p className="text-center text-white/40 text-xs mt-2">
                                {t('Profile.editProfileModal.uploadHint')}
                            </p> 
                            <div className="relative">
                                <label className={`
                                    absolute start-4 transition-all duration-300 pointer-events-none z-10
                                    ${focusedField === 'name' || formData.name
                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#111] px-2'
                                        : 'top-3.5 text-white/40 text-sm'
                                    }
                                `}>
                                    {t('Profile.editProfileModal.fullName')}
                                </label>
                                <User className={`
                                    absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300
                                    ${focusedField === 'name' || formData.name ? 'opacity-0 scale-75' : 'opacity-100'}
                                `} />
                                <input type="text" name="name" value={formData.name} onChange={handleInputChange}
                                    onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)}
                                    className={`w-full bg-transparent border rounded-xl px-4 py-3 focus:outline-none transition-all duration-300 text-start
                                        ${focusedField === 'name' || formData.name ? 'border-[var(--color-primary)]' : 'border-white/10 hover:border-white/20'}
                                    `}
                                    required
                                />
                            </div> 
                            <div className="relative">
                                <label className={`
                                    absolute start-4 transition-all duration-300 pointer-events-none z-10
                                    ${focusedField === 'email' || formData.email
                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#111] px-2'
                                        : 'top-3.5 text-white/40 text-sm'
                                    }
                                `}>
                                    {t('Profile.editProfileModal.emailAddress')}
                                </label>
                                <Mail className={`
                                    absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300
                                    ${focusedField === 'email' || formData.email ? 'opacity-0 scale-75' : 'opacity-100'}
                                `} />
                                <input type="email" name="email" value={formData.email} onChange={handleInputChange}
                                    onFocus={() => setFocusedField('email')} onBlur={() => setFocusedField(null)}
                                    className={`w-full bg-transparent border rounded-xl px-4 py-3 focus:outline-none transition-all duration-300
                                        ${focusedField === 'email' || formData.email ? 'border-[var(--color-primary)]' : 'border-white/10 hover:border-white/20'}
                                    `}
                                    required
                                />
                            </div> 
                            <div className="relative">
                                <label className={`
                                    absolute start-4 transition-all duration-300 pointer-events-none z-10
                                    ${focusedField === 'phone' || formData.phone
                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#111] px-2'
                                        : 'top-3.5 text-white/40 text-sm'
                                    }
                                `}>
                                    {t('Profile.editProfileModal.phoneNumber')}
                                </label>
                                <Phone className={`
                                    absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300 
                                    ${focusedField === 'phone' || formData.phone ? 'opacity-0 scale-75' : 'opacity-100'}
                                `} />
                                <input  
                                    type="tel" name="phone" value={formData.phone} onChange={handleInputChange}
                                    onFocus={() => setFocusedField('phone')} onBlur={() => setFocusedField(null)}
                                    className={`w-full bg-transparent border rounded-xl px-4 py-3 
                                                focus:outline-none transition-all duration-300 text-start
                                                ${focusedField === 'phone' || formData.phone ? 'border-[var(--color-primary)]' : 'border-white/10 hover:border-white/20'} `}
                                    required
                                />
                            </div> 
                            {/* Action Buttons */}
                            <div className="flex gap-3 flex-col xs:flex-row pt-2">
                                <button type="button" onClick={() => setIsEditProfileOpen(false)} className="flex-1 text-sm sm:text-base px-3 py-2 sm:px-4 sm:py-3 rounded-xl border border-white/10 text-white/70 hover:bg-white/5 transition-colors font-medium" >
                                    {t('Profile.editProfileModal.cancel')}
                                </button>
                                <button type="submit" className="flex-1 text-sm sm:text-base px-3 py-2 sm:px-4 sm:py-3 rounded-xl bg-[var(--color-primary)] text-black font-semibold hover:bg-[var(--color-primary)]/90 transition-colors" >
                                    {t('Profile.editProfileModal.saveChanges')}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default ProfilePage;
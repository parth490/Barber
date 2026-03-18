import { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Search, Menu, X, ChevronDown, User, LogOut, Bookmark, PlaySquare, Bell, Shield, HelpCircle, MapPin, Store, Scissors, CalendarCheck, Phone, Users, Home, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Button from '../Common/Button';
import LanguageSelector from '../LanguageSelector';

// ============== //
// Custom Hooks //
// ============== //
const usePrimaryColor = () => {
    const [primaryColor, setPrimaryColor] = useState('#00ff66');

    useEffect(() => {
        const getColor = () => getComputedStyle(document.documentElement).getPropertyValue('--color-primary').trim(); 
        const color = getColor();
        if (color) setPrimaryColor(color);

        const interval = setInterval(() => {
            const newColor = getColor();
            if (newColor) setPrimaryColor(newColor);
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return primaryColor;
};

const useClickOutside = (ref, callback, isOpen) => {
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isOpen && ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        };

        document.addEventListener('click', handleClickOutside, true);
        return () => document.removeEventListener('click', handleClickOutside, true);
    }, [ref, callback, isOpen]);
};

const useBodyOverflow = (isOpen) => {
    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : 'unset';
        return () => { document.body.style.overflow = 'unset'; };
    }, [isOpen]);
};

const NavItem = ({ to, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `transition-colors duration-200 text-sm font-medium ${isActive ? 'text-[var(--color-primary)]' : 'hover:text-[var(--color-primary)]'}`
        }
    >
        {label}
    </NavLink>
);

const DropdownItem = ({ to, label, primaryColor, onClick }) => (
    <li>
        <NavLink
            to={to}
            className="block px-4 py-2 text-sm transition-colors duration-200"
            style={({ isActive }) => ({ backgroundColor: isActive ? 'var(--color-primary)' : 'transparent' })}
            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = `${primaryColor}4d`; }}
            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            onClick={onClick}
        >
            {label}
        </NavLink>
    </li>
);

const DesktopDropdown = ({ isOpen, onToggle, primaryColor, onClose, dropdownRef, dropdownLinks, pagesLabel }) => (
    <div className="relative" ref={dropdownRef}>
        <Link
            onClick={onToggle}
            className={`flex items-center gap-1 text-sm font-medium hover:text-[var(--color-primary)] ${isOpen ? 'text-[var(--color-primary)]' : ''}`}
        >
            <span>{pagesLabel}</span>
            <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </Link> 
        {isOpen && (
            <div className="absolute top-full start-0 mt-2 w-48 bg-[#1a1a1a] border border-gray-700 rounded-lg shadow-xl z-50" onClick={(e) => e.stopPropagation()}>
                <ul className="py-2">
                    {dropdownLinks.map((link) => (
                        <DropdownItem key={link.to} {...link} primaryColor={primaryColor} onClick={(e) => { e.stopPropagation(); onClose(); }} />
                    ))}
                </ul>
            </div>
        )}
    </div>
);

const NotificationItem = ({ notification }) => (
    <div className={`flex items-center gap-1.5 sm:gap-3 px-4 py-3 hover:bg-white/5 transition-colors duration-200 cursor-pointer border-b border-white/5 last:border-b-0 ${notification.isNew ? 'bg-[var(--color-primary)]/5' : ''}`}>
        <div className="relative flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-sm overflow-hidden bg-[#252525] p-1 border border-white/10">
            <img src={notification.image} alt="notification" className="w-full h-full object-cover" />
            {notification.isNew && (
                <span className="absolute top-0 end-0 w-2.5 h-2.5 rounded-full border-2 border-[#1a1a1a]" style={{ backgroundColor: 'var(--color-primary)' }} />
            )}
        </div>
        <div className="flex-1 min-w-0">
            <p className="text-white text-13 leading-relaxed line-clamp-1">{notification.message}</p>
            <span className="text-white/40 text-[10px] mt-1 block">{notification.time}</span>
        </div>
    </div>
);

const NotificationDropdown = ({ isOpen, notifications, newCount, showAll, onShowAll, onViewAll, isLoggedIn, t }) => {
    if (!isOpen) return null;
    return ( 
        <div className={`fixed top-[58px] xs:absolute xs:top-full xs:mt-3 inset-x-2 xs:inset-x-auto w-auto xs:w-[360px] bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden ${isLoggedIn ? 'xs:-end-[84px] md:end-0' : 'xs:-end-[80px] md:end-0'}`} >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <h3 className="text-white font-semibold text-base">{t('notifications.title')}</h3>
                {newCount > 0 && (
                    <span className="bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-medium px-2 py-1 rounded-full">
                        {newCount} {t('notifications.new')}
                    </span>
                )}
            </div>
            {/* List */}
            <div className="max-h-[280px] overflow-y-auto scrollbar-modal modal-scrollbar">
                {notifications.length > 0 ? (
                    notifications.slice(0, showAll ? notifications.length : 3).map((notification) => (
                        <NotificationItem key={notification.id} notification={notification} />
                    ))
                ) : (
                    <div className="flex flex-col items-center justify-center py-8">
                        <Bell className="w-10 h-10 text-white/20 mb-2" />
                        <p className="text-white/50 text-sm">{t('notifications.noNotifications')}</p>
                    </div>
                )}
            </div>
            {/* Footer */}
            {notifications.length > 3 && (
                <div className="border-t border-white/10 p-3">
                    <button
                        onClick={showAll ? onViewAll : onShowAll}
                        className="w-full p-2 bg-white/5 hover:bg-[var(--color-primary)] hover:text-black text-sm font-medium rounded-lg transition-all duration-300"
                    >
                        {showAll ? t('notifications.viewAll') : t('notifications.viewMore', { count: notifications.length - 3 })}
                    </button>
                </div>
            )}
        </div>
    );
};
 
const ProfileDropdown = ({ isOpen, user, onClose, profileLinks, logoutLabel }) => {
    const navigate = useNavigate();
    if (!isOpen) return null;

    const handleLogout = () => { 
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        navigate('/login');
    };

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.charAt(0).toUpperCase();
    };

    return (
        <div className="absolute end-0 mt-3 bg-[#121212] w-56 rounded-xl shadow-xl border border-white/10 z-10">
            {/* User Info */}
            <div className="flex items-center gap-3 my-3 pb-3 px-3 border-b border-white/10">
                {user.avatar ? (
                    <img
                        src={user.avatar}
                        alt="Profile"
                        className="w-12 h-12 rounded-lg object-cover"
                        onError={(e) => (e.target.style.display = 'none')}
                    />
                ) : (
                    <div className="w-12 h-12 flex items-center justify-center bg-[var(--color-primary)] rounded-lg text-black font-semibold text-lg">
                        {getInitials(user.first_name)}
                    </div>
                )} 
                <div>
                    <h6 className="font-semibold mb-1">{user.first_name} {user.last_name}</h6>
                    <p className="text-sm text-gray-400">{user.mobile}</p>
                </div>
            </div>
            {/* Menu Items */}
            <ul className="space-y-3 text-sm text-white px-3">
                {profileLinks.map(({ to, label, icon: Icon }) => (
                    <li key={to}>
                        <NavLink
                            to={to}
                            className={({ isActive }) =>
                                `flex items-center gap-2 transition-colors ${isActive ? 'text-[var(--color-primary)]' : 'hover:text-[var(--color-primary)]'}`
                            }
                            onClick={onClose}
                        >
                            <Icon className="w-4 h-4" />
                            {label}
                        </NavLink>
                    </li>
                ))}
            </ul>
            {/* Logout */}
            <div className="border-t border-white/10 mt-3 py-3 px-3 flex items-center justify-between cursor-pointer" onClick={handleLogout}>
                <Link className="text-red-500 hover:text-[var(--color-primary)] flex items-center gap-2">
                    <LogOut className="w-4 h-4" />
                    {logoutLabel}
                </Link>
            </div>
        </div>
    );
};

// ========================= // 
  // Mobile Menu Component //
// ========================= //
const MobileMenu = ({ isOpen, onClose, mobileLinks, logoutLabel }) => {
    const navigate = useNavigate(); 
    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        console.log('Logging out...');
        onClose();
        navigate('/login');
    };

    return (
        <> 
            {/* Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden" onClick={onClose} />
            )} 
            {/* bg-[#0D0D1A] */}
            <div className={`fixed top-0 end-0 h-full w-full max-w-[280px] bg-[#0D0D1A] ltr:rounded-l-[15px] rtl:rounded-r-[15px] z-50 transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl flex flex-col ${isOpen ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'}`}>
                {/* Close Button */}
                <button onClick={onClose} className="absolute top-4 end-4 w-8 h-8 border border-white/10 flex items-center justify-center text-white/50 hover:text-white rounded-full hover:bg-white/10 transition-all duration-200 z-10" >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                {/* Logo Section - Fixed at top */}
                <div className="flex-shrink-0 ltr:rounded-bl-3xl rtl:rounded-br-3xl border-b border-white/10 ltr:rounded-bl-lg rtl:rounded-br-lg bg-[#191A25]">
                    <div className="px-3 py-4 flex justify-start">
                        <Link to="/" onClick={onClose} className="inline-block">
                            <img src="/assets/images/logo.png" className="w-20 h-auto object-contain" alt="Beauty Salon Logo" />
                        </Link>
                    </div>
                </div>
                {/* Navigation Links - Scrollable */}
                <nav className="flex-1 overflow-y-auto px-4 py-3 scrollbar-modal modal-scrollbar scrollbar-hide">
                    <ul className="space-y-2">
                        {mobileLinks.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.to}>
                                    <NavLink
                                        to={item.to}
                                        onClick={onClose}
                                        className={({ isActive }) =>
                                            `flex items-center gap-4 py-2.5 px-2 rounded-lg transition-all duration-200 group
                                            ${isActive
                                                ? 'text-[var(--color-primary)] bg-[var(--color-primary)]/10'
                                                : 'text-white/70 hover:text-[var(--color-primary)]'
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <span className={`transition-colors duration-200 ${isActive ? 'text-[var(--color-primary)]' : 'text-[var(--color-primary)]/70 group-hover:text-[var(--color-primary)]'}`}>
                                                    <Icon className="w-5 h-5" />
                                                </span>
                                                <span className="text-sm font-medium">{item.label}</span>
                                            </>
                                        )}
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Divider & Logout - Fixed at bottom */}
                <div className="flex-shrink-0 px-4 pb-3">
                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-white/5 rtl:bg-gradient-to-l mb-2"></div>

                    {/* Logout Button */}
                    <button onClick={handleLogout} className="flex items-center gap-4 py-2 px-2 w-full rounded-lg text-[var(--color-primary)] hover:bg-[var(--color-primary)]/10 transition-all duration-200" >
                        <LogOut className="w-5 h-5 rtl:scale-x-[-1]" />
                        <span className="text-sm font-medium">{logoutLabel}</span>
                    </button>
                </div>
            </div>
        </>
    );
};

// ================ //
// Main Component //
// ================ //
const Header = () => {
    const navigate = useNavigate();
    const primaryColor = usePrimaryColor();
    const { t } = useTranslation('navigation');

    // Translation-based constants - recreate when language changes
    const NAV_LINKS = useMemo(() => [
        { to: '/', label: t('header.home') },
        { to: '/explore', label: t('header.explore') },
        { to: '/services', label: t('header.services') },
        { to: '/booking', label: t('header.booking') }
    ], [t]);

    const DROPDOWN_LINKS = useMemo(() => [
        { to: '/contact', label: t('header.contactUs') },
        { to: '/about', label: t('header.aboutUs') },
        { to: '/faq', label: t('header.faqs') },
        { to: '/privacy', label: t('header.privacyPolicy') }
    ], [t]);

    const MOBILE_LINKS = useMemo(() => [
        { to: '/', label: t('header.home'), icon: Home },
        { to: '/explore', label: t('header.explore'), icon: MapPin },
        { to: '/services', label: t('header.services'), icon: Scissors },
        { to: '/booking', label: t('header.booking'), icon: CalendarCheck },
        { to: '/contact', label: t('header.contactUs'), icon: Phone },
        { to: '/about', label: t('header.aboutUs'), icon: Users },
        { to: '/faq', label: t('header.faqs'), icon: HelpCircle },
        { to: '/privacy', label: t('header.privacyPolicy'), icon: Shield },
    ], [t]);

    const PROFILE_LINKS = useMemo(() => [
        { to: '/profile', label: t('header.profile'), icon: User },
        { to: '/profile/notification', label: t('header.notification'), icon: Bell }
    ], [t]);

    const NOTIFICATION_DATA = useMemo(() => [
        { id: 1, image: '/assets/images/notification-1.png', message: t('notifications.items.purchasePlan'), time: t('notifications.times.minsAgo', { count: 2 }), isNew: true },
        { id: 2, image: '/assets/images/notification-2.png', message: t('notifications.items.newMovie'), time: t('notifications.times.hourAgo', { count: 1 }), isNew: true },
        { id: 3, image: '/assets/images/notification-1.png', message: t('notifications.items.subscriptionExpire'), time: t('notifications.times.hoursAgo', { count: 3 }), isNew: false },
        { id: 4, image: '/assets/images/notification-2.png', message: t('notifications.items.newSeries'), time: t('notifications.times.dayAgo', { count: 1 }), isNew: false },
        { id: 5, image: '/assets/images/notification-1.png', message: t('notifications.items.weekendSpecial'), time: t('notifications.times.daysAgo', { count: 2 }), isNew: false },
        { id: 6, image: '/assets/images/notification-2.png', message: t('notifications.items.watchlistUpdated'), time: t('notifications.times.daysAgo', { count: 3 }), isNew: false }
    ], [t]);

    // Check if user is logged in from localStorage
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState({
        first_name: 'Guest',
        last_name: 'User',
        mobile: '',
        avatar: null
    });

    // Check login status on mount and when localStorage changes
    useEffect(() => {
        const checkLoginStatus = () => {
            const token = localStorage.getItem('token');
            const userData = localStorage.getItem('user');

            if (token && userData) {
                setIsLoggedIn(true);
                try {
                    const parsedUser = JSON.parse(userData);
                    setUser({
                        first_name: parsedUser.first_name || 'User',
                        last_name: parsedUser.last_name || '',
                        mobile: parsedUser.mobile || '',
                        avatar: parsedUser.avatar || parsedUser.profile_image || null
                    });
                } catch (e) {
                    console.error('Error parsing user data:', e);
                }
            } else {
                setIsLoggedIn(false);
                setUser({
                    first_name: 'Guest',
                    last_name: 'User',
                    mobile: '',
                    avatar: null
                });
            }
        }; 

        checkLoginStatus(); 
        // Listen for storage changes
        window.addEventListener('storage', checkLoginStatus);
        return () => window.removeEventListener('storage', checkLoginStatus);
    }, []);

    // Refs
    const dropdownRef = useRef(null);
    const notificationRef = useRef(null);

    // State
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [showAllNotifications, setShowAllNotifications] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Computed
    const newNotificationCount = useMemo(() => NOTIFICATION_DATA.filter(n => n.isNew).length, []);

    // Handlers
    const toggleMobileMenu = useCallback(() => setIsMobileMenuOpen(prev => !prev), []);
    const toggleDropdown = useCallback(() => setIsDropdownOpen(prev => !prev), []);
    const closeDropdown = useCallback(() => setIsDropdownOpen(false), []);
    const toggleProfile = useCallback(() => setIsProfileOpen(prev => !prev), []);
    const closeProfile = useCallback(() => setIsProfileOpen(false), []);

    const toggleNotification = useCallback(() => {
        setIsNotificationOpen(prev => !prev);
        if (isNotificationOpen) setShowAllNotifications(false);
    }, [isNotificationOpen]);

    const closeNotification = useCallback(() => setIsNotificationOpen(false), []);

    const handleViewAllNotifications = useCallback(() => {
        setShowAllNotifications(false);
        setIsNotificationOpen(false);
        navigate('/profile/notifications');
    }, [navigate]);

    const handleShowMore = useCallback(() => setShowAllNotifications(true), []);

    // Custom Hooks
    useBodyOverflow(isMobileMenuOpen);
    useClickOutside(dropdownRef, closeDropdown, isDropdownOpen);
    useClickOutside(notificationRef, closeNotification, isNotificationOpen);

    // Profile click outside
    useEffect(() => {
        const closeOnClick = (e) => {
            if (!e.target.closest('.profile-area')) closeProfile();
        };
        document.addEventListener('click', closeOnClick);
        return () => document.removeEventListener('click', closeOnClick);
    }, [closeProfile]);

    const getInitials = (name) => {
        if (!name) return 'U';
        return name.charAt(0).toUpperCase();
    };

    return (
        <>
            <header className="fixed top-0 start-0 w-full z-20 bg-white/10 shadow-[0_4px_10px_0_rgba(0,0,0,0.1)] backdrop-blur-[5px]">
                <div className="container mx-auto">
                    <div className="flex items-center justify-between h-14 sm:h-16 gap-2">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link to="/" className="block max-w-[50px] xs:max-w-18 sm:max-w-20 md:max-w-24">
                                <img src="/assets/images/logo.png" alt="Beauty Salon Logo" className="w-full h-full object-contain" />
                            </Link>
                        </div>
                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {NAV_LINKS.map((link) => (
                                <NavItem key={link.to} {...link} />
                            ))}
                            <DesktopDropdown
                                isOpen={isDropdownOpen}
                                onToggle={toggleDropdown}
                                onClose={closeDropdown}
                                primaryColor={primaryColor}
                                dropdownRef={dropdownRef}
                                dropdownLinks={DROPDOWN_LINKS}
                                pagesLabel={t('header.pages')}
                            />
                            <NavItem to="/toprated" label={t('header.topRated', 'Top rated')} />
                        </nav>
                        {/* Right Side Actions */}
                        <div className="flex items-center gap-1.5 sm:gap-3">
                            {/* Language Selector */}
                            <LanguageSelector />

                            {/* Search */}
                            <Link to="/" className="hover:text-[var(--color-primary)] border border-white/10 transition-colors duration-200 flex items-center justify-center min-w-[30px] h-[30px] sm:min-w-[38px] sm:h-[38px] bg-[#00000054] rounded-[8px]">
                                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
                            </Link>

                            {/* Message Icon - Only show when logged in */}
                            {isLoggedIn && (
                                <Link to="/messages" className="flex items-center justify-center border border-white/10 min-w-[30px] h-[30px] sm:min-w-[38px] sm:h-[38px] bg-[#00000054] rounded-[8px] hover:text-[var(--color-primary)] transition-colors duration-200" >
                                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 rtl:scale-x-[-1]" />
                                </Link>
                            )}

                            {/* Notification */}
                            <div className="relative" ref={notificationRef}>
                                <button onClick={toggleNotification} className={`flex items-center justify-center border border-white/10 min-w-[30px] h-[30px] sm:min-w-[38px] sm:h-[38px] bg-[#00000054] rounded-[8px] relative hover:text-[var(--color-primary)] ${isNotificationOpen ? 'text-[var(--color-primary)]' : ''}`}>
                                    <Bell className="relative w-4 h-4 sm:w-5 sm:h-5" />
                                    {newNotificationCount > 0 && (
                                        <span className="absolute -top-[2px] -end-[2px] w-3 h-3 sm:w-4 sm:h-4 bg-red-500 text-white text-[7px] sm:text-[10px] font-bold rounded-full flex items-center justify-center">
                                            {newNotificationCount > 9 ? '9+' : newNotificationCount}
                                        </span>
                                    )}
                                </button>
                                <NotificationDropdown
                                    isOpen={isNotificationOpen}
                                    notifications={NOTIFICATION_DATA}
                                    newCount={newNotificationCount}
                                    showAll={showAllNotifications}
                                    onShowAll={handleShowMore}
                                    onViewAll={handleViewAllNotifications}
                                    notificationRef={notificationRef}
                                    isLoggedIn={isLoggedIn}
                                    t={t}
                                />
                            </div>

                            {/* Login Button / Profile Image */}
                            {!isLoggedIn ? (
                                <Button onClick={() => navigate('/login')} className="btn h-[35px] w-auto !px-2 sm:!px-3">
                                    <span className=' text-xs sm:text-sm'>{t('header.login')}</span>
                                </Button> 
                            ) : (
                                <div className="relative profile-area">
                                    <button
                                        onClick={toggleProfile}
                                        className="w-[28px] h-[28px] sm:w-[38px] sm:h-[38px] rounded-full overflow-hidden border-2 border-[var(--color-primary)]/50 hover:border-[var(--color-primary)] transition-all duration-200 p-0"
                                    >
                                        {user.avatar ? (
                                            <img
                                                src={user.avatar}
                                                alt="Profile"
                                                className="w-full h-full object-cover"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div className={`w-full h-full items-center justify-center bg-[var(--color-primary)] text-black font-semibold text-sm sm:text-base ${user.avatar ? 'hidden' : 'flex'}`}>
                                            {getInitials(user.first_name)}
                                        </div>
                                    </button>
                                    <ProfileDropdown
                                        isOpen={isProfileOpen}
                                        user={user}
                                        onClose={closeProfile}
                                        profileLinks={PROFILE_LINKS}
                                        logoutLabel={t('header.logout')}
                                    />
                                </div>   
                            )}

                            {/* Mobile Menu button */}
                            <button onClick={toggleMobileMenu} className="lg:hidden hover:text-[var(--color-primary)] transition-colors duration-200">
                                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-4.5 h-4.5 sm:w-6 sm:h-6" />}
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            {/* Mobile Menu */}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={toggleMobileMenu}
                mobileLinks={MOBILE_LINKS}
                logoutLabel={t('header.logout')}
            />
        </>
    );
};

export default Header;
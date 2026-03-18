// Pages/ExploreSalons/ExploreSalons.jsx
import React, { useState, useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
    Search, 
    MapPin, 
    Star, 
    Navigation, 
    Phone, 
    X,
    Filter,
    Scissors,
    Sparkles,
    Loader2,
    MapPinOff,
    RefreshCw
} from 'lucide-react';

 
// =============================== //  
    // === Sub Components === // 
// =============================== //  

// Salon Card Component
const SalonCard = ({ salon, isSelected, onClick, t }) => (
    <div
        onClick={onClick}
        className={`flex items-center gap-2 p-3 rounded-xl cursor-pointer transition-all duration-300 ${
            isSelected 
                ? 'bg-[var(--color-primary)]/20 border border-[var(--color-primary)]' 
                : 'bg-white/5 hover:border-[var(--color-primary)]/50 border border-transparent'
        }`}
    >
        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
            <img src={salon.image} alt={salon.name} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1 gap-2 sm:gap-3">
                <h6 className="font-medium text-xs xs:text-sm truncate">{salon.name}</h6>
                <span className={`text-xs px-2 py-0.5 rounded-full ${salon.isOpen ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {salon.isOpen ? t('Explore.status.open') : t('Explore.status.closed')}
                </span>
            </div>
            <div className="flex items-center gap-1 text-xs text-white/60 mb-1">
                <MapPin className="w-3 h-3" />
                <span className="truncate">{salon.address}</span>
            </div>
            <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-medium">{salon.rating}</span>
                    <span className="text-white/40 text-xs">({salon.reviews})</span>
                </div>
                <span className="text-[var(--color-primary)] text-xs font-medium">{salon.distance}</span>
            </div>
        </div>
    </div>
);

// Location Permission Banner
const LocationBanner = ({ status, onRequestPermission, onRetry, t }) => {
    if (status === 'granted') return null;

    return (
        <div className={`mb-4 p-4 rounded-xl border ${
            status === 'denied' 
                ? 'bg-red-500/10 border-red-500/30' 
                : 'bg-[var(--color-primary)]/10 border-[var(--color-primary)]/30'
        }`}>
            <div className="flex items-start gap-3 flex-col xs:flex-row">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    status === 'denied' ? 'bg-red-500/20' : 'bg-[var(--color-primary)]/20'
                }`}>
                    {status === 'denied' ? (
                        <MapPinOff className="w-5 h-5 text-red-400" />
                    ) : status === 'loading' ? (
                        <Loader2 className="w-5 h-5 text-[var(--color-primary)] animate-spin" />
                    ) : (
                        <MapPin className="w-5 h-5 text-[var(--color-primary)]" />
                    )}
                </div>
                {/* Duplicate content removed */}
                <div className="flex-1">
                    <h6 className="font-semibold text-sm mb-1">
                        {status === 'denied'
                            ? t('Explore.locationBanner.denied.title')
                            : status === 'loading'
                            ? t('Explore.locationBanner.loading.title')
                            : t('Explore.locationBanner.prompt.title')}
                    </h6>
                    <p className="text-white/60 text-xs mb-3">
                        {status === 'denied'
                            ? t('Explore.locationBanner.denied.description')
                            : status === 'loading'
                            ? t('Explore.locationBanner.loading.description')
                            : t('Explore.locationBanner.prompt.description')}
                    </p>
                    {status !== 'loading' && (
                        <button
                            onClick={status === 'denied' ? onRetry : onRequestPermission}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                                status === 'denied'
                                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                    : 'bg-[var(--color-primary)] text-black hover:bg-[var(--color-primary)]/90'
                            }`}
                        >
                            {status === 'denied' ? (
                                <>
                                    <RefreshCw className="w-4 h-4" />
                                    {t('Explore.locationBanner.denied.button')}
                                </>
                            ) : (
                                <>
                                    <Navigation className="w-4 h-4" />
                                    {t('Explore.locationBanner.prompt.button')}
                                </>
                            )}
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

// ============================================
// Main Component
// ============================================
const Explore = () => {
    const { t } = useTranslation('explore');
    const [selectedFilter, setSelectedFilter] = useState('all');
    const [selectedSalon, setSelectedSalon] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    // Location states
    const [userLocation, setUserLocation] = useState(null);
    const [locationStatus, setLocationStatus] = useState('prompt');  

    const SERVICE_FILTERS = useMemo(() => [
        { id: 'all', label: t('Explore.serviceFilters.all'), icon: null },
        { id: 'haircut', label: t('Explore.serviceFilters.haircut'), icon: Scissors },
        { id: 'makeup', label: t('Explore.serviceFilters.makeup'), icon: Sparkles },
        { id: 'pedicure', label: t('Explore.serviceFilters.pedicure'), icon: null },
        { id: 'massage', label: t('Explore.serviceFilters.massage'), icon: null },
        { id: 'hair-color', label: t('Explore.serviceFilters.hairColor'), icon: null },
    ], [t]);

    const SALONS_DATA = useMemo(() => [
        {
            id: 1,
            name: t('Explore.salons.luxeCuts.name'),
            image: '/assets/images/saloon-shop-1.png',
            rating: 4.5,
            reviews: 128,
            distance: '1.5 km',
            address: t('Explore.salons.luxeCuts.address'),
            phone: '+1 234 567 890',
            openTime: '9:00 AM - 8:00 PM',
            isOpen: true,
            services: ['haircut', 'makeup', 'massage'],
            lat: 21.1702,
            lng: 72.8311,
        },
        {
            id: 2,
            name: t('Explore.salons.glamUnisex.name'),
            image: '/assets/images/saloon-shop-2.png',
            rating: 4.8,
            reviews: 256,
            distance: '2.3 km',
            address: t('Explore.salons.glamUnisex.address'),
            phone: '+1 234 567 891',
            openTime: '10:00 AM - 9:00 PM',
            isOpen: true,
            services: ['haircut', 'pedicure', 'hair-color'],
            lat: 21.1802,
            lng: 72.8411,
        },
        {
            id: 3,
            name: t('Explore.salons.richRoyal.name'),
            image: '/assets/images/saloon-shop-3.png',
            rating: 4.2,
            reviews: 89,
            distance: '3.1 km',
            address: t('Explore.salons.richRoyal.address'),
            phone: '+1 234 567 892',
            openTime: '9:00 AM - 7:00 PM',
            isOpen: false,
            services: ['makeup', 'hair-color'],
            lat: 21.1602,
            lng: 72.8211,
        },
        {
            id: 4,
            name: t('Explore.salons.uniqueBeauty.name'),
            image: '/assets/images/saloon-shop-4.png',
            rating: 4.6,
            reviews: 178,
            distance: '0.8 km',
            address: t('Explore.salons.uniqueBeauty.address'),
            phone: '+1 234 567 893',
            openTime: '8:00 AM - 10:00 PM',
            isOpen: true,
            services: ['haircut', 'makeup', 'pedicure', 'massage'],
            lat: 21.1752,
            lng: 72.8361,
        },
        {
            id: 5,
            name: t('Explore.salons.eliteCuts.name'),
            image: '/assets/images/saloon-shop-5.png',
            rating: 4.9,
            reviews: 312,
            distance: '1.2 km',
            address: t('Explore.salons.eliteCuts.address'),
            phone: '+1 234 567 894',
            openTime: '9:00 AM - 9:00 PM',
            isOpen: true,
            services: ['haircut', 'massage', 'hair-color'],
            lat: 21.1720,
            lng: 72.8350,
        },
        {
            id: 6,
            name: t('Explore.salons.serenitySpa.name'),
            image: '/assets/images/saloon-shop-6.png',
            rating: 4.7,
            reviews: 203,
            distance: '2.8 km',
            address: t('Explore.salons.serenitySpa.address'),
            phone: '+1 234 567 895',
            openTime: '10:00 AM - 8:00 PM',
            isOpen: true,
            services: ['massage', 'pedicure', 'makeup'],
            lat: 21.1650,
            lng: 72.8450,
        },
        {
            id: 7,
            name: t('Explore.salons.urbanStyle.name'),
            image: '/assets/images/saloon-shop-7.png',
            rating: 4.4,
            reviews: 156,
            distance: '1.9 km',
            address: t('Explore.salons.urbanStyle.address'),
            phone: '+1 234 567 896',
            openTime: '8:00 AM - 8:00 PM',
            isOpen: false,
            services: ['haircut', 'hair-color'],
            lat: 21.1780,
            lng: 72.8280,
        },
    ], [t]); 

    const [nearbySalons, setNearbySalons] = useState(SALONS_DATA);

    // Update nearbySalons when SALONS_DATA changes (e.g., language change)
    useEffect(() => {
        setNearbySalons(SALONS_DATA);
    }, [SALONS_DATA]);

    // Request location permission and get coordinates
    const requestLocationPermission = async () => {
        if (!navigator.geolocation) {
            console.error('Geolocation is not supported by this browser.');
            setLocationStatus('denied');
            return;
        }

        setLocationStatus('loading');

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                
                const locationData = {
                    lat: latitude,
                    lng: longitude,
                    timestamp: new Date().toISOString()
                };

                setUserLocation(locationData); 
                setLocationStatus('granted');

                // Send location to backend
                await sendLocationToBackend(locationData);
            },
            (error) => {
                console.error('Error getting location:', error);
                setLocationStatus('denied');
                
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        console.log('User denied the request for Geolocation.');
                        break;
                    case error.POSITION_UNAVAILABLE:
                        console.log('Location information is unavailable.');
                        break;
                    case error.TIMEOUT:
                        console.log('The request to get user location timed out.');
                        break;
                    default:
                        console.log('An unknown error occurred.');
                        break;
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    };

    // Send location to backend API
    const sendLocationToBackend = async (locationData) => {
        try {
            const response = await fetch('/api/salons/nearby', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', 
                },
                body: JSON.stringify({
                    latitude: locationData.lat,
                    longitude: locationData.lng,
                    radius: 10, 
                    timestamp: locationData.timestamp
                })
            });

            if (response.ok) {
                const data = await response.json();
                console.log('Nearby salons from backend:', data);
                
                // Update salons list with backend data
                if (data.salons && data.salons.length > 0) {
                    setNearbySalons(data.salons);
                }
            } else {
                console.error('Failed to fetch nearby salons:', response.statusText);
            }
        } catch (error) {
            console.error('Error sending location to backend:', error);
            // Keep using default salons data on error
        }
    };

    // Check location permission on mount
    useEffect(() => {
        if (navigator.permissions) {
            navigator.permissions.query({ name: 'geolocation' }).then((result) => {
                if (result.state === 'granted') {
                    requestLocationPermission();
                } else if (result.state === 'denied') {
                    setLocationStatus('denied');
                }
                // Listen for permission changes
                result.onchange = () => {
                    if (result.state === 'granted') {
                        requestLocationPermission();
                    } else if (result.state === 'denied') {
                        setLocationStatus('denied');
                    }
                };
            });
        }
    }, []);

    // Filter salons based on selected filter and search
    const filteredSalons = nearbySalons.filter(salon => {
        const matchesFilter = selectedFilter === 'all' || salon.services.includes(selectedFilter);
        const matchesSearch = salon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            salon.address.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    }); 

    // Generate Google Maps URL with user location
    const getMapEmbedUrl = () => {
        if (userLocation) {
            return `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d10000!2d${userLocation.lng}!3d${userLocation.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zYourLocation!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin`;
        }
        // Default Surat location
        return "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41585504788!2d72.73989387!3d21.159386073498045!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e59411d1563%3A0xfe4558290938b042!2sSurat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1699000000000!5m2!1sen!2sin";
    };

    return (
        <section className="explore-salons min-h-screen pt-20 pb-8">
            <div className="container mx-auto">
                {/* Page Header */}
                <div className="mb-3 sm:mb-5">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                        <div>
                            <h2 className="font-medium mb-2">{t('Explore.pageTitle')}</h2>
                            <p className="text-white/60 text-sm">{t('Explore.pageSubtitle')}</p>
                        </div>
                        {userLocation && (
                            <div className="flex items-center gap-2 px-3 py-2 bg-green-500/10 rounded-lg border border-green-500/30">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <span className="text-green-400 text-xs font-medium">{t('Explore.locationActive')}</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 xl:gap-6">
                    {/* Left Panel - Salon List */}
                    <div className="lg:col-span-1">
                        {/* Location Permission Banner */}
                        <LocationBanner
                            status={locationStatus}
                            onRequestPermission={requestLocationPermission}
                            onRetry={requestLocationPermission}
                            t={t}
                        />  
                        {/* Search Bar */}
                        <div className="relative mb-4">
                            <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                            <input
                                type="text"
                                placeholder={t('Explore.searchPlaceholder')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-white/5 border border-white/10 rounded-xl ps-10 pe-12 py-3 text-sm placeholder:text-white/40 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                            />
                            <button className="absolute end-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                                <Filter className="w-4 h-4 text-white" />
                            </button>
                        </div> 

                        {/* Service Filters */}
                        <div className="flex gap-2 mb-3 overflow-x-auto pb-2 scrollbar-modal modal-scrollbar scrollbar-hide">
                            {SERVICE_FILTERS.map((filter) => (
                                <button
                                    key={filter.id}
                                    onClick={() => setSelectedFilter(filter.id)}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-300 border ${
                                        selectedFilter === filter.id
                                            ? 'bg-[var(--color-primary)] text-black border-[var(--color-primary)]'
                                            : 'bg-transparent border-white/20 hover:border-[var(--color-primary)]'
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div> 

                        {/* Salons List */} 
                        <div className="bg-[#0D0D1A] rounded-2xl border border-white/10 p-3 max-h-[calc(100vh-320px)] overflow-y-auto scrollbar-modal modal-scrollbar scrollbar-hide"> 
                            <div className="space-y-2">
                                {filteredSalons.length > 0 ? (
                                    filteredSalons.map((salon) => (
                                        <SalonCard
                                            key={salon.id}
                                            salon={salon}
                                            isSelected={selectedSalon?.id === salon.id}
                                            onClick={() => setSelectedSalon(salon)}
                                            t={t}
                                        />
                                    ))
                                ) : (
                                    <div className="text-center py-8 px-4">
                                        <MapPin className="w-12 h-12 text-white/20 mx-auto mb-3" />
                                        <p className="text-white/50 text-sm">{t('Explore.noSalonsFound')}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div> 

                    {/* Right Panel - Map */}
                    <div className="lg:col-span-2">
                        <div className="relative bg-[#0D0D1A] rounded-2xl border border-white/10 overflow-hidden h-[400px] lg:h-[calc(100vh-200px)]">
                            {/* Google Maps Iframe */}
                            <div className="w-full h-full relative">
                                <iframe
                                    src={getMapEmbedUrl()}
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title="Salon Locations Map"
                                    className="absolute inset-0"
                                /> 

                                {/* Dark Theme Overlay */}
                                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#0D0D1A]/50"></div>

                                {/* User Location Marker */}
                                {userLocation && (
                                    <div 
                                        className="absolute w-6 h-6 pointer-events-none z-20"
                                        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
                                    >
                                        <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg relative">
                                            <span className="absolute inset-0 rounded-full bg-blue-500 animate-ping opacity-50"></span>
                                        </div>
                                    </div>
                                )} 

                                {/* Selected Salon Card */}
                                {/* {selectedSalon && (
                                    <div className="absolute bottom-4 start-4 end-4 bg-[#0D0D1A]/95 backdrop-blur-md rounded-xl border border-white/10 p-4 z-20 shadow-2xl">
                                        <button onClick={() => setSelectedSalon(null)}
                                            className="absolute top-3 end-3 w-7 h-7 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors"
                                        >
                                            <X className="w-4 h-4 text-white"/>
                                        </button>
                                        <div className="flex items-start flex-col xs:flex-row gap-3">
                                            <img
                                                src={selectedSalon.image}
                                                alt={selectedSalon.name}
                                                className="w-20 h-full rounded-lg object-cover flex-shrink-0"
                                            />
                                            <div className="flex-1 min-w-0">
                                                <h5 className="font-semibold mb-1">{selectedSalon.name}</h5>
                                                <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                    <div className="flex items-center gap-1">
                                                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                                        <span className="text-sm">{selectedSalon.rating}</span>
                                                    </div>
                                                    <span className="text-white/40">•</span>
                                                    <span className="text-[var(--color-primary)] text-sm">{selectedSalon.distance}</span>
                                                    <span className={`text-xs px-2 py-0.5 rounded-full ${selectedSalon.isOpen ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                                        {selectedSalon.isOpen ? t('status.open') : t('status.closed')}
                                                    </span>
                                                </div>
                                                <p className="text-white/60 text-xs mb-3 flex items-center gap-1">
                                                    <MapPin className="w-3 h-3 flex-shrink-0" />
                                                    <span className="truncate">{selectedSalon.address}</span>
                                                </p>
                                                <div className="flex items-center gap-2">
                                                    <button className="flex-1 bg-[var(--color-primary)] text-black text-sm font-medium px-2 py-2.5 rounded-lg hover:bg-[var(--color-primary-hover-bg)] transition-colors">
                                                        {t('Explore.bookNow')}
                                                    </button>
                                                    <button className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors">
                                                        <Phone className="w-4 h-4 text-white" />
                                                    </button>
                                                    <button
                                                        onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${selectedSalon.lat},${selectedSalon.lng}`, '_blank')}
                                                        className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-colors"
                                                    >
                                                        <Navigation className="w-4 h-4 text-white" />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )} */}
                            </div> 

                            {/* Map Controls */}
                            <div className="absolute top-4 end-4 flex flex-col gap-2 z-10">
                                <button onClick={requestLocationPermission}
                                    className={`w-10 h-10 border border-white/10 rounded-full flex items-center justify-center transition-colors shadow-lg ${
                                        userLocation 
                                            ? 'bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90' 
                                            : 'bg-[#0D0D1A] hover:bg-white/10'
                                    }`}
                                    title="My Location"
                                >
                                    {locationStatus === 'loading' ? (
                                        <Loader2 className="w-5 h-5 text-[var(--color-primary)] animate-spin" />
                                    ) : (
                                        <Navigation className={`w-5 h-5 ${userLocation ? 'text-black' : 'text-[var(--color-primary)]'}`} />
                                    )}
                                </button>
                                <div className="flex flex-col bg-[#0D0D1A] border border-white/10 rounded-full overflow-hidden shadow-lg">
                                    <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors border-b border-white/10">
                                        <span className="text-xl font-light">+</span>
                                    </button>
                                    <button className="w-10 h-10 flex items-center justify-center hover:bg-white/10 transition-colors">
                                        <span className="text-xl font-light">−</span>
                                    </button>
                                </div>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Explore;
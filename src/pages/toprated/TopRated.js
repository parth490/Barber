// Pages/TopRatedSalon.jsx
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
    ChevronLeft, 
    Search, 
    Star, 
    Heart, 
    MapPin, 
    Clock,  
    SlidersHorizontal,
    Grid3X3,
    LayoutList,
    X,
    ChevronDown
} from 'lucide-react';

// Sample salon data //
const SALONS_DATA = [
    {
        id: 1,
        salonKey: 'salon1',
        name: 'LuxeCuts Studio',
        image: '/assets/images/top-salon-1.png',
        rating: 4.8,
        reviews: 256,
        address: 'Collins Street, NYC',
        distance: '1.2 km',
        status: 'open',
        openTime: '9:00 AM - 9:00 PM',
        services: ['haircut', 'styling', 'color'],
        price: '20$',
        featured: true
    },
    {
        id: 2,
        salonKey: 'salon2',
        name: 'Glamour Zone',
        image: '/assets/images/top-salon-2.png',
        rating: 4.7,
        reviews: 189,
        address: 'Madison Avenue, NYC',
        distance: '2.5 km',
        status: 'open',
        openTime: '10:00 AM - 8:00 PM',
        services: ['makeup', 'facial', 'spa'],
        price: '50$',
        featured: true
    },
    {
        id: 3,
        salonKey: 'salon3',
        name: 'Urban Styles',
        image: '/assets/images/top-salon-3.png',
        rating: 4.5,
        reviews: 142,
        address: 'Brooklyn Heights, NYC',
        distance: '3.1 km',
        status: 'closed',
        openTime: '9:00 AM - 7:00 PM',
        services: ['haircut', 'beard', 'massage'],
        price: '50$',
        featured: false
    },
    {
        id: 4,
        salonKey: 'salon4',
        name: 'Elite Beauty Lounge',
        image: '/assets/images/top-salon-4.png',
        rating: 4.9,
        reviews: 324,
        address: '5th Avenue, NYC',
        distance: '0.8 km',
        status: 'open',
        openTime: '8:00 AM - 10:00 PM',
        services: ['hair', 'nails', 'spa'],
        price: '30$',
        featured: true
    },
    {
        id: 5,
        salonKey: 'salon5',
        name: 'The Barber Shop',
        image: '/assets/images/top-salon-5.png',
        rating: 4.6,
        reviews: 198,
        address: 'West Village, NYC',
        distance: '1.8 km',
        status: 'open',
        openTime: '10:00 AM - 9:00 PM',
        services: ['haircut', 'shave', 'trim'],
        price: '30$',
        featured: false
    },
    {
        id: 6,
        salonKey: 'salon6',
        name: 'Serenity Spa & Salon',
        image: '/assets/images/top-salon-6.png',
        rating: 4.8,
        reviews: 276,
        address: 'Upper East Side, NYC',
        distance: '4.2 km',
        status: 'open',
        openTime: '9:00 AM - 8:00 PM',
        services: ['spa', 'massage', 'facial'],
        price: '20$',
        featured: true
    },
    {
        id: 7,
        salonKey: 'salon7',
        name: 'Chic Hair Studio',
        image: '/assets/images/top-salon-7.png',
        rating: 4.4,
        reviews: 112,
        address: 'SoHo, NYC',
        distance: '2.9 km',
        status: 'closed',
        openTime: '11:00 AM - 7:00 PM',
        services: ['haircut', 'color', 'treatment'],
        price: '60$',
        featured: false
    },
    {
        id: 8,
        salonKey: 'salon8',
        name: 'Royal Treatment Salon',
        image: '/assets/images/top-salon-8.png',
        rating: 4.7,
        reviews: 203,
        address: 'Tribeca, NYC',
        distance: '1.5 km',
        status: 'open',
        openTime: '9:00 AM - 9:00 PM',
        services: ['hair', 'makeup', 'nails'],
        price: '60$',
        featured: false
    },
];

// Salon Card Component
const SalonCard = ({ salon, viewMode, onFavorite, isFavorite }) => {
    const navigate = useNavigate();
    const { t } = useTranslation('TopRated'); 
    if (viewMode === 'list') {
        return (
            <div className="group bg-[#1a1a1a]/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:border-[var(--color-primary)]/30 transition-all duration-500 cursor-pointer hover:shadow-[0_0_40px_rgba(var(--color-primary-rgb),0.1)]" >
                <div className="flex flex-col sm:flex-row">
                    {/* Image */}
                    <div className="relative w-full sm:w-48 md:w-56 lg:w-64 h-48 sm:h-auto flex-shrink-0">
                        <img src={salon.image} alt={salon.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" /> 
                        <div className={`absolute top-3 start-3 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                            salon.status === 'open'
                                ? 'bg-emerald-500/90 text-white'
                                : 'bg-red-500/90 text-white'
                        }`}>
                        {t(`TopRated.status.${salon.status}`)}
                        </div> 
                        <button 
                            onClick={(e) => { e.stopPropagation(); onFavorite(salon.id); }}
                            className={`absolute top-3 end-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                                isFavorite 
                                    ? 'bg-[var(--color-primary)] text-black' 
                                    : 'bg-black/50 backdrop-blur-sm  hover:bg-black/70'
                            }`}
                        >
                            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} /> 
                        </button> 
                        {salon.featured && (
                            <div className="absolute bottom-3 start-3 px-2.5 py-1 bg-[var(--color-primary)] text-black text-xs font-semibold rounded-full">
                                {t('TopRated.featured')}
                            </div>
                        )}
                    </div> 
                    {/* Content */}
                    <div className="flex-1 p-4 sm:p-5 gap-3 flex flex-col justify-between">
                        <div>
                            <div className="flex items-start justify-between gap-3 mb-2">
                                <h3 className="text-md sm:text-lg font-semibold  group-hover:text-[var(--color-primary)] transition-colors">
                                    {t(`TopRated.salons.${salon.salonKey}.name`)}
                                </h3>
                                <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-full flex-shrink-0">
                                    <Star className="w-4 h-4 text-[var(--color-primary)] fill-[var(--color-primary)]" />
                                    <span className=" font-medium text-sm">{salon.rating}</span>
                                    <span className="text-white/50 text-xs">({salon.reviews})</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 justify-between flex-wrap text-white/60 text-sm mb-3">
                                <div className="flex gap-2 justify-between">
                                    <MapPin className="w-4 h-4"/>
                                <span>{t(`TopRated.salons.${salon.salonKey}.address`)}</span>
                                </div>
                                <div className="flex gap-2"> 
                                    <span className="text-[var(--color-primary)]">{salon.distance}</span>
                                </div> 
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {salon.services.map((service, idx) => (
                                    <span key={idx} className="px-2.5 py-1 bg-white/5 text-white/70 text-xs rounded-full">
                                        {t(`TopRated.serviceTypes.${service}`)}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/5">
                            <div className="flex items-center gap-2 text-white/50 text-sm">
                                <Clock className="w-4 h-4"/>
                                <span>{salon.openTime}</span>
                            </div> 
                            <span className="text-[var(--color-primary)] font-semibold">{salon.price}</span>
                        </div>
                    </div>
                </div>
            </div>
        );
    }  
    return (
        <div className="group bg-[#1a1a1a]/60 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:border-[var(--color-primary)]/30 transition-all duration-500 cursor-pointer hover:shadow-[0_0_40px_rgba(var(--color-primary-rgb),0.1)] hover:-translate-y-1">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden">
                <img src={salon.image} alt={salon.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                 
                <div className={`absolute top-3 start-3 px-2.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wide ${
                    salon.status === 'open'
                        ? 'bg-emerald-500/90 text-white'
                        : 'bg-red-500/90 text-white'
                }`}>
                    {t(`TopRated.status.${salon.status}`)}
                </div>
                 
                <button 
                    onClick={(e) => { e.stopPropagation(); onFavorite(salon.id); }}
                    className={`absolute top-3 end-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isFavorite 
                            ? 'bg-[var(--color-primary)] text-black scale-110' 
                            : 'bg-black/50 backdrop-blur-sm  hover:bg-black/70 hover:scale-110'
                    }`}
                >
                    <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                </button> 
 
                {salon.featured && (
                    <div className="absolute bottom-3 start-3 px-2.5 py-1 bg-[var(--color-primary)] text-black text-xs font-semibold rounded-full flex items-center gap-1">
                        <Star className="w-3 h-3 fill-current" />
                        {t('TopRated.featured')} 
                    </div>
                )}  
 
                <div className="absolute bottom-3 end-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-sm px-2.5 py-1 rounded-full">
                        <Clock className="w-3 h-3 text-white/70" />
                        <span className=" text-xs">{salon.openTime}</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-base font-semibold  group-hover:text-[var(--color-primary)] transition-colors line-clamp-1">
                        {t(`TopRated.salons.${salon.salonKey}.name`)}
                    </h3>
                    <div className="flex items-center gap-1 flex-shrink-0">
                        <Star className="w-4 h-4 text-[var(--color-primary)] fill-[var(--color-primary)]" />
                        <span className=" font-medium text-sm">{salon.rating}</span>
                    </div>
                </div> 
                <div className="flex items-center gap-1.5 text-white/50 text-sm mb-3">
                    <MapPin className="w-3.5 h-3.5" />
                    <span className="line-clamp-1">{t(`TopRated.salons.${salon.salonKey}.address`)}</span>
                </div> 
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/5">
                    <div className="flex items-center gap-1 text-[var(--color-primary)] text-sm">
                        <span>{salon.distance}</span>
                    </div>
                    <span className="text-white/70 font-medium">{salon.price}</span>
                </div>
            </div>
        </div>
    );
}; 
// Filter Modal Component
const FilterModal = ({ isOpen, onClose, filters, setFilters, FILTER_OPTIONS }) => {
    const { t } = useTranslation('TopRated');
    if (!isOpen) return null; 
    return (
        <>
        {/* Overlay */}
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose}/> 
        {/* Modal */}
        <div className="fixed top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-30px)] max-w-lg bg-[#1a1a1a] border border-white/10 rounded-xl z-50 max-h-[80vh] flex flex-col rtl:!right-auto rtl:!left-1/2 ">
            {/* Header - Fixed */}
            <div className="flex items-center justify-between p-4 border-b border-white/10 flex-shrink-0">
                <h3 className="text-lg font-semibold text-white">{t('TopRated.filters')}</h3>
                <button
                    onClick={onClose}
                    className="w-8 h-8 flex items-center justify-center border border-white/10 rounded-full hover:bg-white/10 transition-colors"
                >
                    <X className="w-5 h-5 text-white/70"/>
                </button>
            </div>  
            {/* Content - Scrollable */}
            <div className="p-3 sm:p-4 flex-1 overflow-y-auto space-y-3 sm:space-y-5 scrollbar-modal modal-scrollbar">
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-3">{t('TopRated.sortBy')}</label>
                    <div className="flex flex-wrap gap-2">
                        {FILTER_OPTIONS.sortBy.map((option) => (
                            <button key={option.value} onClick={() => setFilters(prev => ({ ...prev, sortBy: option.value }))}
                                className={`px-3 py-2 rounded-md text-sm transition-all text-xs sm:text-sm ${
                                    filters.sortBy === option.value
                                        ? 'bg-[var(--color-primary)] text-black font-medium'
                                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                                }`}
                            >
                                {option.label}
                            </button>
                        ))}
                    </div>
                </div> 
                {/* Price Range */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-3">{t('TopRated.priceRange')}</label>
                    <div className="flex gap-2">
                        {FILTER_OPTIONS.priceRange.map((price) => (
                            <button
                                key={price}
                                onClick={() => setFilters(prev => ({ 
                                    ...prev, 
                                    priceRange: prev.priceRange.includes(price) 
                                        ? prev.priceRange.filter(p => p !== price)
                                        : [...prev.priceRange, price]
                                }))}
                                className={`flex-1 px-1 py-2 rounded-md text-sm font-medium text-xs sm:text-sm transition-all ${
                                    filters.priceRange.includes(price)
                                        ? 'bg-[var(--color-primary)] text-black'
                                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                                }`}
                            >
                                {price}
                            </button>
                        ))}
                    </div>
                </div>  
                {/* Services */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-3">{t('TopRated.services')}</label>
                    <div className="flex flex-wrap gap-2">
                        {FILTER_OPTIONS.services.map((service) => (
                            <button
                                key={service.value}
                                onClick={() => setFilters(prev => ({
                                    ...prev,
                                    services: prev.services.includes(service.value)
                                        ? prev.services.filter(s => s !== service.value)
                                        : [...prev.services, service.value]
                                }))}
                                className={`px-3 py-2 rounded-lg text-sm transition-all text-xs sm:text-sm ${
                                    filters.services.includes(service.value)
                                        ? 'bg-[var(--color-primary)] text-black font-medium'
                                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                                }`}
                            >
                                {service.label}
                            </button>
                        ))}
                    </div>
                </div>  
                {/* Status  */}
                <div>
                    <label className="block text-white/80 text-sm font-medium mb-3">{t('TopRated.availability')}</label>
                    <div className="flex gap-2">
                        {FILTER_OPTIONS.status.map((status) => (
                            <button key={status.value} onClick={() => setFilters(prev => ({ ...prev, status: status.value }))}
                                className={`flex-1 px-2 py-2 rounded-md text-sm font-medium transition-all text-xs sm:text-sm ${
                                    filters.status === status.value
                                        ? 'bg-[var(--color-primary)] text-black'
                                        : 'bg-white/5 text-white/70 hover:bg-white/10'
                                }`}
                            >
                                {status.label}
                            </button>
                        ))}
                    </div>
                </div> 
            </div>  
            {/* Footer - Fixed */}
            <div className="flex gap-3 p-4 border-t border-white/10 flex-shrink-0">
                <button onClick={() => setFilters({ sortBy: 'Rating', priceRange: [], services: [], status: 'All' })} className="flex-1 px-1 py-3 bg-white/5  rounded-xl text-sm sm:text-base font-medium hover:bg-white/10 transition-colors" >
                    {t('TopRated.reset')}
                </button>
                <button onClick={onClose} className="flex-1 px-1 py-3 bg-[var(--color-primary)] text-black rounded-xl text-sm sm:text-base font-medium hover:opacity-90 transition-opacity" >
                    {t('TopRated.applyFilters')}
                </button>
            </div>
        </div>
        </>
    );
};

// Main Component
const TopRatedSalon = () => {
    const navigate = useNavigate();
    const { t } = useTranslation('TopRated');
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid');
    const [favorites, setFavorites] = useState([]);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [filters, setFilters] = useState({
        sortBy: 'Rating',
        priceRange: [],
        services: [],
        status: 'All'
    });

    const FILTER_OPTIONS = {
        sortBy: [
            { value: 'Rating', label: t('TopRated.filterOptions.sortBy.rating') },
            { value: 'Distance', label: t('TopRated.filterOptions.sortBy.distance') },
            { value: 'Price: Low to High', label: t('TopRated.filterOptions.sortBy.priceLowToHigh') },
            { value: 'Price: High to Low', label: t('TopRated.filterOptions.sortBy.priceHighToLow') },
            { value: 'Most Reviewed', label: t('TopRated.filterOptions.sortBy.mostReviewed') }
        ],
        priceRange: ['20$', '50$', '30$', '60$'],
        services: [
            { value: 'Haircut', label: t('TopRated.serviceTypes.haircut') },
            { value: 'Styling', label: t('TopRated.serviceTypes.styling') },
            { value: 'Color', label: t('TopRated.serviceTypes.color') },
            { value: 'Makeup', label: t('TopRated.serviceTypes.makeup') },
            { value: 'Facial', label: t('TopRated.serviceTypes.facial') },
            { value: 'Spa', label: t('TopRated.serviceTypes.spa') },
            { value: 'Massage', label: t('TopRated.serviceTypes.massage') },
            { value: 'Nails', label: t('TopRated.serviceTypes.nails') },
            { value: 'Beard', label: t('TopRated.serviceTypes.beard') },
            { value: 'Shave', label: t('TopRated.serviceTypes.shave') }
        ],
        status: [
            { value: 'All', label: t('TopRated.filterOptions.availability.all') },
            { value: 'Open Now', label: t('TopRated.filterOptions.availability.openNow') },
            { value: 'Closed', label: t('TopRated.filterOptions.availability.closed') }
        ]
    };

    const SALONS_DATA = [
        {
            id: 1,
            salonKey: 'salon1',
            name: t('TopRated.salons.salon1.name'),
            image: '/assets/images/top-salon-1.png',
            rating: 4.8,
            reviews: 256,
            address: t('TopRated.salons.salon1.address'),
            distance: '1.2 km',
            status: 'open',
            openTime: '9:00 AM - 9:00 PM',
            services: ['haircut', 'styling', 'color'],
            price: '20$',
            featured: true
        },
        {
            id: 2,
            salonKey: 'salon2',
            name: t('TopRated.salons.salon2.name'),
            image: '/assets/images/top-salon-2.png',
            rating: 4.7,
            reviews: 189,
            address: t('TopRated.salons.salon2.address'),
            distance: '2.5 km',
            status: 'open',
            openTime: '10:00 AM - 8:00 PM',
            services: ['makeup', 'facial', 'spa'],
            price: '50$',
            featured: true
        },
        {
            id: 3,
            salonKey: 'salon3',
            name: t('TopRated.salons.salon3.name'),
            image: '/assets/images/top-salon-3.png',
            rating: 4.5,
            reviews: 142,
            address: t('TopRated.salons.salon3.address'),
            distance: '3.1 km',
            status: 'closed',
            openTime: '9:00 AM - 7:00 PM',
            services: ['haircut', 'beard', 'massage'],
            price: '50$',
            featured: false
        },
        {
            id: 4,
            salonKey: 'salon4',
            name: t('TopRated.salons.salon4.name'),
            image: '/assets/images/top-salon-4.png',
            rating: 4.9,
            reviews: 324,
            address: t('TopRated.salons.salon4.address'),
            distance: '0.8 km',
            status: 'open',
            openTime: '8:00 AM - 10:00 PM',
            services: ['hair', 'nails', 'spa'],
            price: '30$',
            featured: true
        },
        {
            id: 5,
            salonKey: 'salon5',
            name: t('TopRated.salons.salon5.name'),
            image: '/assets/images/top-salon-5.png',
            rating: 4.6,
            reviews: 198,
            address: t('TopRated.salons.salon5.address'),
            distance: '1.8 km',
            status: 'open',
            openTime: '10:00 AM - 9:00 PM',
            services: ['haircut', 'shave', 'trim'],
            price: '30$',
            featured: false
        },
        {
            id: 6,
            salonKey: 'salon6',
            name: t('TopRated.salons.salon6.name'),
            image: '/assets/images/top-salon-6.png',
            rating: 4.8,
            reviews: 276,
            address: t('TopRated.salons.salon6.address'),
            distance: '4.2 km',
            status: 'open',
            openTime: '9:00 AM - 8:00 PM',
            services: ['spa', 'massage', 'facial'],
            price: '20$',
            featured: true
        },
        {
            id: 7,
            salonKey: 'salon7',
            name: t('TopRated.salons.salon7.name'),
            image: '/assets/images/top-salon-7.png',
            rating: 4.4,
            reviews: 112,
            address: t('TopRated.salons.salon7.address'),
            distance: '2.9 km',
            status: 'closed',
            openTime: '11:00 AM - 7:00 PM',
            services: ['haircut', 'color', 'treatment'],
            price: '60$',
            featured: false
        },
        {
            id: 8,
            salonKey: 'salon8',
            name: t('TopRated.salons.salon8.name'),
            image: '/assets/images/top-salon-8.png',
            rating: 4.7,
            reviews: 203,
            address: t('TopRated.salons.salon8.address'),
            distance: '1.5 km',
            status: 'open',
            openTime: '9:00 AM - 9:00 PM',
            services: ['hair', 'makeup', 'nails'],
            price: '60$',
            featured: false
        },
    ];

    // Toggle favorite
    const toggleFavorite = (id) => {
        setFavorites(prev => 
            prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
        );
    };

    // Filter salons based on search and filters
    const filteredSalons = SALONS_DATA.filter(salon => {
        const matchesSearch = salon.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            salon.address.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = filters.status === 'All' || 
                            (filters.status === 'Open Now' && salon.status === 'open') ||
                            (filters.status === 'Closed' && salon.status === 'closed');
        const matchesPrice = filters.priceRange.length === 0 || filters.priceRange.includes(salon.price);
        const matchesServices = filters.services.length === 0 || 
                               salon.services.some(s => filters.services.includes(s));
        
        return matchesSearch && matchesStatus && matchesPrice && matchesServices;
    }).sort((a, b) => {
        switch (filters.sortBy) {
            case 'Rating': return b.rating - a.rating;
            case 'Distance': return parseFloat(a.distance) - parseFloat(b.distance);
            case 'Price: Low to High': return a.price.length - b.price.length;
            case 'Price: High to Low': return b.price.length - a.price.length;
            case 'Most Reviewed': return b.reviews - a.reviews;
            default: return 0;
        }
    });

    const activeFilterCount = [
        filters.priceRange.length > 0,
        filters.services.length > 0,
        filters.status !== 'All'
    ].filter(Boolean).length;
 
    return (
        <div>  
            {/* Main Content */}
            <div className="primary-bottom-padding relative z-10">
                <div className="container mx-auto px-4">
                    <div className="backdrop-blur-xl border-b border-white/5 pt-16 sm:pt-20">
                        <div className="container mx-auto px-0">
                            <div className="flex items-center h-16 gap-2 sm:gap-4">  
                                <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                                    <ChevronLeft className="w-5 h-5  rtl:-scale-x-100" />
                                </button> 
                                {/* Title */}
                                <div className="flex flex-1 flex-col gap-1">
                                    <h1 className="text-lg sm:text-xl font-semibold sm:font-bold text-white">{t('TopRated.pageTitle')}</h1>
                                    <p className="text-white/50 text-xs sm:text-sm hidden sm:block">{t('TopRated.salonsFound', { count: filteredSalons.length })}</p>
                                </div>  
                                {/* View Toggle - Desktop */}
                                <div className="hidden md:flex items-center bg-white/5 rounded-xl p-1 border border-white/10">
                                    <button
                                        onClick={() => setViewMode('grid')}
                                        className={`p-2 rounded-lg transition-all ${
                                            viewMode === 'grid' 
                                                ? 'bg-[var(--color-primary)] text-black' 
                                                : 'text-white/50 hover:text-white'
                                        }`}
                                    >
                                    <Grid3X3 className="w-5 h-5" />
                                    </button>
                                    <button
                                        onClick={() => setViewMode('list')}
                                        className={`p-2 rounded-lg transition-all ${
                                            viewMode === 'list' 
                                                ? 'bg-[var(--color-primary)] text-black' 
                                                : 'text-white/50 hover:text-white'
                                        }`}
                                    >
                                        <LayoutList className="w-5 h-5"/>
                                    </button>
                                </div> 
                            </div>
                        </div>
                    </div>  
                    <div className="backdrop-blur-xl border-b border-white/5">
                        <div className="container mx-auto py-3 px-0">
                            <div className="flex gap-3 flex-col sm:flex-row"> 
                                <div className="flex-1 relative">
                                    <Search className="absolute start-3 sm:start-4 !top-1/2 !-translate-y-1/2 w-5 h-5 text-white/40" />
                                    <input type="text" placeholder={t('TopRated.searchPlaceholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full ps-10 sm:ps-11 pe-4 py-2 sm:py-3 bg-white/5 border border-white/10 rounded-xl  placeholder:text-white/40 focus:outline-none focus:border-[var(--color-primary)]/50 focus:ring-2 focus:ring-[var(--color-primary)]/20 transition-all"/>
                                </div>
                                <div className="flex items-center gap-3">        
                                    <button onClick={() => setIsFilterOpen(true)} className="relative flex items-center gap-2 px-2.5 sm:px-4 sm:py-3 py-2.5 bg-white/5 border border-white/10 rounded-md hover:bg-white/10 transition-colors">
                                        <SlidersHorizontal className="sm:w-5 sm:h-5 w-4 h-4" />
                                        <span className="hidden sm:inline font-medium">{t('TopRated.filters')}</span>
                                        {activeFilterCount > 0 && (
                                            <span className="absolute -top-1 -end-1 w-5 h-5 bg-[var(--color-primary)] text-black text-xs font-bold rounded-full flex items-center justify-center">
                                                {activeFilterCount}
                                            </span>
                                        )}
                                    </button> 
                                    {/* View Toggle - Mobile */}
                                    <div className="flex md:hidden items-center bg-white/5 border border-white/10 rounded-md overflow-hidden">
                                        <button
                                            onClick={() => setViewMode('grid')}
                                            className={`sm:p-3 p-2.5 transition-all ${
                                                viewMode === 'grid' 
                                                    ? 'bg-[var(--color-primary)] text-black' 
                                                    : 'text-white/50'
                                            }`}
                                        >
                                            <Grid3X3 className="w-5 h-5" />
                                        </button>
                                        <button
                                            onClick={() => setViewMode('list')}
                                            className={`sm:p-3 p-2.5 transition-all ${
                                                viewMode === 'list' 
                                                    ? 'bg-[var(--color-primary)] text-black' 
                                                    : 'text-white/50'
                                            }`}
                                        >
                                            <LayoutList className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </div> 
                            {/* Active Filters Tags */}
                            {(filters.priceRange.length > 0 || filters.services.length > 0 || filters.status !== 'All') && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {filters.status !== 'All' && (
                                        <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-xs font-medium border border-white/10 rounded-full">
                                            {filters.status}
                                            <X 
                                                className="w-3 h-3 cursor-pointer hover:opacity-70" 
                                                onClick={() => setFilters(prev => ({ ...prev, status: 'All' }))}
                                            />
                                        </span>
                                    )}
                                    {filters.priceRange.map(price => (
                                        <span key={price} className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--color-primary)]/20 text-[var(--color-primary)] border border-white/10 text-xs font-medium rounded-full">
                                            {price}
                                            <X 
                                                className="w-3 h-3 cursor-pointer hover:opacity-70" 
                                                onClick={() => setFilters(prev => ({ ...prev, priceRange: prev.priceRange.filter(p => p !== price) }))}
                                            />
                                        </span>
                                    ))}
                                    {filters.services.map(service => (
                                        <span key={service} className="inline-flex items-center gap-1 px-3 py-1.5 bg-[var(--color-primary)]/20 text-[var(--color-primary)] border border-white/10 text-xs font-medium rounded-full">
                                            {service}
                                            <X className="w-3 h-3 cursor-pointer hover:opacity-70" onClick={() => setFilters(prev => ({ ...prev, services: prev.services.filter(s => s !== service) }))} />
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    {/* Results Count Mobile */}
                    <div className="flex items-center justify-between my-4 gap-2 sm:hidden">
                        <p className="text-white/50 text-sm">{t('TopRated.salonsFound', { count: filteredSalons.length })}</p>
                        <div className="flex items-center gap-2 text-white/50 text-sm">
                            <span>{t('TopRated.sort')}</span>
                            <button className="text-[var(--color-primary)] font-medium flex items-center gap-1">
                                {filters.sortBy}
                                <ChevronDown className="w-4 h-4"/>
                            </button>
                        </div>
                    </div> 
                    {/* Salons Grid/List */}
                    {filteredSalons.length > 0 ? (
                        <div className={
                            viewMode === 'grid' 
                                ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 mt-4'
                                : 'flex flex-col gap-4'
                        }>
                            {filteredSalons.map((salon, index) => (
                                <div
                                    key={salon.id}
                                    className="animate-fadeIn"
                                    style={{ animationDelay: `${index * 50}ms` }}
                                >
                                    <SalonCard 
                                        salon={salon} 
                                        viewMode={viewMode}
                                        onFavorite={toggleFavorite}
                                        isFavorite={favorites.includes(salon.id)}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20">
                            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mb-4">
                                <Search className="w-10 h-10 text-white/20" />
                            </div>
                            <h3 className="text-xl font-semibold  mb-2">{t('TopRated.noSalonsFound')}</h3>
                            <p className="text-white/50 text-center max-w-md">
                                {t('TopRated.noSalonsMessage')}
                            </p>
                            <button
                                onClick={() => {
                                    setSearchQuery('');
                                    setFilters({ sortBy: 'Rating', priceRange: [], services: [], status: 'All' });
                                }}
                                className="mt-4 px-6 py-2.5 bg-[var(--color-primary)] text-black font-medium rounded-xl hover:opacity-90 transition-opacity"
                            >
                                {t('TopRated.clearAllFilters')}
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Filter Modal */}
            <FilterModal
                isOpen={isFilterOpen}
                onClose={() => setIsFilterOpen(false)}
                filters={filters}
                setFilters={setFilters}
                FILTER_OPTIONS={FILTER_OPTIONS}
            />

            {/* CSS for animations */}
            <style jsx>{`
                @keyframes fadeIn {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fadeIn {
                    animation: fadeIn 0.5s ease-out forwards;
                    opacity: 0;
                }
            `}</style>
        </div>
    );
};

export default TopRatedSalon;
import React, { useState, useEffect } from 'react';
import {
    ChevronLeft,
    ChevronRight,
    Search,
    Heart,
    Star,
    MapPin,
    Clock,
    Scissors,
    Sparkles,
    X,
    Check,
    Navigation,
    Filter,
    Settings,
    Image as ImageIcon
} from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Button from '../../Components/Common/Button';
import CommonBanner from '../../Components/CommonBanner';
import LocalServices from '../../Components/LocalServices';

// ============================================
// Image Quality Configuration
// ============================================
const IMAGE_QUALITY_OPTIONS = [
    { id: 'low', label: '360p', suffix: '-360', description: 'Low quality - Saves data' },
    { id: 'medium', label: '720p', suffix: '-720', description: 'Medium quality' },
    { id: 'high', label: '1080p', suffix: '-1080', description: 'High quality' },
    { id: 'original', label: 'Original', suffix: '', description: 'Best quality' },
]; 

// Helper function to get image URL based on quality
const getQualityImageUrl = (originalUrl, quality) => {
    if (!originalUrl || quality === 'original') return originalUrl;
    
    const qualityOption = IMAGE_QUALITY_OPTIONS.find(q => q.id === quality);
    if (!qualityOption) return originalUrl;
    
    const lastDotIndex = originalUrl.lastIndexOf('.');
    if (lastDotIndex === -1) return originalUrl;
    
    const basePath = originalUrl.substring(0, lastDotIndex);
    const extension = originalUrl.substring(lastDotIndex);
    
    return `${basePath}${qualityOption.suffix}${extension}`;
};

// =========== //
// Constants //
// =========== //
const SERVICE_CATEGORIES = [
    { id: 'haircut', name: 'Haircut', image: '/assets/images/service-1.png' },
    { id: 'shaving', name: 'Shaving', image: '/assets/images/service-2.png' },
    { id: 'skincare', name: 'Skincare', image: '/assets/images/service-3.png' },
    { id: 'nail', name: 'Nail Services', image: '/assets/images/service-4.png' },
    { id: 'makeup', name: 'Makeup', image: '/assets/images/service-5.png' },
    { id: 'massage', name: 'Massage', image: '/assets/images/service-6.png' },
    { id: 'waxing', name: 'Waxing', image: '/assets/images/service-7.png' },
    { id: 'hair-treatment', name: 'Hair Treatments', image: '/assets/images/service-8.png' }, 
    { id: 'waxing2', name: 'Waxing', image: '/assets/images/service-11.png' },
    { id: 'Hair Treatment', name: 'Hair Treatment', image: '/assets/images/service-12.png' },
    { id: 'Spa', name: 'Spa', image: '/assets/images/service-13.png' },
    { id: 'Other Services', name: 'Other Services', image: '/assets/images/service-14.png' },
];

const SERVICE_TYPES = [
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'kids', label: 'Kids' },
];

const HAIRCUT_STYLES_DATA = {
    women: [
        { id: 1, key: 'straightCut', name: "Straight Cut", images: ["/assets/images/women-hair-1.png"] },
        { id: 2, key: 'layerCut', name: "Layer Cut", images: ["/assets/images/women-hair-2.png"] },
        { id: 3, key: 'featherCut', name: "Feather Cut", images: ["/assets/images/women-hair-3.png"] },
        { id: 4, key: 'wolfCut', name: "Wolf Cut", images: ["/assets/images/women-hair-4.png"] },
        { id: 5, key: 'stepCut', name: "Step Cut", images: ["/assets/images/women-hair-5.png"] },
        { id: 6, key: 'uCut', name: "U - Cut", images: ["/assets/images/women-hair-6.png"] },
    ],
    men: [
        { id: 1, key: 'buzzCut', name: "Buzz Cut", images: ["/assets/images/men-hair-1.png"] },
        { id: 2, key: 'fadeCut', name: "Fade Cut", images: ["/assets/images/men-hair-2.png"] },
        { id: 3, key: 'undercut', name: "Undercut", images: ["/assets/images/men-hair-3.png"] },
        { id: 4, key: 'crewCut', name: "Crew Cut", images: ["/assets/images/men-hair-4.png"] },
        { id: 5, key: 'pompadour', name: "Pompadour", images: ["/assets/images/men-hair-4.png"] },
        { id: 6, key: 'quiff', name: "Quiff", images: ["/assets/images/men-hair-6.png"] },
    ],
    kids: [
        { id: 1, key: 'classicCut', name: "Classic Cut", images: ["/assets/images/kids-hair-1.png"] },
        { id: 2, key: 'bowlCut', name: "Bowl Cut", images: ["/assets/images/kids-hair-2.png"] },
        { id: 3, key: 'spikyCut', name: "Spiky Cut", images: ["/assets/images/kids-hair-3.png"] },
        { id: 4, key: 'sidePart', name: "Side Part", images: ["/assets/images/kids-hair-4.png"] },
        { id: 5, key: 'mohawk', name: "Mohawk", images: ["/assets/images/kids-hair-5.png"] },
    ],
};

const SALONS = [
    { id: 1, key: 'luxeCuts', name: 'LuxeCuts Studio', image: '/assets/images/gallery-1.png', rating: 4.5, address: 'Collins street, NYC', distance: '1.5 km', price: 35, isOpen: true, type: 'unisex' },
    { id: 2, key: 'glowCraft', name: 'GlowCraft Salon', image: '/assets/images/gallery-2.png', rating: 4.5, address: 'Collins street, NYC', distance: '1.5 km', price: 35, isOpen: true, type: 'women' },
    { id: 3, key: 'styleHive', name: 'StyleHive Studio', image: '/assets/images/gallery-3.png', rating: 4.5, address: 'Collins street, NYC', distance: '1.5 km', price: 35, isOpen: false, type: 'unisex' },
    { id: 4, key: 'novaCuts', name: 'NovaCuts Salon', image: '/assets/images/gallery-4.png', rating: 4.5, address: 'Collins street, NYC', distance: '1.5 km', price: 35, isOpen: true, type: 'men' },
];

// ============================================
// Filter Modal Component
// ============================================
const FilterModal = ({ isOpen, onClose, filters, setFilters }) => {
    const { t } = useTranslation('services');
    const [localFilters, setLocalFilters] = useState(filters);

    useEffect(() => {
        if (isOpen) {
            setLocalFilters(filters);
        }
    }, [isOpen, filters]);

    const handleApply = () => {
        setFilters(localFilters);
        onClose();
    };

    const handleClearAll = () => {
        setLocalFilters({
            priceRange: [20, 100],
            distance: null,
            salonType: null,
            rating: null
        });
    };
  
    // Add RTL detection state
    const [isRTL, setIsRTL] = useState(false);

    useEffect(() => {
        const checkRTL = () => {
            setIsRTL(document.documentElement.dir === 'rtl');
        };
        checkRTL(); 
        const observer = new MutationObserver(checkRTL);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] }); 
        return () => observer.disconnect();
    }, []); 

    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300" onClick={onClose}/>  
            {/* Modal */}
            <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-sm mx-auto bg-[#1a1a2e] rounded-xl z-50 overflow-hidden shadow-2xl shadow-black/50 border border-white/10 animate-modal-scale">
                {/* Header */}
                <div className="flex items-center justify-between p-4 gap-2 sm:p-5 border-b border-white/10">
                    <h3 className="text-lg font-semibold">{t('servicesContent.filter.title')}</h3>
                    <button onClick={onClose} className="w-8 h-8 flex items-center justify-center border border-white/10 rounded-full hover:bg-white/10 transition-colors" >
                        <X className="w-5 h-5 text-white/60"/>
                    </button>
                </div> 
                {/* Content */}
                <div className="p-5 space-y-4 max-h-[60vh] scrollbar-modal modal-scrollbar scrollbar-hide overflow-y-auto">
                    {/* Price Range */}
                    <div className="space-y-4">
                        <label className="text-sm text-white/40 font-medium">{t('servicesContent.filter.priceRange')}</label>
                        <div className="relative pt-2">
                            {/* Custom Range Slider Track */}
                            <div className="relative h-1 bg-white/10 rounded-full">
                                {/* Active track */} 
                                <div className="absolute h-full bg-[var(--color-primary)] rounded-full"
                                    style={isRTL ? { 
                                        right: `${((localFilters.priceRange[0] - 20) / 80) * 100}%`,
                                        left: `${100 - ((localFilters.priceRange[1] - 20) / 80) * 100}%`
                                    } : { 
                                        left: `${((localFilters.priceRange[0] - 20) / 80) * 100}%`,
                                        right: `${100 - ((localFilters.priceRange[1] - 20) / 80) * 100}%`
                                    }}
                                />
                                
                                {/* Price markers */}
                                {[20, 40, 60, 80, 100].map((price, idx) => (
                                    <div key={price} className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white/20" style={{ left: `${(idx / 4) * 100}%`, transform: 'translate(-50%, -50%)' }} />
                                ))}
                                
                                {/* Min thumb */}
                                <input type="range" min="20" max="100" step="10" value={localFilters.priceRange[0]} onChange={(e) => {
                                        const val = Math.min(Number(e.target.value), localFilters.priceRange[1] - 10);
                                        setLocalFilters(prev => ({ ...prev, priceRange: [val, prev.priceRange[1]] }));
                                    }}
                                    className="absolute w-full h-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--color-primary)] [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-[#1a1a2e] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10"
                                />
                                
                                {/* Max thumb */}
                                <input
                                    type="range"
                                    min="20"
                                    max="100"
                                    step="10"
                                    value={localFilters.priceRange[1]}
                                    onChange={(e) => {
                                        const val = Math.max(Number(e.target.value), localFilters.priceRange[0] + 10);
                                        setLocalFilters(prev => ({ ...prev, priceRange: [prev.priceRange[0], val] }));
                                    }}
                                    className="absolute w-full h-full appearance-none bg-transparent pointer-events-none [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--color-primary)] [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-[#1a1a2e] [&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:relative [&::-webkit-slider-thumb]:z-10"
                                />
                            </div> 
                            {/* Price Labels */}
                            <div className="flex justify-between mt-4 text-xs">
                                <span className="text-[var(--color-primary)] font-medium">${localFilters.priceRange[0]}</span>
                                <span className="text-white/40">$60</span>
                                <span className="text-white/40">$80</span>
                                <span className="text-[var(--color-primary)] font-medium">${localFilters.priceRange[1]}</span>
                            </div>
                        </div>
                    </div> 
                    {/* Distance */}
                    <div className="space-y-3">
                        <label className="text-sm text-white/40 font-medium">{t('servicesContent.filter.distance')}</label>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: 'within1km', label: t('servicesContent.filter.within1km') },
                                { id: 'within2km', label: t('servicesContent.filter.within2km') },
                                { id: 'within5km', label: t('servicesContent.filter.within5km') },
                            ].map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => setLocalFilters(prev => ({ 
                                        ...prev, 
                                        distance: prev.distance === option.id ? null : option.id 
                                    }))}
                                    className={`
                                        px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border
                                        ${localFilters.distance === option.id
                                            ? 'bg-[var(--color-primary)] text-black border-[var(--color-primary)]'
                                            : 'bg-transparent text-white/60 border-white/20 hover:border-white/40'
                                        }
                                    `}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div> 
                    {/* Salon Type */}
                    <div className="space-y-3">
                        <label className="text-sm text-white/40 font-medium">{t('servicesContent.filter.salonType')}</label>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: 'unisex', label: t('servicesContent.filter.unisex') },
                                { id: 'men', label: t('servicesContent.filter.men') },
                                { id: 'women', label: t('servicesContent.filter.women') },
                            ].map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => setLocalFilters(prev => ({ 
                                        ...prev, 
                                        salonType: prev.salonType === option.id ? null : option.id 
                                    }))}
                                    className={`
                                        px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border
                                        ${localFilters.salonType === option.id
                                            ? 'bg-[var(--color-primary)] text-black border-[var(--color-primary)]'
                                            : 'bg-transparent text-white/60 border-white/20 hover:border-white/40'
                                        }
                                    `}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div> 
                    {/* Rating */}
                    <div className="space-y-3">
                        <label className="text-sm text-white/40 font-medium">{t('servicesContent.filter.rating')}</label>
                        <div className="flex flex-wrap gap-2">
                            {[
                                { id: '3.5', label: '3.5+' },
                                { id: '4.0', label: '4.0+' },
                                { id: '4.5', label: '4.5+' },
                            ].map((option) => (
                                <button
                                    key={option.id}
                                    onClick={() => setLocalFilters(prev => ({ 
                                        ...prev, 
                                        rating: prev.rating === option.id ? null : option.id 
                                    }))}
                                    className={`
                                        px-3 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 border
                                        ${localFilters.rating === option.id
                                            ? 'bg-[var(--color-primary)] text-black border-[var(--color-primary)]'
                                            : 'bg-transparent text-white/60 border-white/20 hover:border-white/40'
                                        }
                                    `}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div> 
                {/* Footer Buttons */}
                <div className="flex gap-3 p-5 border-t border-white/10 bg-[#12121f]">
                    <button onClick={handleClearAll} className="flex-1 px-2 py-2 rounded-full text-sm font-semibold bg-white/10 hover:bg-white/15 transition-all duration-300 border border-white/10">
                        {t('servicesContent.filter.clearAll')}
                    </button>
                    <Button onClick={handleApply} className="flex-1">
                        {t('servicesContent.filter.apply')}
                    </Button> 
                </div>
            </div>  
        </>
    );
};

// ========================================== //
    // == Quality Selector Component == //
// ========================================= //
const QualitySelector = ({ selectedQuality, onQualityChange, isOpen, onToggle, t }) => (
    <div className="relative">
        {isOpen && (
            <div className="absolute top-full end-0 mt-2 w-56 bg-[#1a1a2e] border border-white/10 rounded-xl shadow-xl z-50 overflow-hidden">
                <div className="p-2 border-b border-white/10">
                    <p className="text-xs text-white/40 uppercase tracking-wider px-2">{t('servicesContent.imageQuality.title')}</p>
                </div>
                <div className="p-2">
                    {IMAGE_QUALITY_OPTIONS.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => {
                                onQualityChange(option.id);
                                onToggle();
                            }}
                            className={`
                                w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all
                                ${selectedQuality === option.id
                                    ? 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]'
                                    : 'hover:bg-white/5 text-white/70'
                                }
                            `}
                        >
                            <div className="flex flex-col items-start">
                                <span className="font-medium text-sm">{option.label}</span>
                                <span className="text-xs text-white/40">{option.description}</span>
                            </div>
                            {selectedQuality === option.id && (
                                <Check className="w-4 h-4" />
                            )}
                        </button>
                    ))}
                </div>
            </div>
        )}
    </div>
);
 

// Service Category Image
const CategoryIconCard = ({ category, isSelected, onSelect, imageQuality }) => (
    <button onClick={() => onSelect(category)} className="group flex flex-col items-center gap-2 sm:gap-3 transition-all duration-300" >
        <div className={`
            relative w-20 h-20 sm:w-24 sm:h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-2xl overflow-hidden 
            transition-all duration-500 ease-out transform
            ${isSelected 
                ? 'scale-105 shadow-[0_0_30px_rgba(212,168,83,0.3)]' 
                : 'hover:scale-105 hover:-translate-y-1'
            }
        `}>
            <div className={`
                absolute inset-0 transition-all duration-500
                ${isSelected 
                    ? 'bg-gradient-to-br from-[#2a2520] via-[#1f1a15] to-[#151210]' 
                    : 'bg-gradient-to-br from-[#1e1e1e] via-[#151515] to-[#0f0f0f] group-hover:from-[#252018] group-hover:via-[#1a1612] group-hover:to-[#12100e]'
                }
            `} />

            <div className={`
                absolute inset-0 rounded-2xl transition-all duration-500
                ${isSelected 
                    ? 'border-2 border-[var(--color-primary)] shadow-[inset_0_0_20px_rgba(212,168,83,0.15)]' 
                    : 'border border-white/10 group-hover:border-[var(--color-primary)]/50'
                }
            `} /> 

            <div className="absolute top-0 start-0 end-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent rounded-t-2xl" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-[var(--color-primary)]/10 via-transparent to-transparent" />

            <div className={`
                absolute -top-10 -end-10 w-20 h-20 rounded-full blur-2xl transition-all duration-500
                ${isSelected 
                    ? 'bg-[var(--color-primary)]/30' 
                    : 'bg-transparent group-hover:bg-[var(--color-primary)]/15'
                }
            `} />

            <div className="relative w-full h-full p-3 sm:p-6 flex items-center justify-center z-10">
                <img 
                    src={getQualityImageUrl(category.image, imageQuality)} 
                    alt={category.name}
                    className={`
                        h-[50px] w-[50px] xs:w-full xs:h-full object-contain transition-all duration-500 ease-out
                        ${isSelected 
                            ? 'scale-110 drop-shadow-[0_0_12px_rgba(212,168,83,0.6)] brightness-110' 
                            : 'group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(212,168,83,0.4)]'
                        }
                    `}
                    onError={(e) => { e.target.src = category.image; }}
                />
            </div>

            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent ltr:-translate-x-full ltr:group-hover:translate-x-full rtl:translate-x-full rtl:group-hover:-translate-x-full transition-all duration-700" />
           
            {isSelected && (
                <div className="absolute top-2 end-2 z-20 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-br from-[var(--color-primary)] to-[#b8923d] flex items-center justify-center shadow-lg">
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-black" strokeWidth={3} />
                </div>
            )}

            <div className={`
                absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] rounded-full transition-all duration-500
                ${isSelected 
                    ? 'w-3/4 bg-gradient-to-r from-transparent via-[var(--color-primary)] to-transparent' 
                    : 'w-0 group-hover:w-1/2 bg-gradient-to-r from-transparent via-[var(--color-primary)]/50 to-transparent'
                }
            `} />
        </div> 
        <span className={`
            text-xs sm:text-sm font-medium text-center transition-all duration-300 line-clamp-2 max-w-[100px] sm:max-w-[120px]
            ${isSelected 
                ? 'text-[var(--color-primary)] font-semibold drop-shadow-[0_0_8px_rgba(212,168,83,0.5)]' 
                : 'text-white/50 group-hover:text-white/90'
            }
        `}>
            {category.name}
        </span>
    </button>
);

// Salon Card
const SalonCard = ({ salon, onSelect, imageQuality }) => {
    const { t } = useTranslation('services');
    return (
    <div onClick={() => onSelect(salon)} className="group relative bg-[#12121f] rounded-2xl border border-white/10 hover:border-[var(--color-primary)]/30 transition-all duration-500 cursor-pointer overflow-hidden hover:shadow-xl hover:shadow-black/20 flex flex-col" >
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/5 via-transparent to-[var(--color-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" /> 
        <div className="relative w-full aspect-[4/3] overflow-hidden">
            <img
                src={getQualityImageUrl(salon.image, imageQuality)}
                alt={salon.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => { e.target.src = salon.image; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-transparent to-transparent"/>
            
            <span className={`absolute top-3 end-3 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide
                ${salon.isOpen
                    ? 'bg-green-500 text-white'
                    : 'bg-red-500/90 text-white'
                }
            `}>
                {salon.isOpen ? t('servicesContent.open') : t('servicesContent.closed')}
            </span> 
            <div className="absolute top-3 start-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                <span className="text-sm font-semibold text-white">{salon.rating}</span>
            </div>
        </div>

        <div className="relative flex-1 flex flex-col p-4">
            <h4 className="font-semibold text-base group-hover:text-[var(--color-primary)] transition-colors duration-300 mb-2">
                {salon.name}
            </h4> 
            <div className="flex items-center gap-2 text-white/50 text-sm mb-1.5">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{salon.address}</span>
            </div> 
            <div className="flex items-center gap-2 text-white/50 text-sm mb-2">
                <Navigation className="w-4 h-4 flex-shrink-0"/>
                <span>{salon.distance}</span>
            </div>  
            <div className="flex items-center justify-between pt-3 border-t border-white/5 gap-2">
                <span className="text-[var(--color-primary)] text-sm font-semibold sm:font-bold sm:text-2xl">${salon.price}</span>
                <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect(salon);
                    }}
                    className="relative px-4 py-2 bg-[var(--color-primary)] text-black text-sm font-semibold rounded-full overflow-hidden group/btn hover:shadow-lg hover:shadow-[var(--color-primary)]/20 transition-all duration-300"
                >
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent ltr:-translate-x-full ltr:group-hover/btn:translate-x-full rtl:translate-x-full rtl:group-hover/btn:-translate-x-full transition-transform duration-700" />
                    <span className="relative" onClick={() => Navigate('/booking')} >{t('servicesContent.bookNow')}</span>
                </button>
            </div>
        </div>
    </div>
    );
}; 

// Service Detail Modal //
const ServiceDetailModal = ({ service, salon, isOpen, onClose, onBookService, imageQuality }) => {
    const { t } = useTranslation('services');
    if (!isOpen || !service) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} /> 
            <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-[#1a1a2e] rounded-t-3xl sm:rounded-3xl border border-white/10 animate-slideUp">
            
                <button onClick={onClose} className="absolute top-4 end-4 z-10 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
                    <X className="w-4 h-4" />
                </button>

                <button onClick={onClose} className="absolute top-4 start-4 z-10 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors" >
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                </button>

                <div className="relative h-48 sm:h-56">
                    <img src={getQualityImageUrl(service.image, imageQuality)} alt={service.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = service.image; }} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a2e] via-transparent to-transparent" />
                </div>

                <div className="p-5">
                    <div className="flex items-start justify-between gap-3 mb-4">
                        <h2 className="text-xl font-bold">{service.name}</h2>
                        <span className="text-[var(--color-primary)] font-bold text-xl">${service.price}</span>
                    </div>

                    <p className="text-white/60 text-sm leading-relaxed mb-6">
                        {t('servicesContent.serviceDescription')}
                    </p>

                    <div className="mb-6">
                        <p className="text-white/40 text-xs uppercase tracking-wider mb-3">{t('servicesContent.offeredBy')}</p>
                        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/10">
                            <img
                                src={getQualityImageUrl(salon?.image || '/assets/images/gallery-1.png', imageQuality)}
                                alt={salon?.name || 'LuxeCuts Studio'}
                                className="w-12 h-12 rounded-xl object-cover"
                                onError={(e) => { e.target.src = salon?.image || '/assets/images/gallery-1.png'; }}
                            />
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">{t('servicesContent.openStatus')}</span>
                                    <h4 className="font-semibold text-sm">{salon?.name || 'LuxeCuts Studio'}</h4>
                                </div>
                                <p className="text-white/50 text-xs">{salon?.address || '84 Green Square, Collins street, NYC'}</p>
                                <div className="flex items-center gap-3 mt-1">
                                    <div className="flex items-center gap-1">
                                        <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                        <span className="text-xs">{salon?.rating || 4.5}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-white/40">
                                        <Navigation className="w-3 h-3" />
                                        <span className="text-xs">{salon?.distance || '1.2 Km'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <Button onClick={onBookService} className="w-full">
                        {t('servicesContent.bookService')}
                    </Button>
                </div>
            </div>
        </div>
    );
};

  // ================== //
// -- Main Component  -- //
 // ================== //
const Services = () => {
    const { t } = useTranslation('services');
    const navigate = useNavigate();

    // View States
    const [currentView, setCurrentView] = useState('categories');
    
    // Selection States
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedServiceType, setSelectedServiceType] = useState('women');
    const [selectedStyle, setSelectedStyle] = useState(null);
    const [selectedService, setSelectedService] = useState(null);
    const [favorites, setFavorites] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    
    // Modal State
    const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

    // Filter States
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState({
        priceRange: [20, 40],
        distance: 'within2km',
        salonType: 'unisex',
        rating: '4.5'
    });

    // Image Quality State 
    const [imageQuality, setImageQuality] = useState('medium');
    const [isQualitySelectorOpen, setIsQualitySelectorOpen] = useState(false);

    // Check if any filters are active
    const hasActiveFilters = filters.distance || filters.salonType || filters.rating || 
        filters.priceRange[0] !== 20 || filters.priceRange[1] !== 100;

    // Filter salons based on applied filters
    const getFilteredSalons = () => {
        return SALONS.filter(salon => {
            // Search filter
            if (searchQuery && !salon.name.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }
            
            // Price filter
            if (salon.price < filters.priceRange[0] || salon.price > filters.priceRange[1]) {
                return false;
            }
            
            // Distance filter
            if (filters.distance) {
                const salonDistance = parseFloat(salon.distance);
                if (filters.distance === 'within1km' && salonDistance > 1) return false;
                if (filters.distance === 'within2km' && salonDistance > 2) return false;
                if (filters.distance === 'within5km' && salonDistance > 5) return false;
            }
            
            // Salon type filter
            if (filters.salonType && salon.type !== filters.salonType) {
                return false;
            }
            
            // Rating filter
            if (filters.rating && salon.rating < parseFloat(filters.rating)) {
                return false;
            }
            
            return true;
        });
    };

    // Handlers
    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
        setCurrentView('services');
    };

    const handleServiceTypeSelect = (type) => {
        setSelectedServiceType(type);
    };

    const handleStyleSelect = (style) => {
        setSelectedStyle(style);
        setCurrentView('salons');
    };

    const handleServiceSelect = (service) => {
        setSelectedService(service);
        setIsDetailModalOpen(true);
    };

    const handleSalonSelect = (salon) => {
        navigate(`/salon-details`);
    };

    const handleFavoriteToggle = (serviceId) => {
        setFavorites(prev =>
            prev.includes(serviceId)
                ? prev.filter(id => id !== serviceId)
                : [...prev, serviceId]
        );
    };

    const handleBack = () => {
        if (currentView === 'salons') {
            setCurrentView('services');
            setSelectedStyle(null);
        } else if (currentView === 'services') {
            setCurrentView('categories');
            setSelectedCategory(null);
        }
    };

    const handleBookService = () => {
        setIsDetailModalOpen(false);
        navigate('/booking');
    }; 

    const filteredSalons = getFilteredSalons();

    return (
        <div className="services-page bg-[#0a0a0a]">
            {/* Common Banner */}
            <div className="relative">
                <CommonBanner height="h-[350px] sm:h-[400px] lg:h-[450px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" /> 
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{t('servicesContent.pageTitle')}</h2>
                        <p className="text-sm sm:text-base text-white/60">{t('servicesContent.pageSubtitle')}</p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto">
                {/* Quality Selector - Always visible */}
                <div className="flex items-center justify-between mb-6">
                    {currentView !== 'categories' && (
                        <button onClick={handleBack} className="flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                            <span className="text-sm">{t('servicesContent.back')}</span>
                        </button>
                    )}
                    <div className={currentView === 'categories' ? 'ms-auto' : ''}>
                        <QualitySelector
                            selectedQuality={imageQuality}
                            onQualityChange={setImageQuality}
                            isOpen={isQualitySelectorOpen}
                            onToggle={() => setIsQualitySelectorOpen(!isQualitySelectorOpen)}
                            t={t}
                        />
                    </div>
                </div> 
                {/* VIEW 1: Service Categories (Grid) */}
                {currentView === 'categories' && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="font-semibold mb-6 flex items-center gap-2">
                                <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
                                {t('servicesContent.heading')}
                            </h2>
                            <div className="grid grid-cols-3 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
                                {SERVICE_CATEGORIES.map((category) => (
                                    <CategoryIconCard
                                        key={category.id}
                                        category={{...category, name: t(`servicesContent.categories.${category.id}`)}}
                                        isSelected={selectedCategory?.id === category.id}
                                        onSelect={() => handleCategorySelect(category)}
                                        imageQuality={imageQuality}
                                    />
                                ))}
                            </div>
                        </div> 
                        <div className="h-px bg-white/10" />  
                        <LocalServices className="pt-0 primary-bottom-padding"/>  
                    </div>
                )}  
                {/* VIEW 2: Service Type & Style Selection */}
                {currentView === 'services' && (
                    <div className="space-y-4 sm:space-y-6">
                        <div className="text-center space-y-2"> 
                            <div className="inline-flex items-center gap-3 text-[var(--color-primary)]/60 text-xs tracking-[0.3em] uppercase">
                                <span className="w-8 h-px bg-white/30" />
                                {t('servicesContent.premiumGrooming')}
                                <span className="w-8 h-px bg-white/30" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-light tracking-tight">
                                {t('servicesContent.selectYourService')}
                            </h2>
                        </div> 
                        <div className="relative flex justify-center">
                            <div className="inline-flex items-center gap-1 p-1.5 bg-[#12121f]/80 backdrop-blur-xl rounded-2xl border border-white/5 shadow-2xl shadow-black/50">
                                {SERVICE_TYPES.map((type) => (
                                    <button
                                        key={type.id}
                                        onClick={() => {
                                            handleServiceTypeSelect(type.id);
                                            setSelectedStyle(null);
                                        }}
                                        className={`
                                            relative px-4 py-2 sm:px-8 sm:py-3 rounded-xl font-medium text-sm transition-all duration-500 ease-out
                                            overflow-hidden group
                                            ${selectedServiceType === type.id
                                                ? 'text-black'
                                                : 'text-white/50 hover:text-white/90'
                                            }
                                        `}
                                    >   
                                      
                                    {/* bhay = avg usage * immidiate purchase max time  */}

                                        <div className={`
                                            absolute inset-0 rounded-xl transition-all duration-500 ease-out
                                            bg-gradient-to-br from-[var(--color-primary)] via-[var(--color-primary)] to-orange-500
                                            ${selectedServiceType === type.id ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
                                        `}/> 
                                        <div className={`
                                            absolute inset-0 rounded-xl transition-all duration-300
                                            bg-white/5 opacity-0 group-hover:opacity-100
                                            ${selectedServiceType === type.id ? '!opacity-0' : ''}
                                        `}/> 
                                        {selectedServiceType === type.id && (
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent ltr:-translate-x-full rtl:translate-x-full animate-shine" />
                                        )} 
                                        <span className="relative z-10 tracking-wide">{t(`servicesContent.serviceTypes.${type.id}`)}</span>
                                    </button>
                                ))}
                            </div>
                            
                            <div className="absolute -inset-2 bg-gradient-to-r from-[var(--color-primary)]/10 via-orange-500/5 to-[var(--color-primary)]/10 rounded-3xl blur-xl -z-10" />
                        </div> 
                        <div className="space-y-4 primary-bottom-padding">
                            <div className="flex items-center gap-4">
                                <h3 className="text-xs font-medium text-white/30 uppercase tracking-[0.2em]">
                                    {t('servicesContent.selectStyle')}
                                </h3>
                                <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent rtl:bg-gradient-to-l" /> 
                            </div> 
                            <div className="space-y-3">
                                {HAIRCUT_STYLES_DATA[selectedServiceType]?.map((style, index) => (
                                    <button
                                        key={style.id}
                                        onClick={() => handleStyleSelect(style)}
                                        style={{ animationDelay: `${index * 80}ms` }}
                                        className={`
                                            group relative w-full text-start overflow-hidden rounded-2xl 
                                            transition-all duration-500 ease-out animate-fade-in-up
                                            ${selectedStyle?.id === style.id
                                                ? 'ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-[#0a0a12] scale-[1.02]'
                                                : 'hover:scale-[1.01]'
                                            }
                                        `}
                                    >
                                    <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16162a] to-[#0f0f1a]" /> 
                                    <div className={`absolute inset-0 transition-opacity duration-500 ${selectedStyle?.id === style.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`}>
                                        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-primary)]/20 via-orange-500/20 to-[var(--color-primary)]/20 blur-xl" />
                                    </div> 
                                    <div className="relative flex items-center gap-4 p-3">
                                        <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-white/10">
                                            <img src={style.images[0]} alt={style.name} className={`
                                                    w-full h-full object-cover transition-all duration-700 ease-out
                                                    ${selectedStyle?.id === style.id ? 'scale-110' : 'group-hover:scale-110'}
                                                `}
                                                loading="lazy"
                                            />
                                            <div className={`
                                                absolute inset-0 transition-all duration-500
                                                ${selectedStyle?.id === style.id 
                                                    ? 'bg-[var(--color-primary)]/10' 
                                                    : 'bg-black/20 group-hover:bg-transparent'
                                                }
                                            `} />
                                        </div>
                                        {/* Image Quality Selector */}
                                        <div className="flex-1 min-w-0">
                                            <h4 className={`
                                                font-medium text-base transition-colors duration-300
                                                ${selectedStyle?.id === style.id 
                                                    ? 'text-[var(--color-primary)]' 
                                                    : 'text-white group-hover:text-[var(--color-primary)]'
                                                }
                                            `}>
                                                {t(`servicesContent.styles.${style.key}`)}
                                            </h4>
                                        </div> 
                                        <div className={`
                                            flex items-center gap-1 transition-all duration-300 flex-shrink-0
                                            ${selectedStyle?.id === style.id ? 'opacity-100' : 'opacity-0'}
                                        `}>
                                            <svg className="w-5 h-5 text-[var(--color-primary)]" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                        </div> 
                                        <svg 
                                            className={`w-5 h-5 flex-shrink-0 transition-all duration-300 rtl:rotate-180
                                                ${selectedStyle?.id === style.id 
                                                    ? 'text-[var(--color-primary)] translate-x-0' 
                                                    : 'text-white/20 ltr:-translate-x-1 rtl:translate-x-1 ltr:group-hover:translate-x-0 rtl:group-hover:translate-x-0 group-hover:text-white/40'
                                                }
                                            `}
                                            fill="none" 
                                            viewBox="0 0 24 24" 
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}  
                {/* VIEW 3: Salons Offering Selected Style */} 
                {currentView === 'salons' && (
                    <div className="space-y-6">
                        <div className="text-center space-y-2">
                            <div className="inline-flex items-center gap-3 text-[var(--color-primary)]/60 text-xs tracking-[0.3em] uppercase">
                                <span className="w-8 h-px bg-[var(--color-primary)]/30" />
                                {t('servicesContent.findYourSalon')}
                                <span className="w-8 h-px bg-[var(--color-primary)]/30" />
                            </div>
                            <h2 className="text-2xl font-light tracking-tight">
                                {t('servicesContent.nearbySalonsTitle')}
                            </h2>
                        </div>
 
                        {/* Search Bar with Filter Button */}
                        <div className="relative group">
                            <div className="absolute -inset-1 bg-gradient-to-r from-[var(--color-primary)]/20 via-transparent to-[var(--color-primary)]/20 rounded-2xl blur-lg opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                            <div className="relative flex items-center">
                                <Search className="absolute start-4 w-5 h-5 text-white/40 transition-colors group-focus-within:text-[var(--color-primary)]" />
                                <input
                                    type="text"
                                    placeholder={t('servicesContent.searchPlaceholder')}
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full bg-[#12121f] border border-white/10 rounded-xl ps-10 sm:ps-12 pe-14 py-3 placeholder:text-white/40 focus:outline-none focus:border-[var(--color-primary)]/50 transition-all duration-300"
                                />
                                {/* Filter Button - Opens Modal */}
                                <button 
                                    onClick={() => setShowFilters(true)}
                                    className={`
                                        absolute end-3 w-8 h-8 sm:w-10 sm:h-10 rounded-md flex items-center justify-center transition-all duration-300 border border-white/20
                                    `}
                                >
                                    <Filter className="w-3.5 h-3.5 sm:w-5 sm:h-5"/>
                                    {/* Active filter indicator dot */}
                                    {hasActiveFilters && (
                                        <span className="absolute -top-1 -end-1 w-3 h-3 bg-[var(--color-primary)] rounded-full border-2 border-[#12121f]" />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Results Count */}
                        <div className="flex items-center gap-4">
                            <span className="text-xs text-white/30 uppercase tracking-wider">
                                {t('servicesContent.salonsFound', { count: filteredSalons.length })}
                            </span>
                            <div className="flex-1 h-px bg-gradient-to-r from-white/10 to-transparent rtl:bg-gradient-to-l" />
                        </div>

                        {/* Salon Cards Grid */}
                        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-4 primary-bottom-padding">
                            {filteredSalons.map((salon, index) => (
                                <div key={salon.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 80}ms` }}>
                                    <SalonCard salon={{...salon, name: t(`servicesContent.salons.${salon.key}.name`), address: t(`servicesContent.salons.${salon.key}.address`)}} onSelect={handleSalonSelect} imageQuality={imageQuality} />
                                </div>
                            ))}
                        </div> 

                        {/* Empty State */}
                        {filteredSalons.length === 0 && (
                            <div className="text-center pb-8 sm:pb-16">
                                <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 rounded-full bg-white/5 flex items-center justify-center">
                                    <Search className="w-7 h-7 sm:w-10 sm:h-10 text-white/20" />
                                </div>
                                <p className="text-white/40 text-lg mb-2">{t('servicesContent.noSalonsFound')}</p>
                                <p className="text-white/20 text-sm">{t('servicesContent.tryAdjustingFilters')}</p>
                                {hasActiveFilters && (
                                    <button
                                        onClick={() => setFilters({
                                            priceRange: [20, 100],
                                            distance: null,
                                            salonType: null,
                                            rating: null
                                        })}
                                        className="mt-4 px-4 py-2 text-sm text-[var(--color-primary)] border border-[var(--color-primary)]/30 rounded-full hover:bg-[var(--color-primary)]/10 transition-colors"
                                    >
                                        {t('servicesContent.clearAllFilters')}
                                    </button>
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
 
            {/* Service Detail Modal */}
            <ServiceDetailModal
                service={selectedService}
                salon={SALONS[0]}
                isOpen={isDetailModalOpen}
                onClose={() => setIsDetailModalOpen(false)}
                onBookService={handleBookService}
                imageQuality={imageQuality}
            />

            {/* Filter Modal */}
            <FilterModal 
                isOpen={showFilters} 
                onClose={() => setShowFilters(false)}
                filters={filters}
                setFilters={setFilters}
            />

            {/* Click outside to close quality selector */}
            {isQualitySelectorOpen && (
                <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsQualitySelectorOpen(false)}
                />
            )}
 
        </div>
    );
};

export default Services;
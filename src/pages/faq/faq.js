import React, { useState, useMemo } from 'react';
import {
    Scissors,
    ChevronDown,
    Search,
    HelpCircle, 
    CreditCard,
    Calendar,
    Sparkles,
    Shield,
    MapPin,
    Phone,
    MessageCircle
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import CommonBanner from '../../Components/CommonBanner';
 
const CATEGORY_ICONS = {
    general: <HelpCircle className="w-3.5 h-3.5 sm:w-5 sm:h-5"/>,
    services: <Scissors className="w-3.5 h-3.5 sm:w-5 sm:h-5"/>,
    booking: <Calendar className="w-3.5 h-3.5 sm:w-5 sm:h-5"/>,
    pricing: <CreditCard className="w-3.5 h-3.5 sm:w-5 sm:h-5"/>,
    policies: <Shield className="w-3.5 h-3.5 sm:w-5 sm:h-5"/>,
};

const CATEGORY_IDS = ['general', 'services', 'booking', 'pricing', 'policies'];

// ============================== // 
      // FAQ Item Component //
// ============================== //
const FAQItem = ({ question, answer, isOpen, onClick, index }) => {
    return (
        <div 
            className={`
                group relative overflow-hidden rounded-xl transition-all duration-500
                ${isOpen 
                    ? 'bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/10 ' 
                    : 'bg-[#111111] border border-white/5 hover:border-white/10'
                }
            `}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            {/* Glow Effect */}
            {isOpen && (
                <div className="absolute inset-0 bg-[var(--color-primary)]/5 blur-xl" />
            )}
            
            <button onClick={onClick} className="relative w-full px-5 py-3 flex items-center justify-between gap-2" > 
                <span className={`
                    font-medium text-start text-base md:text-lg transition-colors duration-300
                    ${isOpen ? 'text-[var(--color-primary)]' : 'text-white/90 group-hover:text-white'}
                `}>
                    {question}
                </span>
                
                <div className={`
                    flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-500
                    ${isOpen 
                        ? 'bg-[var(--color-primary)] rotate-180' 
                        : 'bg-white/5 group-hover:bg-white/10'
                    }
                `}>
                    <ChevronDown className={`w-4 h-4 transition-colors ${isOpen ? 'text-black' : 'text-white/60'}`} />
                </div>
            </button>
            
            <div className={`
                overflow-hidden transition-all duration-500 ease-out
                ${isOpen ? 'h-auto opacity-100' : 'max-h-0 opacity-0'}
            `}>
                <div className="px-6 pb-6"> 
                    <div className="absolute top-0 start-6 end-6 h-px bg-gradient-to-r from-transparent via-[var(--color-primary)]/30 to-transparent" /> 
                    <p className="text-sm lg:text-base text-white/60 leading-relaxed">
                        {answer}
                    </p>
                </div>
            </div>
        </div>
    );
};

// ===================================== // 
      // Main FAQ's Page Component //
// ===================================== //
const FAQs = () => {
    const { t } = useTranslation('Faq');
    const [activeCategory, setActiveCategory] = useState('general');
    const [openItems, setOpenItems] = useState({});
    const [searchQuery, setSearchQuery] = useState('');

    const FAQ_CATEGORIES = useMemo(() =>
        CATEGORY_IDS.map(id => ({
            id,
            label: t(`Booking.categories.${id}`),
            icon: CATEGORY_ICONS[id],
        })), [t]);

    const FAQ_DATA = useMemo(() => {
        const data = {};
        CATEGORY_IDS.forEach(id => { 
            const result = t(`Booking.faqData.${id}`, { returnObjects: true }); data[id] = Array.isArray(result) ? result : [];
        });
        return data;
    }, [t]);

    const toggleItem = (category, index) => {
        const key = `${category}-${index}`;
        setOpenItems(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    // Filter FAQs based on search // 
    const getFilteredFAQs = () => {
        if (!searchQuery.trim()) {
            return FAQ_DATA[activeCategory] || [];
        } 
        // --  -- //
        const query = searchQuery.toLowerCase();
        const allFAQs = []; 
        Object.entries(FAQ_DATA).forEach(([category, faqs]) => {
            if (!Array.isArray(faqs)) return;
            faqs.forEach((faq, index) => {
                if (
                    faq.question?.toLowerCase().includes(query) ||
                    faq.answer?.toLowerCase().includes(query)
                ) {
                    allFAQs.push({ ...faq, category, index });
                }
            });
        }); 
        return allFAQs;
    };

    const filteredFAQs = getFilteredFAQs();

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden"> 
            {/* Common Banner */}
            <div className="relative">
                <CommonBanner height="h-[350px] sm:h-[400px] lg:h-[450px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" /> 
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{t('Booking.banner.title')}</h2>
                        <p className="text-sm sm:text-base text-white/60"> {t('Booking.banner.subtitle')} </p>
                    </div>  
                </div>
            </div>      
            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden"> 
                <div className="absolute -top-40 -end-40 w-[500px] h-[500px] bg-[var(--color-primary)]/10 rounded-full blur-3xl opacity-50" />
                <div className="absolute -bottom-40 -start-40 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl opacity-30" />
                <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--color-primary)]/5 rounded-full blur-3xl opacity-30" />                 
                <div className="absolute top-32 start-[10%] opacity-5 hover:opacity-10 transition-opacity duration-1000">
                    <Scissors className="w-20 h-20 text-[var(--color-primary)]" />
                </div>
                <div className="absolute bottom-32 end-[12%] opacity-5 rotate-45">
                    <Scissors className="w-16 h-16 text-[var(--color-primary)]" />
                </div>
                <div className="absolute top-1/2 end-[5%] opacity-5 -rotate-12">
                    <Scissors className="w-12 h-12 text-[var(--color-primary)]" />
                </div> 
                {/* Grid Pattern - no directional change needed */}
                <div className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `
                            linear-gradient(to right, white 1px, transparent 1px),
                            linear-gradient(to bottom, white 1px, transparent 1px)
                        `,
                        backgroundSize: '60px 60px'
                    }}
                />
            </div> 
            {/* Hero Section */}
            <section className="relative py-5">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="text-center space-y-5"> 
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full">
                            <HelpCircle className="w-4 h-4 text-[var(--color-primary)]" />
                            <span className="text-[var(--color-primary)] text-xs sm:text-sm font-medium tracking-wider uppercase">{t('Booking.badge')}</span>
                        </div>   
                        {/* Subtitle */}
                        <p className="text-white/50 mx-auto leading-relaxed">
                            {t('Booking.heroSubtitle')}
                        </p>  
                        {/* Search Bar */}
                        <div className="max-w-xl mx-auto">
                            <div className="relative group">
                                <div className="absolute inset-0 bg-[var(--color-primary)]/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                                <div className="relative flex items-center"> 
                                    <Search className="absolute start-5 w-5 h-5 text-white/40" /> 
                                    <input
                                        type="text"
                                        placeholder={t('Booking.searchPlaceholder')}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        className="w-full ps-12 pe-6 py-3 bg-[#111111] border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-[var(--color-primary)]/50 transition-all duration-300"
                                    /> 
                                    {/* Clear Search Buton */}
                                    {searchQuery && ( 
                                        <button onClick={() => setSearchQuery('')} className="absolute end-5 text-white/40 hover:text-white transition-colors" >
                                            ✕
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>   
                    {!searchQuery && (
                        <div className="relative py-6"> 
                            <div className="flex flex-wrap justify-center gap-2">
                                {FAQ_CATEGORIES.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setActiveCategory(category.id)}
                                        className={`
                                            flex items-center gap-2 px-3 py-2 rounded-md font-medium text-xs xs:text-sm transition-all duration-300
                                            ${activeCategory === category.id
                                                ? 'bg-[var(--color-primary)] text-black shadow-lg shadow-[var(--color-primary)]/25'
                                                : 'bg-[#111111] text-white/60 border border-white/10 hover:border-white/20 hover:text-white'
                                            }
                                        `}
                                    >
                                        {category.icon}
                                        {category.label}
                                    </button>
                                ))}
                            </div> 
                        </div>
                    )} 
                    {/* Search Results Header */}
                    {searchQuery && (
                        <div className="my-3 text-center">
                            <p className="text-white/50">
                                {t('Booking.searchResults', { count: filteredFAQs.length, query: searchQuery })}
                            </p>
                        </div>
                    )} 
                    {/* FAQ Items */}
                    <div className="space-y-4">
                        {filteredFAQs.length > 0 ? (
                            filteredFAQs.map((faq, index) => {
                                const itemKey = searchQuery 
                                    ? `${faq.category}-${faq.index}` 
                                    : `${activeCategory}-${index}`; 
                                return (
                                    <FAQItem
                                        key={itemKey}
                                        question={faq.question}
                                        answer={faq.answer}
                                        isOpen={openItems[itemKey]}
                                        onClick={() => toggleItem(
                                            searchQuery ? faq.category : activeCategory, 
                                            searchQuery ? faq.index : index
                                        )}
                                        index={index}
                                    />
                                );
                            })
                        ) : (
                            <div className="text-center py-10">
                                <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#111111] flex items-center justify-center">
                                    <Search className="w-8 h-8 text-white/30" />
                                </div>
                                <h3 className="text-xl font-semibold text-white/80 mb-2">{t('Booking.noResults.title')}</h3>
                                <p className="text-white/50">{t('Booking.noResults.subtitle')}</p>
                            </div>
                        )}
                    </div> 
                </div>
            </section>  
            {/* Still Have Questions CTA */}
            <section className="relative pb-10">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] border border-white/10 p-4 sm:p-5"> 
                        <div className="absolute top-0 end-0 w-64 h-64 bg-[var(--color-primary)]/10 rounded-full blur-3xl" />
                        <div className="absolute bottom-0 start-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl"/> 
                        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-4"> 
                            <div className="text-center lg:text-start">
                                <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-white/10 bg-[var(--color-primary)]/10 rounded-full mb-4">
                                    <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
                                    <span className="text-[var(--color-primary)] text-xs font-medium uppercase tracking-wider">{t('Booking.cta.badge')}</span>
                                </div>
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-medium sm:font-semibold sm:font-bold text-white mb-3">
                                    {t('Booking.cta.title')}
                                </h2>
                                <p className="text-white/50 max-w-md">
                                    {t('Booking.cta.subtitle')}
                                </p>
                            </div> 
                            {/* Contact Options */}
                            <div className="flex flex-wrap gap-3">
                                <a href="/contact" className="group flex items-center text-sm sm:text-base gap-2 px-3 py-2.5 bg-[var(--color-primary)] rounded-xl text-black font-semibold hover:shadow-lg hover:shadow-[var(--color-primary)]/25 transition-all duration-300" >
                                    <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5"/>
                                    {t('Booking.cta.contactUs')}
                                </a>
                                <a href="tel:+1234567890" className="group flex items-center text-sm sm:text-base gap-2 px-3 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300">
                                    <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-primary)]"/>
                                    {t('Booking.cta.callUs')}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 
        </div>
    );
};

export default FAQs;
import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { 
    Scissors, 
    Shield, 
    Lock, 
    Eye, 
    Database, 
    Share2, 
    Cookie, 
    UserCheck,
    FileText,
    ChevronRight,
    MessageCircle,
    Phone,
    Mail,
    Calendar,
    CheckCircle,
    CreditCard,
    Camera,
    MapPin,
    Clock,
    Sparkles
} from 'lucide-react';

// ======================================= //
//  Privacy Policy Icons Mapping  //
// ====================================== //
const SECTION_ICONS = {
    'information-collection': <Database className="w-4 h-4 sm:w-6 sm:h-6" />,
    'information-use': <Scissors className="w-4 h-4 sm:w-6 sm:h-6" />,
    'data-protection': <Lock className="w-4 h-4 sm:w-6 sm:h-6" />,
    'data-sharing': <Share2 className="w-4 h-4 sm:w-6 sm:h-6" />,
    'cookies': <Cookie className="w-4 h-4 sm:w-6 sm:h-6" />,
    'your-rights': <UserCheck className="w-4 h-4 sm:w-6 sm:h-6" />
};

// ===================== //
// == Section Component == //
// ===================== //
const PrivacySection = ({ section, index, totalSections }) => {
    const { t } = useTranslation('Privacy');
    const [isExpanded, setIsExpanded] = useState(index === 0);

    return (
        <div className="group relative">
            {index < totalSections - 1 && (
                <div className="absolute start-8 top-24 bottom-0 w-px bg-gradient-to-b from-[var(--color-primary)]/30 via-white/5 to-transparent hidden lg:block" />
            )}

            <div className={`
                relative overflow-hidden rounded-2xl transition-all duration-500
                ${isExpanded
                    ? 'bg-gradient-to-br from-[#151515] via-[#111111] to-[#0d0d0d] border border-white/10'
                    : 'bg-[#0f0f0f] border border-white/5 hover:border-white/10'
                }
            `}>
                {isExpanded && (
                   <div className="absolute -top-20 -end-20 w-40 h-40 bg-[var(--color-primary)]/10 rounded-full blur-3xl"/>
                )}

                <button onClick={() => setIsExpanded(!isExpanded)} className="relative w-full p-3 xs:p-4 sm:p-6 flex items-center gap-3 text-start">
                    <div className={`
                        flex-shrink-0 w-8 h-8 xs:w-12 xs:h-12 sm:w-16 sm:h-16 rounded-md flex items-center justify-center transition-all duration-300
                        ${isExpanded
                            ? 'bg-[var(--color-primary)] shadow-lg shadow-[var(--color-primary)]/25'
                            : 'bg-[var(--color-primary)]/10 border border-white/10 group-hover:bg-[var(--color-primary)]/15'
                        }
                    `}>
                        <div className={isExpanded ? 'text-black' : 'text-[var(--color-primary)]'}>
                            {section.icon}
                        </div>
                    </div>

                    <div className="flex-1">
                        <h4 className={`font-semibold transition-colors duration-300 ${isExpanded ? 'text-[var(--color-primary)]' : 'group-hover:text-white/90'} `}>
                            {section.title}
                        </h4>
                        <p className="text-white/40 text-sm mt-1">
                            {t(`Booking.privacySections.${index}.pointsCovered`, { count: section.content?.length || 0 })}
                        </p>
                    </div>
 
                    <div className={`
                        flex-shrink-0 w-7 h-7 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-500 border border-white/10
                        ${isExpanded 
                            ? 'bg-[var(--color-primary)]/20 rotate-90' 
                            : 'bg-white/5 group-hover:bg-white/10'
                        }
                    `}>
                        <ChevronRight className={`w-4 h-4 sm:w-5 sm:h-5 rtl:-scale-x-100 ${isExpanded ? 'text-[var(--color-primary)]' : 'text-white/40'}`} />
                    </div>
                </button>

                {/* Content */}
                <div className={`overflow-hidden transition-all duration-500 ease-out ${isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'} `}>
                    <div className="px-3 xs:px-4 sm:px-6 pb-6"> 
                        <div className="relative flex items-center gap-4 mb-4">
                            <div className="flex-1 h-px bg-white/10"/>
                            <Scissors className="w-4 h-4 text-[var(--color-primary)]/40 rotate-90" />
                            <div className="flex-1 h-px bg-white/10" />
                        </div> 
                        <div className="grid gap-3">
                            {section.content.map((item, idx) => (
                                <div key={idx} className="flex gap-3 sm:gap-4 p-4 flex-col xs:flex-row rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors" >
                                    <div className="inline">
                                        <div className="w-6 h-6 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                                            <CheckCircle className="w-4 h-4 text-[var(--color-primary)]" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-medium mb-2">{item.subtitle}</h4>
                                        <p className="text-white/50 leading-relaxed text-sm sm:text-base">{item.text}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// ============================== //
// Main Privacy Page Component //
// ============================== //
const Privacy = () => {
    const { t } = useTranslation('Privacy');

    const PRIVACY_SECTIONS = useMemo(() => {
        const sections = t('Booking.privacySections', { returnObjects: true });
        if (!Array.isArray(sections)) return [];

        return sections.map(section => ({
            ...section,
            icon: SECTION_ICONS[section.id]
        }));
    }, [t]);

    const trustIndicators = useMemo(() => {
        const indicators = t('Booking.trustIndicators', { returnObjects: true });
        return Array.isArray(indicators) ? indicators : [];
    }, [t]);

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden">
            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden"> 
                <div className="absolute -top-40 -end-40 w-[500px] h-[500px] bg-[var(--color-primary)]/10 rounded-full blur-3xl opacity-50" />
                <div className="absolute -bottom-40 -start-40 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl opacity-30" />
                <div className="absolute top-1/2 start-1/3 w-[300px] h-[300px] bg-[var(--color-primary)]/5 rounded-full blur-3xl opacity-40" /> 
                <div className="absolute top-32 start-[8%] opacity-[0.03]">
                    <Scissors className="w-32 h-32 text-[var(--color-primary)]" />
                </div>
                <div className="absolute top-1/3 end-[5%] opacity-[0.03] rotate-45">
                    <Scissors className="w-24 h-24 text-[var(--color-primary)]" />
                </div>
                <div className="absolute bottom-40 start-[15%] opacity-[0.03] -rotate-12">
                    <Scissors className="w-20 h-20 text-[var(--color-primary)]" />
                </div> 
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-[0.015]"
                    style={{ backgroundImage: `
                            linear-gradient(to right, white 1px, transparent 1px),
                            linear-gradient(to bottom, white 1px, transparent 1px)
                        `,
                        backgroundSize: '80px 80px'
                    }}
                />
            </div>

            {/* Hero Section */}
            <section className="relative pt-20 sm:pt-24 pb-10 sm:pb-14">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center space-y-4">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-3 px-4 py-2.5 bg-[var(--color-primary)]/10 border border-white/20 rounded-full">
                            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--color-primary)]" />
                            <span className="text-[var(--color-primary)] text-xs sm:text-sm font-semibold tracking-wider uppercase">{t('Booking.hero.badge')}</span>
                        </div>
                        {/* Subtitle */}
                        <p className="text-white/50 text-sm md:text-base max-w-3xl mx-auto leading-relaxed">
                            {t('Booking.hero.subtitle')}
                        </p>
                        {/* Last Updated & Quick Actions */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full">
                                <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
                                <span className="text-white/60 text-sm">Last updated: {t('Booking.hero.lastUpdated')}</span>
                            </div>
                            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full">
                                <Clock className="w-4 h-4 text-[var(--color-primary)]" />
                                <span className="text-white/60 text-sm">{t('Booking.hero.readTime')}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Indicators */}
            <section className="relative primary-bottom-padding">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {trustIndicators.map((item, index) => {
                            const icons = [
                                <Lock className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-6 sm:h-6" />,
                                <Eye className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-6 sm:h-6" />,
                                <UserCheck className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-6 sm:h-6" />,
                                <Shield className="w-3.5 h-3.5 xs:w-4 xs:h-4 sm:w-6 sm:h-6" />
                            ];
                            return (
                                <div key={index} className="group relative p-5 sm:p-6 bg-gradient-to-br from-[#111111] to-[#0a0a0a] border border-white/5 rounded-2xl hover:border-[var(--color-primary)]/30 transition-all duration-500 overflow-hidden">
                                    {/* Hover Glow */}
                                    <div className="absolute inset-0 bg-[var(--color-primary)]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="relative">
                                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-md sm:rounded-xl bg-[var(--color-primary)]/10 border border-white/20 flex items-center justify-center mb-3 text-[var(--color-primary)] group-hover:scale-110 group-hover:bg-[var(--color-primary)] group-hover:text-black transition-all duration-300">
                                            {icons[index]}
                                        </div>
                                        <h3 className="font-semibold sm:font-bold text-sm sm:text-base mb-2">{item.title}</h3>
                                        <p className="text-white/40 text-xs sm:text-sm">{item.description}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Barber-Specific Note */}
            <section className="relative pb-5">
                <div className="container mx-auto max-w-4xl">
                    <div className="relative overflow-hidden p-6 sm:p-8 bg-gradient-to-r from-[var(--color-primary)]/10 via-[var(--color-primary)]/5 to-transparent border border-white/10 rounded-2xl">
                        <div className="absolute top-4 end-4 opacity-10">
                            <Scissors className="w-16 h-16 text-[var(--color-primary)]" />
                        </div>
                        <div className="flex items-start flex-col sm:flex-row gap-3">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-black" />
                            </div>
                            <div>
                                <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{t('Booking.barberNote.title')}</h3>
                                <p className="text-white/60 leading-relaxed">
                                    {t('Booking.barberNote.content')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 

            {/* Privacy Sections */}
            <section className="relative primary-bottom-padding">
                <div className="container mx-auto max-w-4xl">
                    <div className="space-y-4">
                        {PRIVACY_SECTIONS.map((section, index) => (
                            <PrivacySection key={section.id} section={section} index={index} totalSections={PRIVACY_SECTIONS.length} />
                        ))}
                    </div>
                </div>
            </section>  

            {/* Policy Updates Notice */}
            <section className="relative primary-bottom-padding">
                <div className="container mx-auto max-w-4xl">
                    <div className="relative overflow-hidden bg-[#0f0f0f] border border-white/5 rounded-2xl p-4 sm:p-6">
                        <div className="absolute top-0 end-0 w-32 h-32 bg-[var(--color-primary)]/5 rounded-full blur-2xl" />
                        <div className="relative sm:flex-row flex flex-col items-start gap-3">
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                                <FileText className="w-6 h-6 text-blue-400"/>
                            </div>
                            <div>
                                <h3 className="text-base sm:text-lg font-semibold sm:font-bold text-white mb-2">{t('Booking.policyUpdates.title')}</h3>
                                <p className="text-white/50 leading-relaxed">
                                    {t('Booking.policyUpdates.content')}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section> 
        </div>
    );
};

export default Privacy;
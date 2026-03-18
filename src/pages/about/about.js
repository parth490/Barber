import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
    Scissors,
    Users,
    Clock,
    Star,
    Heart,
    Sparkles,
    Play,
    Quote,
    MapPin,
    Calendar,
    Trophy,
    Target,
    Zap,
    Instagram,
    Twitter,
    ArrowRight,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';   
import CommonBanner from '../../Components/CommonBanner';
import Button from '../../Components/Common/Button';

// ================================================ //
    // About Us Page Component - RTL Compatible //
// ================================================ //
const About = () => {
    const { t } = useTranslation('About');
    const [activeValue, setActiveValue] = useState(0);
    const [countersVisible, setCountersVisible] = useState(false);
    const [hoveredMember, setHoveredMember] = useState(null);
    const statsRef = useRef(null);

    // Counter animation
    const [counters, setCounters] = useState({
        years: 0,
        clients: 0,
        barbers: 0,
        awards: 0
    });

    const finalCounters = {
        years: 15,
        clients: 50000,
        barbers: 25,
        awards: 12
    };

    // Intersection Observer for stats
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !countersVisible) {
                    setCountersVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (statsRef.current) {
            observer.observe(statsRef.current);
        }

        return () => observer.disconnect();
    }, [countersVisible]);

    // Animate counters
    useEffect(() => {
        if (countersVisible) {
            const duration = 2000;
            const steps = 60;
            const interval = duration / steps;

            let step = 0;
            const timer = setInterval(() => {
                step++;
                const progress = step / steps;
                const easeOut = 1 - Math.pow(1 - progress, 3);

                setCounters({
                    years: Math.round(finalCounters.years * easeOut),
                    clients: Math.round(finalCounters.clients * easeOut),
                    barbers: Math.round(finalCounters.barbers * easeOut),
                    awards: Math.round(finalCounters.awards * easeOut)
                });

                if (step >= steps) clearInterval(timer);
            }, interval);

            return () => clearInterval(timer);
        }
    }, [countersVisible]);

    const [isPlaying, setIsPlaying] = useState(false);
    
    const stats = useMemo(() => [
        { icon: Calendar, value: counters.years, suffix: '+', label: t('About.stats.yearsExperience') },
        { icon: Users, value: counters.clients, suffix: '+', label: t('About.stats.happyClients') },
        { icon: Scissors, value: counters.barbers, suffix: '', label: t('About.stats.expertBarbers') },
        { icon: Trophy, value: counters.awards, suffix: '', label: t('About.stats.awardsWon') },
    ], [counters.years, counters.clients, counters.barbers, counters.awards, t]);

    const values = useMemo(() => {
        const valuesData = t('About.values.items', { returnObjects: true });
        if (!Array.isArray(valuesData) || valuesData.length < 4) return [];
        return [
            { icon: Target, ...valuesData[0] },
            { icon: Heart, ...valuesData[1] },
            { icon: Users, ...valuesData[2] },
            { icon: Zap, ...valuesData[3] },
        ];
    }, [t]);

    const team = useMemo(() => {
        const teamData = t('About.team.members', { returnObjects: true });
        if (!Array.isArray(teamData) || teamData.length < 4) return [];
        return [
            { ...teamData[0], image: '/assets/images/team-1.png', social: { instagram: 'https://www.instagram.com/accounts/login', twitter: 'https://x.com' } },
            { ...teamData[1], image: '/assets/images/team-2.png', social: { instagram: 'https://www.instagram.com/accounts/login', twitter: 'https://x.com' } },
            { ...teamData[2], image: '/assets/images/team-3.png', social: { instagram: 'https://www.instagram.com/accounts/login', twitter: 'https://x.com' } },
            { ...teamData[3], image: '/assets/images/team-4.png', social: { instagram: 'https://www.instagram.com/accounts/login', twitter: 'https://x.com' } },
        ];
    }, [t]);

    const timeline = useMemo(() => {
        const items = t('About.timeline.items', { returnObjects: true });
        return Array.isArray(items) ? items : [];
    }, [t]);

    const testimonials = useMemo(() => {
        const testimonialsData = t('About.testimonials.items', { returnObjects: true });
        if (!Array.isArray(testimonialsData) || testimonialsData.length < 3) return [];
        return [
            { ...testimonialsData[0], rating: 5, image: '/assets/images/client-1.png' },
            { ...testimonialsData[1], rating: 5, image: '/assets/images/client-2.png' },
            { ...testimonialsData[2], rating: 5, image: '/assets/images/client-3.png' },
        ];
    }, [t]);

    return (
        <div className="min-h-screen bg-[#0a0a0a] overflow-hidden">
            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute -top-40 -end-40 w-[600px] h-[600px] bg-[var(--color-primary)]/5 rounded-full blur-3xl" />
                <div className="absolute top-1/2 -start-40 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-3xl" />
                <div className="absolute -bottom-40 end-1/4 w-[400px] h-[400px] bg-[var(--color-primary)]/5 rounded-full blur-3xl" />
                
                {/* Floating Elements */}
                <Scissors className="absolute z-10 opacity-40 top-40 start-[8%] w-16 h-16 text-[var(--color-primary)]/5 rotate-45" />
                <Scissors className="absolute z-10 opacity-40 bottom-60 end-[10%] w-12 h-12 text-[var(--color-primary)]/5 -rotate-12" />
            </div>

            {/* Common Banner */}
            <div className="relative sm:h-[350px]">
                <CommonBanner height="h-[350px] sm:h-[400px] lg:h-[450px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">{t('About.banner.title')}</h1>
                        <p className="text-sm sm:text-base text-white/60">{t('About.banner.subtitle')}</p>
                    </div>
                </div>
            </div>  
 
            {/* Hero Story Section */}
            <section className="hero-story-section primary-top-padding">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid lg:grid-cols-2 gap-5 lg:gap-10 items-center">
                        {/* Left - Image Collage */}
                            <div className="relative z-10">  
                                <div className="relative rounded-3xl overflow-hidden group">
                                    {!isPlaying ? (
                                        <>
                                            <img src="/assets/images/about-main.png" alt="Our Barbershop" className="w-full h-[300px] sm:h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                                                onError={(e) => { e.target.src = '/assets/images/gallery-1.png'; }}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />  
                                            {/* Play Button Overlay */}
                                            <button onClick={() => setIsPlaying(true)} className="absolute inset-0 flex items-center justify-center group/play cursor-pointer" >
                                                <div className="relative">
                                                    <div className="absolute inset-0 bg-[var(--color-primary)] rounded-full animate-ping opacity-20" />
                                                    <div className="relative w-16 h-16 bg-[var(--color-primary)] rounded-full flex items-center justify-center group-hover/play:scale-110 transition-transform duration-300 shadow-lg shadow-[var(--color-primary)]/30">
                                                        <Play className="w-6 h-6 text-black ms-1" fill="black" />
                                                    </div>
                                                </div>
                                            </button> 
                                        </>
                                    ) : (  
                                        <video src="/assets/videos/barbershop.mp4" className="w-full h-[300px] sm:h-[400px] object-cover" controls autoPlay /> 
                                    )} 
                                </div> 
                                {/* Floating Small Images */}
                                <div className="absolute -bottom-6 -end-3 xl:-end-6 w-16 h-16 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-4 border-[#0a0a0a] shadow-2xl z-20 group">
                                    <img src="/assets/images/about-small-1.png" alt="Barber at work"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={(e) => { e.target.src = '/assets/images/gallery-2.png'; }}
                                    />
                                </div> 
                                <div className="absolute -top-6 xl:-top-4 -start-2 xl:-start-4 w-24 h-24 rounded-2xl overflow-hidden border-4 border-[#0a0a0a] shadow-2xl z-20 group">
                                    <img src="/assets/images/about-small-2.png" alt="Barbershop interior"
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        onError={(e) => { e.target.src = '/assets/images/gallery-3.png'; }}
                                    />
                                </div>
                            </div>   

                        {/* Right - Content */}
                        <div className="space-y-4 sm:space-y-6">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full">
                                <Sparkles className="w-4 h-4 text-[var(--color-primary)]" />
                                <span className="text-[var(--color-primary)] text-xs sm:text-sm font-medium tracking-wide uppercase">{t('About.heroStory.badge')}</span>
                            </div>

                            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-semibold sm:font-bold leading-tight">
                                {t('About.heroStory.heading')}{' '}
                                <span className="text-[var(--color-primary)]">{t('About.heroStory.headingHighlight')}</span>
                            </h2>

                            <p className="text-white/60 leading-relaxed">
                                {t('About.heroStory.paragraph1')}
                            </p>

                            <p className="text-white/60 leading-relaxed">
                                {t('About.heroStory.paragraph2')}
                            </p>
                            
                            {/* Quick Stats */}
                            <div className="flex gap-6 sm:gap-8">
                                <div className="flex gap-1 flex-col text-center">
                                    <p className="text-2xl sm:text-3xl font-semibold sm:font-bold text-[var(--color-primary)]">15+</p>
                                    <p className="text-white/40 text-sm">{t('About.heroStory.quickStats.years')}</p>
                                </div>
                                <div className="w-px bg-white/10"/>
                                <div className="flex gap-1 flex-col text-center">
                                    <p className="text-2xl sm:text-3xl font-semibold sm:font-bold text-[var(--color-primary)]">50K+</p>
                                    <p className="text-white/40 text-sm">{t('About.heroStory.quickStats.clients')}</p>
                                </div>
                                <div className="w-px bg-white/10" />
                                <div className="flex gap-1 flex-col text-center">
                                    <p className="text-2xl sm:text-3xl font-semibold sm:font-bold text-[var(--color-primary)]">25+</p>
                                    <p className="text-white/40 text-sm">{t('About.heroStory.quickStats.experts')}</p>
                                </div>
                            </div>

                            <Button className="">
                                {t('About.heroStory.button')}
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-transform duration-300" />
                            </Button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section ref={statsRef} className="client-stats-section relative primary-bottom-padding primary-top-padding">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="relative p-6 sm:p-12 bg-gradient-to-br from-[#12121f] via-[#12121f] to-[var(--color-primary)]/5 rtl:bg-gradient-to-bl rounded-3xl border border-white/5 overflow-hidden">
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-5">
                            <div className="w-full h-full bg-[linear-gradient(var(--color-primary)_1px,transparent_1px),linear-gradient(90deg,var(--color-primary)_1px,transparent_1px)] bg-[size:40px_40px]" />
                        </div> 
                        <div className="relative grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
                            {stats.map((stat, index) => (
                                <div key={stat.label} className="text-center group" style={{ animationDelay: `${index * 100}ms` }} >
                                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 bg-[#3a3a5424] border border-white/10 group-hover:bg-[var(--color-primary)]/20 group-hover:scale-110 transition-all duration-300">
                                        <stat.icon className="w-7 h-7 text-[var(--color-primary)]" />
                                    </div>
                                    <p className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-2">
                                        {stat.value.toLocaleString()}{stat.suffix}
                                    </p>
                                    <p className="text-white/40 text-sm">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section> 

            {/* Our Values Section */}
            <section className="our-values-section relative primary-bottom-padding">
                <div className="container mx-auto max-w-6xl px-4">
                    {/* Section Header */}
                    <div className="text-center mb-5 sm:mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full mb-4">
                            <Heart className="w-4 h-4 text-[var(--color-primary)]" />
                            <span className="text-[var(--color-primary)] text-xs sm:text-sm font-medium tracking-wider uppercase">{t('About.values.badge')}</span>
                        </div>
                        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-semibold sm:font-bold mb-3">{t('About.values.heading')}</h2>
                        <p className="text-white/50 max-w-2xl mx-auto">
                            {t('About.values.subtitle')}
                        </p>
                    </div> 
                    {/* Values Grid */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                        {values.map((value, index) => (
                            <div
                                key={value.title}
                                onMouseEnter={() => setActiveValue(index)}
                                className={`
                                    group relative p-4 sm:p-6 rounded-2xl border transition-all duration-500 cursor-pointer overflow-hidden
                                    ${activeValue === index
                                        ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)]/30 scale-101'
                                        : 'bg-[#12121f] border-white/5 hover:border-white/10'
                                    }
                                `}
                            >
                                {/* Glow Effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 to-transparent rtl: bg-gradient-to-bl opacity-0 transition-opacity duration-500
                                    ${activeValue === index ? 'opacity-100' : 'group-hover:opacity-50'}
                                `} />

                                <div className="relative">
                                    <div className={`
                                        sm:w-14 sm:h-14 w-10 h-10 rounded-md sm:rounded-2xl flex items-center justify-center mb-4 transition-all duration-300
                                        ${activeValue === index
                                            ? 'bg-[var(--color-primary)] rotate-6'
                                            : 'bg-white/5 group-hover:bg-white/10'
                                        }
                                    `}>
                                        <value.icon className={`w-6 h-6 transition-colors duration-300 ${activeValue === index ? 'text-black' : 'text-[var(--color-primary)]'}`} />
                                    </div> 
                                    <h3 className={`text-lg font-semibold mb-2 transition-colors duration-300 ${activeValue === index ? 'text-[var(--color-primary)]' : 'text-white'}`}>
                                        {value.title}
                                    </h3>
                                    <p className="text-white/50 text-sm leading-relaxed">
                                        {value.description}
                                    </p>
                                </div>

                                {/* Number */}
                                <div className={`
                                    absolute top-4 end-4 text-3xl sm:text-6xl font-semibold sm:font-bold transition-all duration-300
                                    ${activeValue === index ? 'text-[var(--color-primary)]/20' : 'text-white/5'}
                                `}>
                                    {String(index + 1).padStart(2, '0')}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="timeline-section relative primary-bottom-padding">
                <div className="container mx-auto max-w-4xl px-4">
                    {/* Section Header */}
                    <div className="text-center mb-5 sm:mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full mb-4">
                            <Clock className="w-4 h-4 text-[var(--color-primary)]" />
                            <span className="text-[var(--color-primary)] text-xs sm:text-sm font-medium tracking-wider uppercase">{t('About.timeline.badge')}</span>
                        </div>
                        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-semibold sm:font-bold">{t('About.timeline.heading')}</h2>
                    </div>
                    {/* Timeline */}
                    <div className="relative">
                        {/* Timeline Line */}
                        <div className="absolute start-4 sm:start-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--color-primary)] via-[var(--color-primary)]/50 to-transparent"/>
                        <div className="space-y-4 sm:space-y-8">
                            {timeline.map((item, index) => (
                                <div key={item.year} className={`relative flex items-center gap-8 ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`} > 
                                    <div className={`flex-1 ${index % 2 === 0 ? 'sm:text-end' : 'sm:text-start'} ps-6 sm:ps-0`}>
                                        <div className="group p-5 bg-[#12121f] rounded-2xl border border-white/5 hover:border-[var(--color-primary)]/30 transition-all duration-300 hover:-translate-y-1">
                                            <span className="text-[var(--color-primary)] font-bold text-lg">{item.year}</span>
                                            <h4 className="font-semibold my-1">{item.title}</h4>
                                            <p className="text-white/50 text-sm">{item.description}</p>
                                        </div>
                                    </div>
                                    {/* Dot */}
                                    <div className="absolute start-4 sm:start-1/2 sm:-translate-x-1/2 rtl:sm:translate-x-1/2 w-4 h-4 bg-[var(--color-primary)] rounded-full border-4 border-[#0a0a0a] z-10" />
                                    {/* Empty space for alignment */}
                                    <div className="hidden sm:block flex-1" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            {/* Team Section */}
            <section className="team-section relative primary-bottom-padding">
                <div className="container mx-auto max-w-6xl px-4">
                    {/* Section Header */}
                    <div className="text-center mb-5 sm:mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full mb-4">
                            <Users className="w-4 h-4 text-[var(--color-primary)]" />
                            <span className="text-[var(--color-primary)] text-xs sm:text-sm font-medium tracking-wider uppercase">{t('About.team.badge')}</span>
                        </div>
                        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-semibold sm:font-bold mb-4">{t('About.team.heading')}</h2>
                        <p className="text-white/50 max-w-2xl mx-auto">
                            {t('About.team.subtitle')}
                        </p>
                    </div>

                    {/* Team Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {team.map((member, index) => (
                            <div
                                key={member.name}
                                onMouseEnter={() => setHoveredMember(index)}
                                onMouseLeave={() => setHoveredMember(null)}
                                className="group relative"
                            >
                                {/* Card */}
                                <div className="relative bg-[#12121f] rounded-3xl overflow-hidden border border-white/5 hover:border-[var(--color-primary)]/30 transition-all duration-500">
                                    {/* Image */}
                                    <div className="relative h-72 overflow-hidden">
                                        <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" onError={(e) => { e.target.src = '/assets/images/gallery-1.png'; }} />
                                        
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-transparent to-transparent" />
                                        
                                        {/* Social Icons - Show on Hover */}
                                        <div className={`absolute inset-0 flex items-center justify-center gap-3 bg-black/50 backdrop-blur-sm
                                            transition-all duration-300
                                            ${hoveredMember === index ? 'opacity-100' : 'opacity-0'}
                                        `}>
                                            <a href={member.social.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-black transition-all duration-300">
                                                <Instagram className="w-5 h-5" />
                                            </a>
                                            <a href={member.social.twitter} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-primary)] hover:text-black transition-all duration-300">
                                                <Twitter className="w-5 h-5" />
                                            </a>
                                        </div>

                                        {/* Experience Badge */}
                                        <div className="absolute top-4 end-4 px-3 py-1 inline-flex bg-[var(--color-primary)] rounded-full">
                                            <span className="text-black text-xs font-semibold">{member.experience}</span>
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="p-5">
                                        <h3 className="text-lg font-medium group-hover:text-[var(--color-primary)] transition-colors duration-300 mb-2">
                                            {member.name}
                                        </h3>
                                        <p className="text-[var(--color-primary)] text-sm mb-2">{member.role}</p>
                                        <p className="text-white/40 text-xs">
                                            <Scissors className="w-3 h-3 inline me-1" />
                                            {member.specialty}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="testimonials-section relative primary-bottom-padding">
                <div className="container mx-auto max-w-6xl px-4">
                    {/* Section Header */}
                    <div className="text-center mb-5 sm:mb-10">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full mb-4">
                            <Star className="w-4 h-4 text-[var(--color-primary)]" />
                            <span className="text-[var(--color-primary)] text-xs sm:text-sm font-medium tracking-wider uppercase">{t('About.testimonials.badge')}</span>
                        </div>
                        <h2 className="text-2xl xs:text-3xl sm:text-4xl font-semibold sm:font-bold">{t('About.testimonials.heading')}</h2>
                    </div>

                    {/* Testimonials Grid */}
                    <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
                        {testimonials.map((testimonial, index) => (
                            <div key={testimonial.name} className="group relative p-4 bg-[#12121f] rounded-xl border border-white/5 hover:border-[var(--color-primary)]/30 transition-all duration-500 hover:-translate-y-2" >
                                                        
                                {/* Quote Icon */}
                                <Quote className="absolute top-4 end-6 w-7 h-7 text-[var(--color-primary)]/10 group-hover:text-[var(--color-primary)]/20 transition-colors duration-300" />  

                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                    ))}
                                </div>

                                {/* Text */}
                                <p className="text-white/70 mb-4 leading-relaxed">"{testimonial.text}"</p>

                                {/* Author */}
                                <div className="flex items-center gap-2">
                                    <img
                                        src={testimonial.image}
                                        alt={testimonial.name}
                                        className="w-12 h-12 rounded-full object-cover border-2 border-[var(--color-primary)]/30"
                                        onError={(e) => { e.target.src = '/assets/images/gallery-1.png'; }}
                                    />
                                    <div className="flex gap-1 flex-col">
                                        <p className="font-medium">{testimonial.name}</p>
                                        <p className="text-white/40 text-xs ">{t('About.testimonials.verifiedClient')}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section relative primary-bottom-padding">
                <div className="container mx-auto max-w-4xl px-4">
                    <div className="relative p-5 sm:p-10 rounded-3xl overflow-hidden">
                        {/* Background */}
                        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-primary)]/20 via-[#12121f] rounded-xl sm:rounded-3xl to-purple-500/10 rtl:bg-gradient-to-bl" />
                        <div className="absolute inset-0 border border-white/20 rounded-xl sm:rounded-3xl"/> 
                        {/* Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="w-full h-full rounded-xl sm:rounded-3xl bg-[linear-gradient(60deg,var(--color-primary)_25%,transparent_25%,transparent_75%,var(--color-primary)_75%)] bg-[size:20px_20px]" />
                        </div> 
                        <div className="relative text-center">
                            <Scissors className="w-12 h-12 text-[var(--color-primary)] mx-auto mb-4 -rotate-45" />
                            <h2 className="text-2xl xs:text-3xl sm:text-4xl font-semibold sm:font-bold mb-4">{t('About.cta.heading')}</h2>
                            <p className="text-white/60 mb-4 max-w-xl mx-auto">
                                {t('About.cta.subtitle')}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <Button className="group rounded-md">
                                    {t('About.cta.bookButton')}
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 rtl:rotate-180 transition-transform duration-300" />
                                </Button>
                                <button className="px-3 py-2 text-sm sm:text-base bg-white/10 font-semibold rounded-md border border-white/10 hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2">
                                    <MapPin className="w-5 h-5" />
                                    {t('About.cta.locationButton')}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
 
        </div>
    );
};

export default About;
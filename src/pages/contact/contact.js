import React, { useState } from 'react';
import {
    Phone,
    Mail,
    MapPin,
    Clock,
    Send,
    Instagram,
    Facebook,
    Twitter,
    MessageCircle,
    Scissors,
    ChevronRight,
    ChevronDown,
    User,
    PenLine,
    CheckCircle,
    ArrowUpRight,
    Check
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import CommonBanner from '../../Components/CommonBanner';
import Button from '../../Components/Common/Button';

// ================================================ //    
    // Contact Page Component - RTL Compatible //
// ================================================ //
const ContactUs = () => {
    const { t } = useTranslation('contact');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    //  Stock Ankush //
    const [focusedField, setFocusedField] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false); 
    const [isSubjectOpen, setIsSubjectOpen] = useState(false);
    // --- Dropdown Options Delivery  --- //
    const subjectOptions = [
        { value: 'booking', label: t('contact.subjects.booking'), icon: '📅' },
        { value: 'inquiry', label: t('contact.subjects.inquiry'), icon: '❓' },
        { value: 'feedback', label: t('contact.subjects.feedback'), icon: '💬' },
        { value: 'partnership', label: t('contact.subjects.partnership'), icon: '🤝' },
        { value: 'careers', label: t('contact.subjects.careers'), icon: '💼' },
    ];  

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setIsSubmitting(false);
        setIsSubmitted(true);
        
        setTimeout(() => {
            setIsSubmitted(false);
            setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
        }, 3000);
    };
 
    const contactInfo = [
        {
            icon: Phone,
            label: t('contact.contactInfo.callUs'),
            value: t('contact.contactInfo.callValue'),
            subtext: t('contact.contactInfo.callSubtext'),
            href: 'tel:+15551234567',
            bgColor: 'bg-emerald-500',
            hoverBg: 'group-hover:bg-emerald-500/10'
        },
        {
            icon: Mail,
            label: t('contact.contactInfo.emailUs'),
            value: t('contact.contactInfo.emailValue'),
            subtext: t('contact.contactInfo.emailSubtext'),
            href: 'mailto:hello@luxecuts.com',
            bgColor: 'bg-blue-500',
            hoverBg: 'group-hover:bg-blue-500/10'
        },
        {
            icon: MapPin,
            label: t('contact.contactInfo.visitUs'),
            value: t('contact.contactInfo.visitValue'),
            subtext: t('contact.contactInfo.visitSubtext'),
            href: 'https://maps.google.com',
            bgColor: 'bg-rose-500',
            hoverBg: 'group-hover:bg-rose-500/10'
        },
        {
            icon: Clock,
            label: t('contact.contactInfo.workingHours'),
            value: t('contact.contactInfo.hoursValue'),
            subtext: t('contact.contactInfo.hoursSubtext'),
            href: null,
            bgColor: 'bg-amber-500',
            hoverBg: 'group-hover:bg-amber-500/10'
        }
    ];
 
    const socialLinks = [
        { icon: Instagram, label: t('contact.social.instagram'), href: '#', followers: '25.4K' },
        { icon: Facebook, label: t('contact.social.facebook'), href: '#', followers: '18.2K' },
        { icon: Twitter, label: t('contact.social.twitter'), href: '#', followers: '12.8K' },
        { icon: MessageCircle, label: t('contact.social.whatsapp'), href: '#', followers: t('contact.social.chat') },
    ]; 

    const faqs = [
        { q: t('contact.faqs.q1'), a: t('contact.faqs.a1') },
        { q: t('contact.faqs.q2'), a: t('contact.faqs.a2') },
        { q: t('contact.faqs.q3'), a: t('contact.faqs.a3') },
        { q: t('contact.faqs.q4'), a: t('contact.faqs.a4') },
    ];

    return (
        <div className="min-h-screen bg-[#0a0a0a] overflow-hidden">
            {/* Background Elements */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                {/* Gradient Orbs */}
                <div className="absolute -top-40 -end-40 w-[500px] h-[500px] bg-[var(--color-primary)]/10 rounded-full blur-3xl opacity-50" />
                <div className="absolute -bottom-40 -start-40 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-3xl opacity-30" /> 
                {/* Floating Scissors */}
                <div className="absolute top-32 start-[10%] opacity-5 hover:opacity-10 transition-opacity duration-1000">
                    <Scissors className="w-20 h-20 text-[var(--color-primary)]" />
                </div>
                <div className="absolute bottom-32 end-[12%] opacity-5 rotate-45">
                    <Scissors className="w-16 h-16 text-[var(--color-primary)]"/>
                </div>
            </div>

            {/* Common Banner */}
            <div className="relative">
                <CommonBanner height="h-[350px] sm:h-[400px] lg:h-[450px]"/>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" /> 
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{t('contact.pageTitle')}</h2>
                        <p className="text-sm sm:text-base text-white/60">{t('contact.pageSubtitle')}</p>
                    </div>
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative pt-5 pb-5 ">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="text-center space-y-5"> 
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 rounded-full">
                            <span className="w-2 h-2 bg-[var(--color-primary)] rounded-full animate-pulse" />
                            <span className="text-[var(--color-primary)] text-sm font-medium tracking-wider uppercase">{t('contact.badge')}</span>
                        </div>  
                        {/* Subtitle */}
                        <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                            {t('contact.heroSubtitle')}
                        </p> 
                        {/* Decorative Line */} 
                       <div className="flex items-center justify-center gap-4">
                            <div className="w-16 h-[2px] bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]/50" />
                            <Scissors className="w-5 h-5 text-[var(--color-primary)] -rotate-45 drop-shadow-[0_0_6px_var(--color-primary)]" />
                            <div className="w-16 h-[2px] bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]/50" />
                        </div>
                    </div>
                </div>
            </section> 
             
            {/* Contact Info Cards */}
            <section className="relative py-4 sm:py-8">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                        {contactInfo.map((info) => {
                            const CardWrapper = info.href ? 'a' : 'div';
                            return (
                                <CardWrapper
                                    key={info.label}
                                    href={info.href}
                                    target={info.href?.startsWith('http') ? '_blank' : undefined}
                                    rel={info.href?.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    className={`
                                        group relative p-5 bg-[#12121f] rounded-2xl border border-white/5 overflow-hidden 
                                        transition-all duration-500 
                                        hover:border-[var(--color-primary)]/30 
                                        hover:-translate-y-1 
                                        hover:shadow-xl hover:shadow-black/30
                                        ${info.href ? 'cursor-pointer' : ''}
                                    `}
                                >   
                                {/* Background Glow on Hover */}
                                <div className={`absolute inset-0 ${info.hoverBg} opacity-0 transition-opacity duration-500`} />
                                
                                {/* Icon */}
                                <div className={`
                                    relative w-12 h-12 rounded-xl ${info.bgColor} 
                                    flex items-center justify-center mb-4 
                                    group-hover:scale-110 group-hover:rotate-3 
                                    transition-all duration-500 shadow-lg
                                `}>
                                    <info.icon className="w-5 h-5 text-white" />
                                </div>
                                
                                {/* Content */}
                                <div className="relative">
                                    <p className="text-white/40 text-xs uppercase tracking-wider mb-1">{info.label}</p>
                                    <p className="font-semibold mb-1 group-hover:text-[var(--color-primary)] transition-colors duration-300">
                                        {info.value}
                                    </p>
                                    <p className="text-white/30 text-sm">{info.subtext}</p>
                                </div>

                                {/* Arrow */}
                                {info.href && (
                                    <div className="absolute top-4 end-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:bg-[var(--color-primary)]/20">
                                        <ArrowUpRight className="w-4 h-4 text-[var(--color-primary)] rtl:-scale-x-100" />
                                    </div>
                                )}
                                </CardWrapper> 
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Main Content - Form & Map */}
            <section className="contect-content relative pb-6">
                <div className="container mx-auto max-w-6xl px-4">
                    <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 gap-5">
                        {/* Contact Form */}
                        <div className="col-span-3 lg:col-span-3">
                            <div className="relative p-4 lg:p-8 bg-[#12121f] rounded-2xl border border-white/5 overflow-hidden">
                                {/* Decorative Corner */}
                                <div className="absolute top-0 end-0 w-32 h-32 bg-gradient-to-br from-[var(--color-primary)]/20 to-transparent ltr:rounded-bl-full rtl:rounded-br-full" /> 
                                {/* Form Header */}
                                <div className="relative mb-6">
                                    <h2 className="text-xl sm:text-2xl font-semibold sm:font-bold mb-2">{t('contact.form.title')}</h2>
                                    <p className="text-white/40 text-sm">{t('contact.form.subtitle')}</p>
                                </div> 
                                {/* Success State */}
                                {isSubmitted ? (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mb-4">
                                            <CheckCircle className="w-8 h-8 text-green-500" />
                                        </div>
                                        <h3 className="text-lg font-semibold mb-2">{t('contact.success.title')}</h3>
                                        <p className="text-white/40 text-center text-sm">{t('contact.success.message')}</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="relative space-y-3 lg:space-y-5 z-10">
                                        {/* Name & Email Row */}
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            {/* Name Input */}
                                            <div className="relative group">
                                                <label className={`
                                                    absolute start-4 rounded-full transition-all duration-300 pointer-events-none z-10
                                                    ${focusedField === 'name' || formData.name 
                                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#12121f] px-2' 
                                                        : 'top-3.5 text-white/40 text-sm'
                                                    }
                                                `}>
                                                    {t('contact.form.yourName')}
                                                </label>
                                                <User className={`
                                                    absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300
                                                    ${focusedField === 'name' || formData.name ? 'opacity-0 scale-75' : 'opacity-100'}
                                                `} />
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('name')}
                                                    onBlur={() => setFocusedField(null)}
                                                    className={`
                                                        w-full bg-transparent border rounded-xl px-4 py-3 
                                                        focus:outline-none transition-all duration-300
                                                        [&:-webkit-autofill]:!bg-transparent
                                                        [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                                                        [&:-webkit-autofill]:[transition:background-color_5000s_ease-in-out_0s]
                                                        ${focusedField === 'name' || formData.name
                                                            ? 'border-[var(--color-primary)]' 
                                                            : 'border-white/10 hover:border-white/20'
                                                        }
                                                    `}
                                                    required
                                                />
                                            </div> 
                                            {/* Email Input */}
                                            <div className="relative group">
                                                <label className={`
                                                    absolute start-4 transition-all duration-300 pointer-events-none z-10
                                                    ${focusedField === 'email' || formData.email 
                                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#12121f] px-2' 
                                                        : 'top-3.5 text-white/40 text-sm'
                                                    }
                                                `}>
                                                    {t('contact.form.emailAddress')}
                                                </label>
                                                <Mail className={`
                                                    absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300
                                                    ${focusedField === 'email' || formData.email ? 'opacity-0 scale-75' : 'opacity-100'}
                                                `} />
                                               
                                                <input 
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('email')}
                                                    onBlur={() => setFocusedField(null)}
                                                    className={`
                                                        w-full bg-transparent border rounded-xl px-4 py-3 
                                                        focus:outline-none transition-all duration-300
                                                        [&:-webkit-autofill]:!bg-transparent
                                                        [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                                                        [&:-webkit-autofill]:[transition:background-color_5000s_ease-in-out_0s]
                                                        ${focusedField === 'email' || formData.email
                                                            ? 'border-[var(--color-primary)]' 
                                                            : 'border-white/10 hover:border-white/20'
                                                        }
                                                    `}
                                                    required
                                                />
                                            </div>
                                        </div> 
                                        {/* Phone & Subject Row */}
                                        <div className="grid sm:grid-cols-2 gap-4">
                                            {/* Phone Input */}
                                            <div className="relative group">
                                                <label className={`
                                                    absolute start-4 transition-all duration-300 pointer-events-none z-10
                                                    ${focusedField === 'phone' || formData.phone 
                                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#12121f] px-2' 
                                                        : 'top-3.5 text-white/40 text-sm'
                                                    }
                                                `}>
                                                    {t('contact.form.phoneNumber')}
                                                </label>
                                                <Phone className={`
                                                    absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300
                                                    ${focusedField === 'phone' || formData.phone ? 'opacity-0 scale-75' : 'opacity-100'}
                                                `} />
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    onFocus={() => setFocusedField('phone')}
                                                    onBlur={() => setFocusedField(null)}
                                                    className={`
                                                        w-full bg-transparent border rounded-xl px-4 py-3 
                                                        focus:outline-none transition-all duration-300
                                                        [&:-webkit-autofill]:!bg-transparent rtl:text-right
                                                        [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                                                        [&:-webkit-autofill]:[transition:background-color_5000s_ease-in-out_0s]
                                                        ${focusedField === 'phone' || formData.phone
                                                            ? 'border-[var(--color-primary)]' 
                                                            : 'border-white/10 hover:border-white/20'
                                                        }
                                                    `}
                                                />
                                            </div>

                                            {/* Subject Dropdown - Custom */}
                                            <div className="relative">
                                                {/* Label */}
                                                <label className={`
                                                    absolute start-4 transition-all duration-300 pointer-events-none z-20
                                                    ${isSubjectOpen || formData.subject 
                                                        ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#12121f] px-2' 
                                                        : 'top-3.5 text-white/40 text-sm'
                                                    }
                                                `}>
                                                    {t('contact.form.subject')}
                                                </label>

                                                {/* Dropdown Trigger */}
                                                <button
                                                    type="button"
                                                    onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                                                    className={`
                                                        w-full bg-transparent border rounded-xl px-4 py-3.5 text-start
                                                        focus:outline-none transition-all duration-300 cursor-pointer
                                                        flex items-center justify-between
                                                        ${isSubjectOpen || formData.subject
                                                            ? 'border-[var(--color-primary)]' 
                                                            : 'border-white/10 hover:border-white/20'
                                                        }
                                                    `}
                                                >
                                                    <span className={formData.subject ? 'text-sm' : 'text-transparent text-sm'}>
                                                        {formData.subject 
                                                            ? subjectOptions.find(opt => opt.value === formData.subject)?.label 
                                                            : t('contact.select')
                                                        }
                                                    </span>
                                                    <ChevronDown className={`
                                                        w-5 h-5 transition-all duration-300
                                                        ${isSubjectOpen 
                                                            ? 'rotate-180 text-[var(--color-primary)]' 
                                                            : 'text-white/30'
                                                        }
                                                    `} />
                                                </button>

                                                {/* Dropdown Menu */}
                                                {isSubjectOpen && (
                                                    <>
                                                        {/* Backdrop to close dropdown */}
                                                        <div className="fixed inset-0 z-30" onClick={() => setIsSubjectOpen(false)} /> 
                                                        <div className="absolute top-full start-0 end-0 mt-2 z-40">
                                                            <div className="bg-[#1a1a2e] border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-black/50">
                                                                {/* Header */}
                                                                <div className="px-4 py-2.5 border-b border-white/5 bg-white/5">
                                                                    <p className="text-xs text-white/40 uppercase tracking-wider font-medium">{t('contact.selectSubject')}</p>
                                                                </div> 
                                                                {/* Options */}
                                                                <div className="py-1 max-h-48 overflow-y-auto scrollbar-modal modal-scrollbar">
                                                                    {subjectOptions.map((option) => (
                                                                        <button
                                                                            key={option.value}
                                                                            type="button"
                                                                            onClick={() => {
                                                                                setFormData(prev => ({ ...prev, subject: option.value }));
                                                                                setIsSubjectOpen(false);
                                                                            }}
                                                                            className={`
                                                                                w-full px-3 py-3 flex items-center gap-2 text-start
                                                                                transition-all duration-200 
                                                                                ${formData.subject === option.value 
                                                                                    ? 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]' 
                                                                                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                                                                                }
                                                                            `}
                                                                        >
                                                                            <span className="text-base w-6 text-center">{option.icon}</span>
                                                                            <span className="flex-1 font-medium text-[13px] sm:text-sm">{option.label}</span>
                                                                            {formData.subject === option.value && (
                                                                                <Check className="w-4 h-4 text-[var(--color-primary)]" />
                                                                            )}
                                                                        </button>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}
 
                                                {/* Hidden input for form validation */}
                                                <input type="hidden" name="subject" value={formData.subject} required />
                                            </div>
                                        </div> 
                                        {/* Message Textarea */}
                                        <div className="relative group">
                                            <label className={`
                                                absolute start-4 transition-all duration-300 pointer-events-none z-10
                                                ${focusedField === 'message' || formData.message 
                                                    ? '-top-2.5 text-xs text-[var(--color-primary)] bg-[#12121f] px-2' 
                                                    : 'top-3.5 text-white/40 text-sm'
                                                }
                                            `}>
                                                {t('contact.form.yourMessage')}
                                            </label>
                                            <PenLine className={`
                                                absolute end-4 top-3.5 w-5 h-5 text-white/30 transition-all duration-300
                                                ${focusedField === 'message' || formData.message ? 'opacity-0 scale-75' : 'opacity-100'}
                                            `} />
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleInputChange}
                                                onFocus={() => setFocusedField('message')}
                                                onBlur={() => setFocusedField(null)}
                                                rows={4}
                                                className={`
                                                    w-full bg-transparent border rounded-xl px-4 py-3 
                                                    focus:outline-none transition-all duration-300 resize-none
                                                    [&:-webkit-autofill]:!bg-transparent
                                                    [&:-webkit-autofill]:[-webkit-text-fill-color:white]
                                                    [&:-webkit-autofill]:[transition:background-color_5000s_ease-in-out_0s]
                                                    ${focusedField === 'message' || formData.message
                                                        ? 'border-[var(--color-primary)]' 
                                                        : 'border-white/10 hover:border-white/20'
                                                    }
                                                `}
                                                required
                                            />
                                        </div> 
                                        {/* Submit Button */}
                                        <Button type="submit" disabled={isSubmitting} className="w-full">
                                            <span className="relative flex items-center justify-center gap-2">
                                                {isSubmitting ? (
                                                    <>
                                                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                                        {t('contact.form.sending')}
                                                    </>
                                                ) : (
                                                    <>
                                                        {t('contact.form.sendButton')}
                                                        <Send className="w-4 h-4 transition-transform duration-300 rtl:-scale-x-100" />
                                                    </>
                                                )}
                                            </span>
                                        </Button>
                                    </form>
                                )}
                            </div>
                        </div> 
                        {/* Right Column - Map & Social */}
                        <div className="col-span-3 lg:col-span-2 space-y-5"> 
                            {/* Map Section */}
                            <div className="relative h-[280px] lg:h-[300px] rounded-3xl overflow-hidden border border-white/5 group bg-[#12121f]">
                                {/* Google Maps Embed */}
                                <iframe
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-73.9855!3d40.7580!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zLocation!5e0!3m2!1sen!2sus!4v1699000000000"
                                    width="100%"
                                    height="100%"
                                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    title={t('contact.map.locationMap')}
                                    className="absolute inset-0"
                                />  
                                {/* Dark Overlay for better text visibility */}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent pointer-events-none" /> 
                                {/* Location Pin Marker */}
                                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                    <div className="relative">
                                        {/* Pulse Rings */}
                                        <div className="absolute -inset-4 rounded-full bg-[var(--color-primary)]/20 animate-ping" />
                                        <div className="absolute -inset-2 rounded-full bg-[var(--color-primary)]/30 animate-pulse" />
                                        {/* Pin */}
                                        <div className="relative w-10 h-10 bg-[var(--color-primary)] rounded-full flex items-center justify-center shadow-lg shadow-[var(--color-primary)]/50">
                                            <MapPin className="w-5 h-5 text-black" />
                                        </div>
                                    </div> 
                                    {/* Name */}
                                    <p className="font-semibold mb-1">{t('contact.map.studioName')}</p>
                                </div> 
                                {/* Overlay Info */} 
                                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent">
                                    <p className="font-semibold mb-1">{t('contact.map.studioName')}</p>
                                    <p className="text-white/50 text-sm">{t('contact.map.address')}</p>
                                </div> 
                                {/* Open in Maps Button */}
                                <a href="https://www.google.com/maps/dir/?api=1&destination=40.7580,-73.9855" target="_blank" rel="noopener noreferrer" className=" absolute top-4 end-4 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium border border-white/10 hover:bg-[var(--color-primary)] hover:text-black hover:border-[var(--color-primary)] transition-all duration-300 flex items-center gap-2" >
                                    {t('contact.map.openMaps')} <ArrowUpRight className="w-4 h-4 rtl:-scale-x-100" />
                                </a>
                            </div>  
                            {/* Social Links */}
                            <div className="p-4 sm:p-5 bg-[#12121f] rounded-2xl border border-white/5">
                                <h3 className="text-lg font-semibold mb-4">{t('contact.social.followUs')}</h3>
                                <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 md:grid-cols-2 gap-3">
                                    {socialLinks.map((social) => (
                                        <a key={social.label} href={social.href} className="group flex items-center gap-2 md:gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/5 transition-all duration-300 " >
                                        <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center group-hover:bg-[var(--color-primary)] group-hover:scale-110 transition-all duration-300 ">
                                            <social.icon className="w-4 h-4 group-hover:text-black transition-colors duration-300"/>
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium group-hover:text-[var(--color-primary)] transition-colors duration-300 mb-1">
                                                {social.label}
                                            </p>
                                            <p className="text-white/40 text-xs">{social.followers}</p>
                                        </div>
                                        </a>
                                    ))}
                                </div>
                            </div> 
                            {/* Quick Contact CTA */}
                            <div className="relative p-4 rounded-xl overflow-hidden border border-white/10">
                                <h3 className="text-lg font-semibold mb-2">{t('contact.quickContact.title')}</h3>
                                <p className="text-white/50 text-sm mb-4">{t('contact.quickContact.subtitle')}</p>
                                <a href="tel:+15551234567" className="group flex items-center justify-center gap-3 w-full py-3 px-3 bg-white/10 hover:bg-white/20 rounded-xl border border-white/10 transition-all duration-300" >
                                    <Phone className="w-5 h-5 text-[var(--color-primary)]" />
                                    <span className="text-sm sm:text-base font-medium sm:font-semibold">{t('contact.contactInfo.callValue')}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>  
        </div>
    );
};

export default ContactUs;
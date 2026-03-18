import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
import {
    Phone,
    Mail,
    Facebook,
    Instagram,
    Twitter,
    ChevronDown,
} from "lucide-react";


const SOCIAL_LINKS = [
    { icon: Facebook, href: 'https://facebook.com/yourusername' },
    { icon: Instagram, href: 'https://instagram.com/yourusername' },
    { icon: Twitter, href: 'https://twitter.com/yourusername' },
];

// Accordion Item
const AccordionItem = ({ title, isOpen, onClick, children }) => (
    <div>
        <button onClick={onClick} className="w-full flex items-center justify-between gap-2" >
            <span className="text-[15px] sm:text-md font-medium sm:font-semibold">{title}</span>
            <ChevronDown className={`w-5 h-5 text-white/50 transition-transform ${ isOpen ? "rotate-180" : "" }`} />
        </button>
        <div className={`overflow-hidden transition-all duration-300 ${ isOpen ? "max-h-96" : "max-h-0" }`}>
            {children}
        </div>
    </div>
);

const FooterCompact = () => {
    const [open, setOpen] = useState(null);
    const year = new Date().getFullYear();
    const { t } = useTranslation('navigation');

    const NAV_LINKS = useMemo(() => [
        { to: "/", label: t('header.home') },
        { to: "/services", label: t('header.services') },
        { to: "/about", label: t('header.aboutUs') },
        { to: "/contact", label: t('header.contactUs') },
    ], [t]);

    const LEGAL_LINKS = useMemo(() => [
        { to: "/privacy", label: t('header.privacyPolicy') },
    ], [t]);

    return (
        <footer className="bg-[#0a0a0a] border-t border-white/10">
            <div className="container mx-auto px-4 py-4 sm:py-8"> 
                {/* ======== MOBILE ACCORDION ======== */}
                <div className="lg:hidden space-y-3"> 
                    {/* About */}
                    <AccordionItem title={t('footer.aboutTitle')} isOpen={open === "about"} onClick={() => setOpen(open === "about" ? null : "about")} >
                        <p className="text-white/60 text-sm my-2">
                            {t('footer.aboutDescription')}
                        </p>
                        {/* Contact Dutien Info */}
                        <div className="space-y-3">
                            <a href="tel:+1234567890" className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)]" >
                                <Phone className="w-4 h-4" />
                                <span className="text-sm">+1 (234) 567-890</span>
                            </a>
                            <a href="mailto:info@barbershop.com" className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)]" >
                                <Mail className="w-4 h-4" />
                                <span className="text-sm">
                                    info@barbershop.com
                                </span>
                            </a>
                        </div>
                    </AccordionItem>

                    {/* Pages */}
                    <AccordionItem
                        title={t('footer.pagesTitle')}
                        isOpen={open === "pages"}
                        onClick={() => setOpen(open === "pages" ? null : "pages")}
                    >
                        <nav className="flex flex-col gap-2 xs:gap-3 mt-2">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-sm text-white/60 hover:text-[var(--color-primary)]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </AccordionItem>

                    {/* Legal */}
                    <AccordionItem
                        title={t('footer.legalTitle')}
                        isOpen={open === "legal"}
                        onClick={() => setOpen(open === "legal" ? null : "legal")}
                    >
                        <nav className="flex flex-col gap-2 xs:gap-3 mt-2">
                            {LEGAL_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-sm text-white/60 hover:text-[var(--color-primary)]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </AccordionItem>

                    {/* Social */}
                    <AccordionItem title={t('footer.contactTitle')} isOpen={open === "social"} onClick={() => setOpen(open === "social" ? null : "social")}>
                        <div className="flex gap-2 mt-3">
                            {SOCIAL_LINKS.map((social, i) => (
                                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 hover:bg-[var(--color-primary)] flex items-center justify-center transition-all group" >
                                    <social.icon className="w-4 h-4 text-white group-hover:text-black transition-colors" />
                                </a>
                            ))}
                        </div>
                    </AccordionItem>
                </div>

                {/* ================= DESKTOP GRID ================= */}
                <div className="hidden lg:grid grid-cols-4 gap-8"> 
                    {/* Logo + About */}
                    <div>
                        <img
                            src="/assets/images/logo.png"
                            alt="logo"
                            className="w-24 mb-4"
                        />
                        <p className="text-white/60 text-sm mb-4">
                            {t('footer.aboutDescription')}
                        </p>
                        <div className="space-y-3">
                            <a
                                href="tel:+1234567890"
                                className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)]"
                            >
                                <Phone className="w-4 h-4" />
                                <span className="text-sm">
                                    +1 (234) 567-890
                                </span>
                            </a>
                            <a
                                href="mailto:info@barbershop.com"
                                className="flex items-center gap-3 text-white/70 hover:text-[var(--color-primary)]"
                            >
                                <Mail className="w-4 h-4" />
                                <span className="text-sm">
                                    info@barbershop.com
                                </span>
                            </a>
                        </div>
                    </div>  
                    {/* Pages */}
                    <div className="lg:ms-14">
                        <h4 className="text-white text-sm font-semibold mb-4 uppercase">
                            {t('footer.pagesTitle')}
                        </h4>
                        <nav className="flex flex-col gap-3">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-sm text-white/60 hover:text-[var(--color-primary)]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div> 
                    {/* Legal */}
                    <div className="lg:ms-14">
                        <h4 className="text-white text-sm font-semibold mb-4 uppercase">
                            {t('footer.legalTitle')}
                        </h4>
                        <nav className="flex flex-col gap-3">
                            {LEGAL_LINKS.map((link) => (
                                <Link
                                    key={link.to}
                                    to={link.to}
                                    className="text-sm text-white/60 hover:text-[var(--color-primary)]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </div> 
                    {/* Social */}
                    <div className="lg:ms-14">
                        <h4 className="text-white text-sm font-semibold mb-4 uppercase">
                            {t('footer.contactTitle')}
                        </h4>
                        <div className="flex gap-3">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[var(--color-primary)] flex items-center justify-center transition-all"
                                >
                                    <Icon className="w-4 h-4 text-white hover:text-black" />
                                </a>
                            ))}
                        </div>
                    </div> 
                </div>

                {/* ================= COPYRIGHT ================= */}
                <div className="border-t border-white/10 mt-4 sm:mt-6 pt-4 text-center">
                    <p className="text-white/40 text-sm">
                        {t('footer.copyright', { year })}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default FooterCompact;

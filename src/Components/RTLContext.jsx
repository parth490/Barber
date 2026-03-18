// src/context/RTLContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const RTLContext = createContext();

// RTL languages
const RTL_LANGUAGES = ['ar', 'ur'];

export const RTLProvider = ({ children }) => {
    const { i18n } = useTranslation();
    const [isRTL, setIsRTL] = useState(() => {
        return localStorage.getItem('direction') === 'rtl';
    });

    // Initialize language from localStorage or default
    useEffect(() => {
        const savedLanguage = localStorage.getItem('i18nextLng');
        if (savedLanguage && i18n.language !== savedLanguage) {
            i18n.changeLanguage(savedLanguage);
        }
    }, [i18n]);

    // Sync direction with language
    useEffect(() => {
        const isRTLLanguage = RTL_LANGUAGES.includes(i18n.language);
        setIsRTL(isRTLLanguage);
        document.documentElement.dir = isRTLLanguage ? 'rtl' : 'ltr';
        document.documentElement.lang = i18n.language;
        localStorage.setItem('direction', isRTLLanguage ? 'rtl' : 'ltr');
    }, [i18n.language]);

    const toggleDirection = () => setIsRTL(prev => !prev);

    const setDirection = (direction) => {
        setIsRTL(direction === 'rtl');
    };

    const changeLanguage = async (lng) => {
        await i18n.changeLanguage(lng);
        // Direction updates automatically via useEffect above
    };

    return (
        <RTLContext.Provider value={{
            isRTL,
            toggleDirection,
            setDirection,
            setIsRTL,
            changeLanguage,
            currentLanguage: i18n.language
        }}>
            {children}
        </RTLContext.Provider>
    );
};

export const useRTL = () => {
    const context = useContext(RTLContext);
    if (!context) {
        throw new Error('useRTL must be used within RTLProvider');
    }
    return context;
};

export default RTLContext;
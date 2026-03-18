import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { useRTL } from './RTLContext';

const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰' },
  { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' }
];

// Languaege Selector //

const LanguageSelector = () => {
  const { changeLanguage, currentLanguage } = useRTL();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null); 
  const currentLang = LANGUAGES.find(lang => lang.code === currentLanguage) || LANGUAGES[0];  
  const handleLanguageChange = (code) => {
    changeLanguage(code);
    setIsOpen(false);
  }; 
 
// Click outside to close dropdown //
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside, true);
    return () => document.removeEventListener('click', handleClickOutside, true);
}, [isOpen]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-1 py-1 px-2 sm:py-2 bg-[var(--color-primary)] text-black rounded-lg hover:opacity-90 transition-all" >
        <span className="block sm:hidden">{currentLang.flag}</span>
        <span className="text-sm hidden sm:inline">{currentLang.nativeName}</span>
        <ChevronDown className={`w-3 h-3 sm:w-4 sm:h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button> 
      {isOpen && ( 
        <div className="absolute end-[-120px] sm:end-0 top-12 bg-[#1a1a1a] border border-white/10 rounded-md shadow-xl py-2 min-w-[200px] max-h-[300px] modal-scrollbar overflow-x-auto scrollbar-hide z-50">
        {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageChange(lang.code)}
              className={`w-full flex items-center gap-3 px-4 py-2 text-white hover:text-black hover:bg-gray-100 transition-colors ${
                currentLanguage === lang.code ? 'text-black' : ''
              }`}
            >
              <span className="text-xl block sm:hidden">{lang.flag}</span>
              <span className="text-sm">{lang.nativeName}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;

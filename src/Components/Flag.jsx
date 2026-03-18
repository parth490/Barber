import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

function Flag({ value, onChange, name }) {
    const countries = [
        { code: '+91', flag: '/assets/images/india-flag.webp', name: 'India' },
        { code: '+1', flag: '/assets/images/usa-flag.webp', name: 'USA' },
        { code: '+44', flag: '/assets/images/uk-flag.webp', name: 'UK' },
        { code: '+61', flag: '/assets/images/canada-flag.webp', name: 'CANADA' },
    ];

    const [isOpen, setIsOpen] = useState(false);
    const selectedCountry = countries.find(c => c.code === value);

    const handleSelect = (code) => {
        onChange({ target: { name, value: code } });
        setIsOpen(false);
    };

    return (
        <div className="relative flex h-full">
            {/* Selected Flag Button */}
            <div onClick={() => setIsOpen(!isOpen)}
                className="w-full bg-dark-black border border-white/10 rounded-lg px-2 py-2 flex items-center justify-center gap-2 focus:outline-none focus:border-primary transition-colors duration-300 cursor-pointer"
                stopPropagation={false}
            >
            <img
                src={selectedCountry?.flag}
                alt={selectedCountry?.name}
                className="sm:w-8 sm:h-6 h-5 w-6 object-cover rounded"
            />
            <ChevronDown className={`w-4 h-4 text-white/60 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
            </div>

            {/* Dropdown Menu */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />

                    {/* Dropdown */}
                    <div className="absolute top-full left-0 mt-2 w-full bg-[#252525] border border-white/10 rounded-lg z-20 shadow-xl max-h-48 overflow-y-auto">
                        {countries.map((country) => (
                            <div
                                key={country.code}
                                onClick={() => handleSelect(country.code)}
                                className={`w-full p-2 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors duration-200 ${value === country.code ? 'bg-white/5' : ''}`}>
                                <img
                                    src={country.flag}
                                    alt={country.name}
                                    className="w-8 h-6 object-cover rounded"
                                />
                            </div>
                        ))}
                    </div> 
                </>
            )}
        </div>
    );
}

export default Flag;
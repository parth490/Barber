// Components/Common/OtpInput.jsx
import { useRef } from 'react';

function OtpInput({ otp, setOtp, disabled = false, length = 4 }) {
    const inputRefs = useRef([]);

    const handleChange = (index, value) => {
        if (value && !/^\d$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        if (value && index < length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (index, e) => {
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData('text');
        const numbersOnly = pastedData.replace(/\D/g, '').slice(0, length);

        if (numbersOnly.length === 0) return;

        const newOtp = [...Array(length)].map((_, i) => numbersOnly[i] || '');
        setOtp(newOtp);

        if (numbersOnly.length < length) {
            inputRefs.current[numbersOnly.length]?.focus();
        } else {
            inputRefs.current[length - 1]?.blur();
        }
    };

    return (
        <div className="flex gap-3 justify-center">
            {otp.map((digit, index) => (
                <input
                    key={index}
                    ref={(el) => (inputRefs.current[index] = el)}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    onPaste={handlePaste}
                    disabled={disabled}
                    className="w-12 h-12 sm:w-16 sm:h-16 bg-[rgba(0,0,0,0.1)] rounded-lg border border-[rgba(255,255,255,0.25)] text-white text-20 sm:text-24 font-semibold text-center focus:outline-none focus:border-[var(--color-primary)] transition-all duration-300 disabled:opacity-50"
                    required
                />
            ))}
        </div>
    );
}

export default OtpInput;
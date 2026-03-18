// Pages/Auth/SignUp.jsx
import { useState, useEffect, useMemo } from 'react';
import { toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Flag from '../../Components/Flag';
import FormInput from '../../Components/Common/FormInput';
import Button from '../../Components/Common/Button';
import OtpInput from '../../Components/Common/OtpInput';
import { register, verifyOtp, resendOtp } from '../../Store/Services/services';
import { Eye, EyeOff, ChevronLeft, ChevronRight } from 'lucide-react';

function SignUp() {
    const navigate = useNavigate();
    const { t } = useTranslation('SignUp');

    // Steps: 'form' | 'otp'
    const [step, setStep] = useState('form');

    const [formData, setFormData] = useState({
        firstName: '', lastName: '', email: '', countryCode: '+91', mobile: '', agreeTerms: false
    });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    // OTP State
    const [otp, setOtp] = useState(['', '', '', '']);
    const [isVerifying, setIsVerifying] = useState(false);
    const [isResending, setIsResending] = useState(false);

    // Timer State
    const [resendTimer, setResendTimer] = useState(0);

    // Slider State
    const [currentSlide, setCurrentSlide] = useState(0);

    const slides = useMemo(() => [
        {
            image: '/assets/images/barber-bg-image.png',
            title: t('SignUp.slider.slide1Title'),
            subtitle: t('SignUp.slider.slide1Subtitle')
        },
        {
            image: '/assets/images/barber-bg-img.png',
            title: t('SignUp.slider.slide2Title'),
            subtitle: t('SignUp.slider.slide2Subtitle')
        },
        {
            image: '/assets/images/barber-bg-img-3.png',
            title: t('SignUp.slider.slide3Title'),
            subtitle: t('SignUp.slider.slide3Subtitle')
        }
    ], [t]);

    // Auto slide effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    // Timer countdown effect
    useEffect(() => {
        let interval;
        if (resendTimer > 0) {
            interval = setInterval(() => {
                setResendTimer(prev => prev - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [resendTimer]);

    // Start timer when OTP step begins
    useEffect(() => {
        if (step === 'otp') {
            setResendTimer(30);
        }
    }, [step]);

    // Auto-verify when all OTP digits are filled
    useEffect(() => {
        if (step === 'otp') {
            const otpCode = otp.join('');
            if (otpCode.length === 4 && otp.every(digit => digit !== '')) {
                handleVerifyOtp(otpCode);
            }
        }
    }, [otp, step]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setErrors(prev => ({ ...prev, [name]: '' }));

        if (name === 'mobile') {
            let mobileValue = value.replace(/[^0-9]/g, '').slice(0, 10);
            setFormData(prev => ({ ...prev, mobile: mobileValue }));
            return;
        }

        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.firstName.trim()) newErrors.firstName = t('SignUp.errors.firstNameRequired');
        if (!formData.lastName.trim()) newErrors.lastName = t('SignUp.errors.lastNameRequired');
        if (!formData.email.trim()) {
            newErrors.email = t('SignUp.errors.emailRequired');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = t('SignUp.errors.emailInvalid');
        }
        if (!formData.mobile.trim()) newErrors.mobile = t('SignUp.errors.mobileRequired');
        if (!formData.agreeTerms) newErrors.agreeTerms = t('SignUp.errors.termsRequired');

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const payload = {
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            mobile: formData.mobile,
            password: "Password@123"
        };

        try {
            setLoading(true);
            const res = await register(payload);
            toast.success(res.data.Message || 'OTP sent to your email!');
            setStep('otp');
        } catch (error) {
            toast.error(error.response?.data?.Message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (otpCode) => {
        if (isVerifying) return;
        setIsVerifying(true);

        const payload = {
            email: formData.email,
            otp: otpCode
        };

        try {
            const res = await verifyOtp(payload);
            toast.success(res.data.Message || 'Account verified successfully!');
            navigate('/login');
        } catch (error) {
            toast.error(error.response?.data?.Message || 'OTP verification failed');
            setOtp(['', '', '', '']);
        } finally {
            setIsVerifying(false);
        }
    };

    const handleResendOtp = async () => {
        if (isResending || resendTimer > 0) return;
        setIsResending(true);

        try {
            const res = await resendOtp({ email: formData.email });
            toast.success(res.data.Message || 'OTP sent successfully!');
            setOtp(['', '', '', '']);
            setResendTimer(30);
        } catch (error) {
            toast.error(error.response?.data?.Message || 'Failed to resend OTP');
        } finally {
            setIsResending(false);
        }
    };

    const handleBackToForm = () => {
        setStep('form');
        setOtp(['', '', '', '']);
        setResendTimer(0);
    };

    const formatTimer = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0
            ? `${mins}:${secs.toString().padStart(2, '0')}`
            : `${secs}s`;
    };

    const nextSlide = () => setCurrentSlide(prev => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="min-h-screen flex bg-[#0a0a0a]">
            {/* Left Side - Image Slider */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                {/* Slides */}
                {slides.map((slide, index) => (
                    <div key={index} className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${currentSlide === index ? 'opacity-100' : 'opacity-0'}`}>
                        <img src={slide.image} alt={slide.title} className="w-full h-full object-cover"/>
                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
                    </div>
                ))} 

                {/* Logo */}
                <div className="absolute top-8 left-8 z-20">
                    <a href="/" className="flex items-center gap-3">
                        <img src="/assets/images/logo.png" className="h-10 object-contain" alt="Logo" />
                    </a>
                </div> 
                
                {/* Content at Bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                    <div className="max-w-md">
                        <h2 className="text-white text-3xl xl:text-4xl font-bold mb-3 transition-all duration-500">
                            {slides[currentSlide].title}
                        </h2>
                        <p className="text-white/70 text-base xl:text-lg mb-6">
                            {slides[currentSlide].subtitle}
                        </p>

                        {/* Slider Controls */}
                        <div className="flex items-center gap-4">
                            {/* Dots */}
                            <div className="flex gap-2">
                                {slides.map((_, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setCurrentSlide(index)}
                                        className={`h-2 rounded-full transition-all duration-300 ${
                                            currentSlide === index 
                                                ? 'w-8 bg-[var(--color-primary)]' 
                                                : 'w-2 bg-white/40 hover:bg-white/60'
                                        }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col min-h-screen bg-[#111111]">
                {/* Top Bar with Sign In Button */}
                <div className="flex justify-between items-center p-3 gap-2 border-b border-white/10">
                    {/* Mobile Logo */}
                    <div className="lg:hidden">
                        <a href="/" className="flex items-center">
                            <img 
                                src="/assets/images/logo.png" 
                                className="h-8 object-contain" 
                                alt="Logo" 
                            />
                        </a>
                    </div>
                    <div className="hidden lg:block"/> 
                    <Link to="/login" className="px-6 py-2.5 bg-[var(--color-primary)] text-[var(--color-primary-default-text)] text-sm font-medium rounded-full hover:opacity-90 transition-all">
                        {t('SignUp.topBar.signIn')}
                    </Link>
                </div>

                {/* Form Content */}
                <div className="flex-1 flex items-center justify-center px-4 py-4">
                    <div className="w-full max-w-lg p-4 sm:p-5 rounded-2xl border border-white/10">
                        {/* Header */}
                        <div className="mb-4">
                            <h1 className="text-center text-xl sm:text-2xl md:text-3xl font-semibopld mb-2">
                                {step === 'form' ? t('SignUp.form.title') : t('SignUp.otp.title')}
                            </h1>
                            <p className="text-center text-white/50 text-sm sm:text-base">
                                {step === 'form'
                                    ? t('SignUp.form.subtitle')
                                    : <>{t('SignUp.otp.subtitle')} <span className="text-[var(--color-primary)] font-medium">{formData.email}</span></>
                                }
                            </p>
                        </div>

                        {/* STEP: Registration Form */}
                        {step === 'form' && (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {/* First Name */}
                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">
                                            {t('SignUp.form.firstName')}
                                        </label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={formData.firstName}
                                            onChange={handleChange}
                                            placeholder={t('SignUp.form.firstNamePlaceholder')}
                                            className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all ${
                                                errors.firstName ? 'border-red-500' : 'border-white/10'
                                            }`}
                                        />
                                        {errors.firstName && (
                                            <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>
                                        )}
                                    </div> 
                                    {/* Last Name */}
                                    <div>
                                        <label className="block text-white/80 text-sm font-medium mb-2">
                                            {t('SignUp.form.lastName')}
                                        </label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={formData.lastName}
                                            onChange={handleChange}
                                            placeholder={t('SignUp.form.lastNamePlaceholder')}
                                            className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all ${
                                                errors.lastName ? 'border-red-500' : 'border-white/10'
                                            }`}
                                        />
                                        {errors.lastName && (
                                            <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>
                                        )}
                                    </div>
                                </div> 
                                {/* Email */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">
                                        {t('SignUp.form.email')}
                                    </label>
                                    <input
                                        type="text"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder={t('SignUp.form.emailPlaceholder')}
                                        className={`w-full px-4 py-3 bg-white/5 border rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all ${
                                            errors.email ? 'border-red-500' : 'border-white/10'
                                        }`}
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                                    )}
                                </div>

                                {/* Mobile Number */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">
                                        {t('SignUp.form.mobile')}
                                    </label>
                                    <div className="flex gap-2">
                                        <div className="w-18 sm:w-20">
                                            <Flag
                                                className="!bg-white/5 !border-white/10 !text-white"
                                                name="countryCode"
                                                value={formData.countryCode}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        <div className="flex-1 text-sm sm:text-base">
                                            <input
                                                type="tel"
                                                name="mobile"
                                                value={formData.mobile}
                                                onChange={handleChange}
                                                placeholder={t('SignUp.form.mobilePlaceholder')}
                                                className={`flex-1 px-4 py-3 bg-white/5 border w-full rounded-lg text-white text-sm placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-transparent transition-all ${
                                                    errors.mobile ? 'border-red-500' : 'border-white/10'
                                                }`}
                                            />
                                        </div>
                                    </div>
                                    {errors.mobile && (
                                        <p className="text-red-500 text-xs mt-1">{errors.mobile}</p>
                                    )}
                                </div>
                                                    
                                {/* Terms Checkbox */} 
                                <div className="flex gap-2">
                                    <div className="relative inline-flex flex-shrink-0 ">
                                        <input type="checkbox" name="agreeTerms" id="agreeTerms" checked={formData.agreeTerms} onChange={handleChange} className="sr-only" />
                                        <div
                                            onClick={() => handleChange({
                                                target: { name: 'agreeTerms', type: 'checkbox', checked: !formData.agreeTerms }
                                            })}
                                            className={`w-4 h-4 border-2 mt-0.5 rounded cursor-pointer flex items-center justify-center transition-all duration-200 ${
                                                formData.agreeTerms 
                                                    ? 'bg-[var(--color-primary)] border-[var(--color-primary)]' 
                                                    : 'border-white/30 bg-transparent hover:border-white/50'
                                            }`}
                                        >
                                            {formData.agreeTerms && (
                                                <svg className="w-3 h-3 text-[var(--color-primary-default-text)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                    </div>
                                    <label htmlFor="agreeTerms" className="text-white/50 text-sm cursor-pointer leading-relaxed">
                                        {t('SignUp.form.agreeWith')}{' '}
                                        <Link to="/privacy" className="text-[var(--color-primary)] hover:underline font-medium">{t('SignUp.form.termsOfUse')}</Link>
                                        {' '}{t('SignUp.form.and')}{' '}
                                        <Link to="/privacy" className="text-[var(--color-primary)] hover:underline font-medium">{t('SignUp.form.privacyPolicy')}</Link>
                                    </label>
                                </div>
                                {errors.agreeTerms && (
                                    <p className="text-red-500 text-xs mt-2">{errors.agreeTerms}</p>
                                )} 

                                {/* Submit Button */}
                                <Button type="submit" disabled={loading} className="w-full rounded-lg">
                                    {loading ? t('SignUp.form.pleaseWait') : t('SignUp.form.signUp')}
                                </Button>

                                {/* Divider */}
                                <div className="relative my-6">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center text-sm">
                                        <span className="px-4 bg-[#111111] text-white/40">{t('SignUp.form.instantSignUp')}</span>
                                    </div>
                                </div>
 
                                {/* Social Buttons */}
                                <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
                                    <button type="button" className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-white hover:bg-white/10 hover:border-white/20 transition-all">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                                        </svg>
                                        {t('SignUp.form.continueWithGoogle')}
                                    </button>
                                    <button type="button" className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-sm font-medium text-white hover:bg-white/10 hover:border-white/20 transition-all" >
                                        <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                        </svg>
                                        {t('SignUp.form.continueWithFacebook')}
                                    </button>
                                </div>
                            </form>
                        )}

                        {/* STEP: OTP Verification */}
                        {step === 'otp' && (
                            <form onSubmit={(e) => { e.preventDefault(); handleVerifyOtp(otp.join('')); }} className="space-y-6">
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-4 text-center">
                                        {t('SignUp.otp.enterCode')}
                                    </label>
                                    <OtpInput otp={otp} setOtp={setOtp} disabled={isVerifying} />
                                </div>
                                <Button
                                    type="submit"
                                    disabled={isVerifying || otp.some(d => d === '')}
                                    className="w-full rounded-lg"
                                >
                                    {isVerifying ? t('SignUp.otp.verifying') : t('SignUp.otp.verifyOtp')}
                                </Button>
                                <div className="flex items-center justify-between text-sm">
                                    <button type="button" onClick={handleBackToForm} className="text-white/50 hover:text-white transition-colors flex items-center gap-1" >
                                        <ChevronLeft className="w-4 h-4" />
                                        {t('SignUp.otp.back')}
                                    </button>
                                    {resendTimer > 0 ? (
                                        <span className="text-white/40">
                                            {t('SignUp.otp.resendIn')} <span className="text-white/60 font-medium">{formatTimer(resendTimer)}</span>
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleResendOtp}
                                            disabled={isResending}
                                            className="text-[var(--color-primary)] hover:underline font-semibold disabled:opacity-50"
                                        >
                                            {isResending ? t('SignUp.otp.sending') : t('SignUp.otp.resendOtp')}
                                        </button>
                                    )}
                                </div>
                            </form>
                        )} 

                        {/* Sign In Link */}
                        <p className="text-center text-white/50 text-sm mt-3">
                            {t('SignUp.footer.alreadyHaveAccount')}{' '}
                            <Link to="/login" className="ms-1 text-[var(--color-primary)] hover:underline font-semibold">
                                {t('SignUp.footer.signIn')}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignUp;
// Pages/Auth/Login.jsx
import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import Flag from '../../Components/Flag';
import FormInput from '../../Components/Common/FormInput';
import Button from '../../Components/Common/Button';
import OtpInput from '../../Components/Common/OtpInput';
import { login, verifyOtp, resendOtp } from '../../Store/Services/services';
import { ChevronLeft } from 'lucide-react';

function Login() {
    const navigate = useNavigate();
    const { t } = useTranslation('login');

    // Steps: 'form' | 'otp'
    const [step, setStep] = useState('form');

    const [formData, setFormData] = useState({
        countryCode: '+91',
        mobile: '',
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
            image: '/assets/images/barber-bg-img.png',
            title: t('login.slider.slide1Title'),
            subtitle: t('login.slider.slide1Subtitle')
        },
        {
            image: '/assets/images/barber-bg-img.png',
            title: t('login.slider.slide2Title'),
            subtitle: t('login.slider.slide2Subtitle')
        },
        {
            image: '/assets/images/barber-bg-img.png',
            title: t('login.slider.slide3Title'),
            subtitle: t('login.slider.slide3Subtitle')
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
        const { name, value } = e.target;
        let finalValue = value;

        if (name === 'mobile') {
            finalValue = value.replace(/[^0-9]/g, '').slice(0, 10);
        }

        setFormData((prev) => ({ ...prev, [name]: finalValue }));
        setErrors((prev) => ({ ...prev, [name]: '' }));
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.mobile.trim()) {
            newErrors.mobile = t('login.errors.mobileRequired');
        } else if (!/^\d+$/.test(formData.mobile)) {
            newErrors.mobile = t('login.errors.onlyNumbers');
        } else if (formData.mobile.length !== 10) {
            newErrors.mobile = t('login.errors.validNumber');
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const getFullMobile = () => formData.countryCode + formData.mobile;

    const getMaskedMobile = () => {
        const full = getFullMobile();
        const last4 = full.slice(-4);
        const masked = full.slice(0, -4).replace(/\d/g, '*');
        return masked + last4;
    };

    const formatTimer = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0
            ? `${mins}:${secs.toString().padStart(2, '0')}`
            : `${secs}s`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            email: "wanivel462@mucate.com",
            password: "Password@123"
        };

        try {
            setLoading(true);
            const res = await login(payload);
            toast.success(res.data.Message || 'OTP sent successfully!');

            const token = res.data.Data.access_token;
            const user = res.data.Data.user;

            // Store token and user data
            if (token) {
                localStorage.setItem('token', token);
            }
            if (user) {
                localStorage.setItem('user', JSON.stringify(user));
            }

            // Notify Header component about login
            window.dispatchEvent(new Event('storage'));

            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.Message || 'Login failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (otpCode) => {
        if (isVerifying) return;
        setIsVerifying(true);

        const payload = {
            mobile: getFullMobile(),
            otp: otpCode
        };

        try {
            const res = await verifyOtp(payload);
            toast.success(res.data.Message || 'Login successful!');

            const token = res.data.token || res.data.data?.token;
            if (token) {
                localStorage.setItem('token', token);
            }

            if (res.data.data?.user) {
                localStorage.setItem('user', JSON.stringify(res.data.data.user));
            }

            // Notify Header component about login
            window.dispatchEvent(new Event('storage'));

            navigate('/');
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
            const res = await resendOtp({ mobile: getFullMobile() });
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

    return (
        <div className="min-h-screen flex bg-[#0a0a0a]">
            {/* Left Side - Image Slider */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
                {/* Slides */}
                {slides.map((slide, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                            currentSlide === index ? 'opacity-100' : 'opacity-0'
                        }`}
                    >
                        <img
                            src={slide.image}
                            alt={slide.title}
                            className="w-full h-full object-cover"
                        />
                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
                    </div>
                ))}

                {/* Logo */}
                <div className="absolute top-8 left-8 z-20">
                    <a href="/" className="flex items-center gap-3">
                        <img
                            src="/assets/images/logo.png"
                            className="h-10 object-contain"
                            alt="Logo"
                        />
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
                {/* Top Bar with Sign Up Button */}
                <div className="flex justify-between items-center p-6 lg:p-8">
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
                    <div className="hidden lg:block" />
                    <Link to="/signup" className="px-6 py-2.5 bg-[var(--color-primary)] text-[var(--color-primary-default-text)] text-sm font-medium rounded-full hover:opacity-90 transition-all">
                        {t('login.topBar.signUp')}
                    </Link>
                </div>

                {/* Form Content */}
                <div className="flex-1 flex items-center justify-center px-4 py-4">
                    <div className="w-full max-w-lg p-4 sm:p-5 rounded-2xl border border-white/10">
                        {/* Header */}
                        <div className="mb-8">
                            <h1 className="text-white text-2xl sm:text-3xl font-bold mb-2">
                                {step === 'form' ? t('login.form.title') : t('login.otp.title')}
                            </h1>
                            <p className="text-white/50 text-sm sm:text-base">
                                {step === 'form'
                                    ? t('login.form.subtitle')
                                    : <>{t('login.otp.subtitle')} <span className="text-white font-medium">{getMaskedMobile()}</span></>
                                }
                            </p>
                        </div>

                        {/* STEP: Login Form */}
                        {step === 'form' && (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Mobile Number */}
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">
                                        {t('login.form.mobile')}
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
                                                placeholder={t('login.form.mobilePlaceholder')}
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

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full py-3.5 bg-[var(--color-primary)] text-[var(--color-primary-default-text)] text-sm font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? t('login.form.pleaseWait') : t('login.form.login')}
                                </button>
                            </form>
                        )}

                        {/* STEP: OTP Verification */}
                        {step === 'otp' && (
                            <form onSubmit={(e) => { e.preventDefault(); handleVerifyOtp(otp.join('')); }} className="space-y-6">
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-4 text-center">
                                        {t('login.otp.enterCode')}
                                    </label>
                                    <OtpInput otp={otp} setOtp={setOtp} disabled={isVerifying} />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isVerifying || otp.some(d => d === '')}
                                    className="w-full py-3.5 bg-[var(--color-primary)] text-[var(--color-primary-default-text)] text-sm font-semibold rounded-lg hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isVerifying ? t('login.otp.verifying') : t('login.otp.verifyOtp')}
                                </button>

                                <div className="flex items-center justify-between text-sm">
                                    <button
                                        type="button"
                                        onClick={handleBackToForm}
                                        className="text-white/50 hover:text-white transition-colors flex items-center gap-1"
                                    >
                                        <ChevronLeft className="w-4 h-4" />
                                        {t('login.otp.back')}
                                    </button>

                                    {resendTimer > 0 ? (
                                        <span className="text-white/40">
                                            {t('login.otp.resendIn')} <span className="text-white/60 font-medium">{formatTimer(resendTimer)}</span>
                                        </span>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleResendOtp}
                                            disabled={isResending}
                                            className="text-[var(--color-primary)] hover:underline font-semibold disabled:opacity-50"
                                        >
                                            {isResending ? t('login.otp.sending') : t('login.otp.resendOtp')}
                                        </button>
                                    )}
                                </div>
                            </form>
                        )}
                        {/* Sign Up Link */}
                        <p className="text-center text-white/50 text-sm mt-4">
                            {t('login.footer.noAccount')}{' '}
                            <Link to="/signup" className="text-[var(--color-primary)] hover:underline font-semibold">
                                {t('login.footer.signUp')}
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
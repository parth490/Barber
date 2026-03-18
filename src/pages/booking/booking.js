// Pages/BookingPage/BookingPage.jsx
import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import {
    Calendar,
    Clock,
    CreditCard,
    Check,
    ChevronRight,
    ChevronLeft,
    User,
    Scissors,
    MapPin,
    Star,
    X,
    Wallet,
    Smartphone,
    Building,
    CheckCircle,
    Sparkles,
    Tag,
    Lock,
    CalendarDays,
} from 'lucide-react';
import CommonBanner from '../../Components/CommonBanner';
import Button from '../../Components/Common/Button';
import ButtonSecondary from '../../Components/Common/ButtonSecondary';

// ============================
// Non-translatable Constants
// ============================ 
const TIME_SLOTS = [
    { id: 1, time: '09:00 AM', available: true },
    { id: 2, time: '09:30 AM', available: true },
    { id: 3, time: '10:00 AM', available: false },
    { id: 4, time: '10:30 AM', available: true },
    { id: 5, time: '11:00 AM', available: true },
    { id: 6, time: '11:30 AM', available: false },
    { id: 7, time: '12:00 PM', available: true },
    { id: 8, time: '12:30 PM', available: true },
    { id: 9, time: '02:00 PM', available: true },
    { id: 10, time: '02:30 PM', available: true },
    { id: 11, time: '03:00 PM', available: false },
    { id: 12, time: '03:30 PM', available: true },
    { id: 13, time: '04:00 PM', available: true },
    { id: 14, time: '04:30 PM', available: true },
    { id: 15, time: '05:00 PM', available: true },
    { id: 16, time: '05:30 PM', available: false },
];

// ======================= //
    // Sub Components //
// ======================= //

// Step Indicator
const StepIndicator = ({ steps, currentStep, onStepClick }) => (
    <div className="relative overflow-hidden">
        <div className="absolute top-6 start-1 end-1 h-0.5 bg-white/10 hidden sm:block">
            <div className="h-full bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary)]/50 rtl:bg-gradient-to-l transition-all duration-500" style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }} />
        </div>

        <div className="flex gap-2 justify-between relative p-[3px] overflow-hidden z-10">
            {steps.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = currentStep > step.id;
                const isCurrent = currentStep === step.id;
         
                return (
                    <button key={step.id} onClick={() => isCompleted && onStepClick(step.id)} disabled={!isCompleted && !isCurrent} className={`flex flex-col items-center gap-2 group transition-all duration-300 ${isCompleted ? 'cursor-pointer' : isCurrent ? 'cursor-default' : 'cursor-not-allowed opacity-50' }`}>
                        <div className={`
                            h-10 w-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-500
                            ${isCompleted
                                ? 'bg-green-500 shadow-lg shadow-green-500/10'
                                : isCurrent
                                    ? 'bg-[var(--color-primary)] shadow-lg shadow-[var(--color-primary)]/70 scale-110'
                                    : 'bg-[#12121f] border border-white/70'
                            }
                            ${isCompleted ? 'group-hover:scale-110' : ''}
                        `}>
                            {isCompleted ? (
                                <Check className="h-3 w-3 sm:w-5 sm:h-5 text-white" />
                            ) : (
                                <Icon
                                    className="h-3 w-3 sm:w-5 sm:h-5 flex justify-between relative z-10"
                                    style={{
                                        color: isCurrent
                                            ? 'var(--color-primary-default-text)'
                                            : 'white'
                                    }}
                                />
                            )}
                        </div>
                        <span className={`text-xs font-medium hidden sm:block ${isCurrent ? 'text-[var(--color-primary)]' : isCompleted ? 'text-green-400' : 'text-white/70'
                            }`}>
                            {step.title}
                        </span>
                    </button>
                );
            })}
        </div>
    </div>
);
 
// Service Selection Card with 3D Effect
const ServiceSelectCard = ({ service, isSelected, onSelect }) => (
    <div onClick={onSelect} className={`group relative cursor-pointer [perspective:1000px]`} >
        <div className={`
            relative bg-[#12121f] rounded-2xl overflow-hidden border transition-all duration-500
            ${isSelected
                ? 'border-[var(--color-primary)] shadow-xl shadow-[var(--color-primary)]/20'
                : 'border-white/10 hover:border-white/20'
            }
            group-hover:-translate-y-2 group-hover:shadow-xl
            [transform-style:preserve-3d]
        `}>
            {/* Selection Indicator */}
            <div className={`
                absolute top-3 end-3 z-10 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                ${isSelected
                    ? 'bg-[var(--color-primary)] border-[var(--color-primary)]'
                    : 'border-white/30 group-hover:border-[var(--color-primary)]'
                }
            `}>
                {isSelected && <Check className="w-4 h-4 text-black" />}
            </div> 
            {/* Image */}
            <div className="relative h-52 overflow-hidden">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-transparent to-transparent" />
                {/* Rating Badge */}
                <div className="absolute bottom-2 start-2 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500 fill-yellow-500"/>
                    <span className="text-xs font-medium">{service.rating}</span>
                </div>
            </div> 
            {/* Content */}
            <div className="p-3 sm:p-4">
                <h3 className={`text-base md:text-xl lg:text-2xl font-semibold mb-2 transition-colors duration-300 ${isSelected ? 'text-[var(--color-primary)]' : 'group-hover:text-[var(--color-primary)]'
                    }`}>
                    {service.name}
                </h3>
                <div className="flex items-center gap-2 text-white/50 text-sm mb-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{service.duration}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                    <span className="text-[var(--color-primary)] font-bold text-lg">${service.price}</span>
                    <span className="text-xs text-white/40 bg-white/5 px-2 py-1 rounded-full">{service.category}</span>
                </div>
            </div>

            {/* Glow Effect */}
            {isSelected && (
                <div className="absolute inset-0 rounded-2xl bg-[var(--color-primary)]/5 pointer-events-none" />
            )}
        </div>
    </div>
);

// Calendar Component
const CalendarPicker = ({ selectedDate, onDateSelect, t }) => {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const daysInMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 0).getDate();
    const firstDayOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1).getDay();

    const monthNames = t('Booking.calendar.months', { returnObjects: true });
    const dayNames = t('Booking.calendar.days', { returnObjects: true });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const prevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const isDateDisabled = (day) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return date < today;
    };

    const isDateSelected = (day) => {
        if (!selectedDate) return false;
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return date.toDateString() === selectedDate.toDateString();
    };

    const isToday = (day) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return date.toDateString() === today.toDateString();
    };

    return (
        <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <button
                    onClick={prevMonth}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[var(--color-primary)]/50 transition-all"
                >
                    <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                </button>
                <h3 className="font-semibold text-lg">
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>
                <button
                    onClick={nextMonth}
                    className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[var(--color-primary)]/50 transition-all"
                >
                    <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                </button>
            </div>

            {/* Day Names */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {dayNames.map(day => (
                    <div key={day} className="text-center text-white/40 text-sm py-2 font-medium">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-2">
                {/* Empty cells for days before month starts */}
                {[...Array(firstDayOfMonth)].map((_, index) => (
                    <div key={`empty-${index}`} className="aspect-square" />
                ))}

                {/* Days */}
                {[...Array(daysInMonth)].map((_, index) => {
                    const day = index + 1;
                    const disabled = isDateDisabled(day);
                    const selected = isDateSelected(day);
                    const todayDate = isToday(day);

                    return (
                        <button
                            key={day}
                            onClick={() => !disabled && onDateSelect(new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))}
                            disabled={disabled}
                            className={`
                                aspect-square rounded-md flex items-center justify-center text-sm font-medium transition-all duration-300
                                ${disabled
                                    ? 'text-white/20 cursor-not-allowed'
                                    : selected
                                        ? 'bg-[var(--color-primary)] text-black shadow-lg shadow-[var(--color-primary)]/30 scale-105'
                                        : todayDate
                                            ? 'bg-white/10 text-[var(--color-primary)] border border-[var(--color-primary)]/50'
                                            : 'hover:bg-white/10 text-white'
                                }
                            `}
                        >
                            {day}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

// Time Slot Button
const TimeSlotButton = ({ slot, isSelected, onSelect }) => (
    <button
        onClick={() => slot.available && onSelect(slot)}
        disabled={!slot.available}
        className={`
            relative px-2 py-2 sm:px-4 sm:py-3 rounded-xl font-medium text-xs sm:text-sm transition-all duration-300
            ${!slot.available
                ? 'bg-white/5 text-white/20 cursor-not-allowed line-through'
                : isSelected
                    ? 'bg-[var(--color-primary)] text-black shadow-lg shadow-[var(--color-primary)]/30 scale-105'
                    : 'bg-white/5 border border-white/10 hover:border-[var(--color-primary)]/50 hover:bg-white/10'
            }
        `}
    >
        {slot.time}
        {isSelected && (
            <div className="absolute -top-1 -end-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <Check className="w-2.5 h-2.5 text-white"/>
            </div>
        )}
    </button>
);

// Payment Method Card
const PaymentMethodCard = ({ method, isSelected, onSelect, t }) => {
    const Icon = method.icon;

    return (
        <div
            onClick={onSelect}
            className={`
                group relative cursor-pointer transition-all duration-300
            `}
        >
            <div className={`
                flex items-center gap-3 p-3 sm:p-4 rounded-2xl border transition-all duration-300
                ${isSelected
                    ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)] shadow-lg shadow-[var(--color-primary)]/10'
                    : 'bg-white/5 border-white/10 hover:border-white/20 hover:bg-white/10'
                }
            `}>
                {/* Icon */}
                <div className={`
                    w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center transition-all duration-300
                    ${isSelected ? 'bg-[var(--color-primary)] text-black' : 'bg-white/5 text-white/60'}
                `}>
                    <Icon className="w-4 h-4 sm:w-6 sm:h-6"/>
                </div>

                {/* Info */}
                <div className="flex flex-1 flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <h6 className={`text-sm sm:text-base font-semibold transition-colors ${isSelected ? 'text-[var(--color-primary)]' : ''}`}>
                            {method.name}
                        </h6>
                        {method.popular && (
                            <span className="bg-green-500/20 text-green-400 text-xs px-2 py-0.5 rounded-full">{t('Booking.payment.popular')}</span>
                        )}
                    </div>
                    <p className="text-white/50 text-sm">{method.description}</p>
                </div>

                {/* Selection Indicator */}
                <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300
                    ${isSelected
                        ? 'bg-[var(--color-primary)] border-[var(--color-primary)]'
                        : 'border-white/30'
                    }
                `}>
                    {isSelected && <Check className="w-4 h-4 text-black" />}
                </div>
            </div>
        </div>
    );
};

// Card Input Form
const CardInputForm = ({ cardDetails, setCardDetails, t }) => {
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setCardDetails(prev => ({ ...prev, [name]: value }));
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = (matches && matches[0]) || '';
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        return parts.length ? parts.join(' ') : value;
    };

    return (
        <div className="space-y-4 mt-6 p-4 bg-white/5 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 mb-4">
                <Lock className="w-4 h-4 text-green-500"/>
                <span className="text-sm text-white/60">{t('Booking.payment.cardForm.securePayment')}</span>
            </div>

            {/* Card Number */}
            <div>
                <label className="block text-sm text-white/60 mb-2">{t('Booking.payment.cardForm.cardNumber')}</label>
                <div className="relative">
                    <input
                        type="text"
                        name="cardNumber"
                        value={formatCardNumber(cardDetails.cardNumber)}
                        onChange={(e) => setCardDetails(prev => ({ ...prev, cardNumber: e.target.value.replace(/\s/g, '') }))}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 pe-12 placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                    <CreditCard className="absolute end-4 !top-1/2 !-translate-y-1/2 w-5 h-5 text-white/30" />
                </div>
            </div>

            {/* Name on Card */}
            <div>
                <label className="block text-sm text-white/60 mb-2">{t('Booking.payment.cardForm.nameOnCard')}</label>
                <input
                    type="text"
                    name="cardName"
                    value={cardDetails.cardName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                />
            </div> 

            {/* Expiry & CVV */}
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm text-white/60 mb-2">{t('Booking.payment.cardForm.expiryDate')}</label>
                    <input
                        type="text"
                        name="expiry"
                        value={cardDetails.expiry}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        maxLength={5}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                </div>
                <div>
                    <label className="block text-sm text-white/60 mb-2">{t('Booking.payment.cardForm.cvv')}</label>
                    <input
                        type="text"
                        name="cvv"
                        value={cardDetails.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength={4}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                </div>
            </div> 

            {/* Save Card Checkbox */}
            <label className="flex items-center gap-3 cursor-pointer">
                <input
                    type="checkbox"
                    checked={cardDetails.saveCard}
                    onChange={(e) => setCardDetails(prev => ({ ...prev, saveCard: e.target.checked }))}
                    className="w-5 h-5 rounded bg-white/5 border border-white/10 checked:bg-[var(--color-primary)] checked:border-[var(--color-primary)]"
                />
                <span className="text-sm text-white/70">{t('Booking.payment.cardForm.saveCard')}</span>
            </label>
        </div>
    );
};

// Promo Code Input //
const PromoCodeInput = ({ promoCode, setPromoCode, appliedPromo, onApply, onRemove, t }) => {
    return (
        <div className="bg-white/5 rounded-2xl border border-white/10 p-4">
            <div className="flex items-center gap-2 mb-3">
                <Tag className="w-5 h-5 text-[var(--color-primary)]" />
                <span className="font-medium">{t('Booking.promo.title')}</span>
            </div>

            {appliedPromo ? (
                <div className="flex items-center justify-between bg-green-500/10 border border-green-500/30 rounded-xl px-4 py-3">
                    <div className="flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-green-400 font-medium">{appliedPromo.code}</span>
                        <span className="text-white/50">- {appliedPromo.description}</span>
                    </div>
                    <button onClick={onRemove} className="text-red-400 hover:text-red-300">
                        <X className="w-5 h-5"/>
                    </button>
                </div>
            ) : (
                <div className="flex gap-2">
                    <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                        placeholder={t('Booking.promo.placeholder')}
                        className="flex-1 min-w-[120px] bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm sm:text-base placeholder:text-white/30 focus:outline-none focus:border-[var(--color-primary)] transition-colors"
                    />
                    <Button onClick={onApply} className="min-w-max px-4 py-2 rounded-xl" >
                        {t('Booking.promo.apply')}
                    </Button>
                </div>
            )}
        </div>
    );
}; 

// Order Summary //
const OrderSummary = ({ selectedServices, selectedDate, selectedTime, appliedPromo, onRemoveService, onClearDate, t }) => {
    const subtotal = selectedServices.reduce((sum, service) => sum + service.price, 0);
    const discount = appliedPromo
        ? appliedPromo.type === 'percent'
            ? (subtotal * appliedPromo.discount / 100)
            : appliedPromo.discount
        : 0;
    const tax = (subtotal - discount) * 0.1;  
    const total = subtotal - discount + tax; 

    return (
        <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6 sticky top-4">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[var(--color-primary)]" />
                {t('Booking.orderSummary.title')}
            </h3> 
            {/* Selected Services */}
            <div className="space-y-3 mb-4">
                {selectedServices.length > 0 ? (
                    selectedServices.map(service => (
                        <div key={service.id} className="group flex items-center justify-between py-2 border-b border-white/5 hover:bg-white/5 rounded-lg px-2 -mx-2 transition-all duration-200 gap-2">
                            <div className="flex items-center gap-2">
                                <img src={service.image} alt={service.name} className="w-10 h-10 rounded-lg object-cover" />
                                <div>
                                    <p className="font-medium text-sm mb-1">{service.name}</p>
                                    <p className="text-white/40 text-xs">{service.duration}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="font-semibold">${service.price}</span>
                                {/* Delete Button */}
                                <button onClick={() => onRemoveService(service)}
                                    className="w-6 h-6 rounded-full bg-red-500 hover:bg-red-500/20 border border-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
                                    title="Remove service"
                                >
                                    <X className="w-4 h-4 text-white/40 hover:text-red-400 transition-colors" />
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-white/40 text-sm text-center py-4">{t('Booking.orderSummary.noServices')}</p>
                )}
            </div>
 
            {/* Date & Time */}
            {(selectedDate || selectedTime) && (
                <div className="group relative bg-white/5 rounded-xl p-3 mb-4">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center flex-wrap gap-3">
                            {selectedDate && (
                                <div className="flex items-center gap-2 text-xs sm:text-sm">
                                    <Calendar className="w-4 h-4 text-[var(--color-primary)]" />
                                    <span>{selectedDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
                                </div>
                            )}
                            {selectedTime && (
                                <div className="flex items-center gap-2 text-xs sm:text-sm">
                                    <Clock className="w-4 h-4 text-[var(--color-primary)]" />
                                    <span>{selectedTime.time}</span>
                                </div>
                            )}
                        </div>
                        {/* Delete Button */}
                        {onClearDate && (
                            <button onClick={onClearDate} className="w-6 h-6 rounded-full bg-transparent hover:bg-red-500/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200" title="Clear date & time">
                                <X className="w-4 h-4 text-white/40 hover:text-red-400 transition-colors" />
                            </button>
                        )}
                    </div>
                </div>
            )}

            {/* Divider */}
            <div className="h-px bg-white/10 my-4"/>

            {/* Price Breakdown */}
            <div className="space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                    <span className="text-white/60">{t('Booking.orderSummary.subtotal')}</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>
                {appliedPromo && (
                    <div className="flex justify-between text-green-400 gap-2">
                        <span>{t('Booking.orderSummary.discount')} ({appliedPromo.code})</span>
                        <span>-${discount.toFixed(2)}</span>
                    </div>
                )}
                <div className="flex justify-between gap-2">
                    <span className="text-white/60">{t('Booking.orderSummary.tax')}</span>
                    <span>${tax.toFixed(2)}</span>
                </div>
                <div className="h-px bg-white/10 my-2"/>
                <div className="flex justify-between font-bold text-lg gap-2">
                    <span>{t('Booking.orderSummary.total')}</span>
                    <span className="text-[var(--color-primary)]">${total.toFixed(2)}</span>
                </div>
            </div>

            {/* Clear All Button (optional) */}
            {selectedServices.length > 0 && (
                <button onClick={() => selectedServices.forEach(service => onRemoveService(service))} className="w-full mt-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 border border-white/10" > 
                    <X className="w-4 h-4"/>
                    {t('Booking.orderSummary.clearAll')}
                </button>
            )}
        </div>
    );
};

// Confirmation Success
const BookingConfirmation = ({ bookingDetails, t }) => {
    return (
        <div className="text-center pt-8">
            {/* Success Animation */}
            <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
                <div className="relative flex items-center justify-center w-20 h-20 bg-green-500 rounded-full">
                    <Check className="w-12 h-12"/>
                </div>
            </div> 
            <h2 className="text-2xl sm:text-3xl font-semibold sm:font-bold mb-2">{t('Booking.confirmation.title')}</h2>
            <p className="text-white/60 mb-5 sm:mb-8">{t('Booking.confirmation.subtitle')}</p>

            {/* Booking ID */}
            <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 rounded-2xl p-4 inline-block mb-4 sm:mb-8">
                <p className="text-sm text-white/60 mb-1">{t('Booking.confirmation.bookingId')}</p>
                <p className="text-lg sm:text-xl font-semibold sm:font-bold text-[var(--color-primary)]">#BK{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
            </div>
            
            {/* Booking Details Card */}
            <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6 text-start max-w-md mx-auto mb-5 sm:mb-8">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-[var(--color-primary)]" />
                    {t('Booking.confirmation.appointmentDetails')}
                </h3> 
                <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 rounded-md flex items-center justify-center">
                            <Calendar className="w-3 h-3 sm:w-5 sm:h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                            <p className="text-sm text-white/50 mb-1">{t('Booking.confirmation.date')}</p>
                            <p className="text-xs xs:text-sm sm:text-base font-medium">{bookingDetails.date?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                    </div> 
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 rounded-md flex items-center justify-center">
                            <Clock className="w-3 h-3 sm:w-5 sm:h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                            <p className="text-sm text-white/50 mb-1">{t('Booking.confirmation.time')}</p>
                            <p className="text-xs xs:text-sm sm:text-base font-medium">{bookingDetails.time?.time}</p>
                        </div>
                    </div> 
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/5 rounded-md flex items-center justify-center">
                            <MapPin className="w-3 h-3 sm:w-5 sm:h-5 text-[var(--color-primary)]" />
                        </div>
                        <div>
                            <p className="text-sm text-white/50 mb-1">{t('Booking.confirmation.location')}</p>
                            <p className="text-sm sm:text-base font-medium mb-1">{t('Booking.confirmation.salonName')}</p>
                            <p className="text-xs xs:text-sm text-white/50">{t('Booking.confirmation.salonAddress')}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-center">
                <Button onClick={() => window.location.href = '/profile/bookings'}>
                    {t('Booking.confirmation.viewBookings')}
                </Button>
                <ButtonSecondary onClick={() => window.location.href = '/'}>
                    {t('Booking.confirmation.backToHome')}
                </ButtonSecondary>
            </div>
        </div>
    );
};

// ========================= //
   // == Main Component == //
// ========================= //
const BookingPage = () => {
    const { t } = useTranslation('Booking');
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedServices, setSelectedServices] = useState([]);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [selectedPayment, setSelectedPayment] = useState(null);
    const [promoCode, setPromoCode] = useState('');
    const [appliedPromo, setAppliedPromo] = useState(null);
    const [activeServiceTab, setActiveServiceTab] = useState('men');
    const [cardDetails, setCardDetails] = useState({
        cardNumber: '',
        cardName: '',
        expiry: '',
        cvv: '',
        saveCard: false,
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [bookingComplete, setBookingComplete] = useState(false);

    // Translated Constants
    const STEPS = useMemo(() => [
        { id: 1, title: t('Booking.steps.services'), icon: Scissors },
        { id: 2, title: t('Booking.steps.dateTime'), icon: Calendar },
        { id: 3, title: t('Booking.steps.payment'), icon: CreditCard },
        { id: 4, title: t('Booking.steps.confirm'), icon: Check },
    ], [t]);

    const SERVICES = useMemo(() => [
        { id: 1, name: t('Booking.services.haircut'), price: 25, duration: '30 min', image: '/assets/images/men-services-1.png', rating: 4.9, category: t('Booking.categories.hair'), type: 'men' },
        { id: 2, name: t('Booking.services.beardTrim'), price: 15, duration: '15 min', image: '/assets/images/men-services-2.png', rating: 4.8, category: t('Booking.categories.hair'), type: 'men' },
        { id: 3, name: t('Booking.services.hairColor'), price: 50, duration: '60 min', image: '/assets/images/men-services-3.png', rating: 4.7, category: t('Booking.categories.hair'), type: 'men' },
        { id: 4, name: t('Booking.services.headMassage'), price: 30, duration: '30 min', image: '/assets/images/men-services-4.png', rating: 4.9, category: t('Booking.categories.body'), type: 'men' },
        { id: 5, name: t('Booking.services.facial'), price: 40, duration: '45 min', image: '/assets/images/men-services-5.png', rating: 4.9, category: t('Booking.categories.skin'), type: 'men' },
        { id: 6, name: t('Booking.services.hairSpa'), price: 60, duration: '50 min', image: '/assets/images/men-services-6.png', rating: 4.8, category: t('Booking.categories.hair'), type: 'men' },
        { id: 7, name: t('Booking.services.spickHair'), price: 40, duration: '45 min', image: '/assets/images/men-services-7.png', rating: 4.9, category: t('Booking.categories.skin'), type: 'men' },
        { id: 8, name: t('Booking.services.hairColor'), price: 60, duration: '50 min', image: '/assets/images/men-services-8.png', rating: 4.8, category: t('Booking.categories.hair'), type: 'men' },
        { id: 9, name: t('Booking.services.haircutStyling'), price: 45, duration: '45 min', image: '/assets/images/female-services-1.png', rating: 4.9, category: t('Booking.categories.hair'), type: 'women' },
        { id: 10, name: t('Booking.services.hairColor'), price: 80, duration: '90 min', image: '/assets/images/female-services-2.png', rating: 4.8, category: t('Booking.categories.hair'), type: 'women' },
        { id: 11, name: t('Booking.services.nailArt'), price: 25, duration: '30 min', image: '/assets/images/female-services-3.png', rating: 4.8, category: t('Booking.categories.nails'), type: 'women' },
        { id: 12, name: t('Booking.services.manicure'), price: 20, duration: '30 min', image: '/assets/images/female-services-4.png', rating: 4.7, category: t('Booking.categories.nails'), type: 'women' },
        { id: 13, name: t('Booking.services.pedicure'), price: 25, duration: '40 min', image: '/assets/images/female-services-5.png', rating: 4.8, category: t('Booking.categories.nails'), type: 'women' },
        { id: 14, name: t('Booking.services.facial'), price: 50, duration: '60 min', image: '/assets/images/female-services-4.png', rating: 4.9, category: t('Booking.categories.skin'), type: 'women' },
        { id: 15, name: t('Booking.services.hairSpa'), price: 70, duration: '60 min', image: '/assets/images/female-services-5.png', rating: 4.9, category: t('Booking.categories.hair'), type: 'women' },
        { id: 16, name: t('Booking.services.massage'), price: 55, duration: '45 min', image: '/assets/images/female-services-6.png', rating: 4.9, category: t('Booking.categories.body'), type: 'women' },
        { id: 17, name: t('Booking.services.kidsHaircut'), price: 15, duration: '20 min', image: '/assets/images/kids-services-1.png', rating: 4.9, category: t('Booking.categories.hair'), type: 'kids' },
        { id: 18, name: t('Booking.services.kidsHairStyling'), price: 20, duration: '25 min', image: '/assets/images/kids-services-2.png', rating: 4.8, category: t('Booking.categories.hair'), type: 'kids' },
        { id: 19, name: t('Booking.services.kidsSpa'), price: 30, duration: '30 min', image: '/assets/images/kids-services-3.png', rating: 4.7, category: t('Booking.categories.body'), type: 'kids' },
        { id: 20, name: t('Booking.services.kidsHairColor'), price: 10, duration: '15 min', image: '/assets/images/kids-services-4.png', rating: 4.8, category: t('Booking.categories.nails'), type: 'kids' },
    ], [t]);

    const SERVICE_TABS = useMemo(() => [
        { id: 'men', label: t('Booking.serviceTabs.men'), icon: User },
        { id: 'women', label: t('Booking.serviceTabs.women'), icon: User },
        { id: 'kids', label: t('Booking.serviceTabs.kids'), icon: User },
    ], [t]);

    const PAYMENT_METHODS = useMemo(() => [
        { id: 'card', name: t('Booking.payment.methods.card'), icon: CreditCard, description: t('Booking.payment.methods.cardDesc'), popular: true },
        { id: 'paypal', name: t('Booking.payment.methods.paypal'), icon: Wallet, description: t('Booking.payment.methods.paypalDesc') },
        { id: 'apple', name: t('Booking.payment.methods.apple'), icon: Smartphone, description: t('Booking.payment.methods.appleDesc') },
        { id: 'google', name: t('Booking.payment.methods.google'), icon: Smartphone, description: t('Booking.payment.methods.googleDesc') },
        { id: 'bank', name: t('Booking.payment.methods.bank'), icon: Building, description: t('Booking.payment.methods.bankDesc') },
    ], [t]);

    const PROMO_CODES = useMemo(() => [
        { code: 'FIRST20', discount: 20, type: 'percent', description: t('Booking.promo.firstBooking') },
        { code: 'SAVE10', discount: 10, type: 'fixed', description: t('Booking.promo.flatOff') },
    ], [t]);

    // Service Selection Toggle
    const toggleService = (service) => {
        setSelectedServices(prev => {
            const exists = prev.find(s => s.id === service.id);
            if (exists) {
                return prev.filter(s => s.id !== service.id);
            }
            return [...prev, service];
        });
    };

    // Apply Promo Code
    const handleApplyPromo = () => {
        const promo = PROMO_CODES.find(p => p.code === promoCode);
        if (promo) {
            setAppliedPromo(promo);
        } else {
            alert(t('Booking.promo.invalidCode'));
        }
    };

    // Remove Promo Code
    const handleRemovePromo = () => {
        setAppliedPromo(null);
        setPromoCode('');
    };

    // Navigation
    const nextStep = () => {
        if (currentStep < 4) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const goToStep = (step) => {
        if (step < currentStep) {
            setCurrentStep(step);
        }
    };

    // Validate Step
    const isStepValid = () => {
        switch (currentStep) {
            case 1:
                return selectedServices.length > 0;
            case 2:
                return selectedDate && selectedTime;
            case 3:
                return selectedPayment !== null;
            default:
                return true;
        }
    };

    // Handle Booking Submission
    const handleSubmitBooking = async () => {
        setIsProcessing(true); 
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsProcessing(false);
        setBookingComplete(true);
        setCurrentStep(4);
    };

    // Render Step Content
    const renderStepContent = () => {
        if (bookingComplete) {
            return (
                <BookingConfirmation
                    bookingDetails={{
                        services: selectedServices,
                        date: selectedDate,
                        time: selectedTime,
                    }}
                    t={t}
                />
            );
        }

        switch (currentStep) {
            case 1:
                const filteredServices = SERVICES.filter(service => service.type === activeServiceTab);
                return (
                    <div>
                        <div className="inline-flex flex-wrap w-full justify-between items-center gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <div>
                                <h2 className="text-xl sm:text-2xl font-bold mb-1">{t('Booking.selectServices.title')}</h2>
                                <p className="text-white/50">{t('Booking.selectServices.subtitle')}</p>
                            </div>
                            <div className="flex items-center gap-2 h-[40px] border border-white/10 bg-[var(--color-primary)]/10 px-4 py-2 rounded-full">
                                <Scissors className="w-4 h-4 text-[var(--color-primary)]"/>
                                <span className="text-[var(--color-primary)] font-medium">{selectedServices.length} {t('Booking.selectServices.selected')}</span>
                            </div>
                        </div>

                        {/* Service Type Tabs - Men, Women, Kids */}
                        <div className="flex items-center gap-2 mb-6 p-1.5 bg-[#12121f] rounded-xl border border-white/10 w-fit">
                            {SERVICE_TABS.map((tab) => {
                                const isActive = activeServiceTab === tab.id;
                                const tabServiceCount = SERVICES.filter(s => s.type === tab.id).length;
                                const selectedInTab = selectedServices.filter(s => s.type === tab.id).length; 
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveServiceTab(tab.id)}
                                        className={`
                                        relative flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg font-medium text-sm transition-all duration-300
                                        ${isActive
                                                ? 'bg-[var(--color-primary)] text-black shadow-lg shadow-[var(--color-primary)]/30'
                                                : 'text-white/60 hover:text-white hover:bg-white/5'
                                            }
                                    `}
                                    >
                                        <span>{tab.label}</span>
                                        {selectedInTab > 0 && (
                                            <span className={`
                                            min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold flex items-center justify-center
                                            ${isActive
                                                    ? 'bg-black/20 text-black'
                                                    : 'bg-[var(--color-primary)] text-black'
                                                }
                                        `}>
                                                {selectedInTab}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Services Grid */}
                        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4 gap-4">
                            {filteredServices.map(service => (
                                <ServiceSelectCard
                                    key={service.id}
                                    service={service}
                                    isSelected={selectedServices.some(s => s.id === service.id)}
                                    onSelect={() => toggleService(service)}
                                />
                            ))}
                        </div>

                        {/* Empty State */}
                        {filteredServices.length === 0 && (
                            <div className="text-center py-12">
                                <Scissors className="w-12 h-12 mx-auto mb-3 text-white/20" />
                                <p className="text-white/40">{t('Booking.selectServices.noServices')}</p>
                            </div>
                        )}

                        {/* Selected Services Summary (if selected from multiple tabs) */}
                        {selectedServices.length > 0 && (
                            <div className="mt-6 p-4 bg-[#12121f] rounded-2xl border border-white/10">
                                <h4 className="text-sm font-medium text-white/60 mb-3">{t('Booking.selectServices.selectedServices')}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedServices.map(service => (
                                        <div key={service.id} className="flex items-center gap-2 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 px-3 py-1.5 rounded-full" >
                                            <span className="text-sm font-medium text-[var(--color-primary)]">{service.name}</span>
                                            <span className="text-xs text-white/50 capitalize">({service.type})</span>
                                            <button onClick={() => toggleService(service)} className="w-4 h-4 rounded-full bg-white/10 hover:bg-red-500/20 flex items-center justify-center transition-colors" >
                                                <X className="w-3 h-3 text-white/60 hover:text-red-400" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                );

            case 2:
                return (
                    <div>
                        <div className="mb-4 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold mb-1">{t('Booking.dateTime.title')}</h2>
                            <p className="text-white/50">{t('Booking.dateTime.subtitle')}</p>
                        </div> 
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                            {/* Calendar */}
                            <CalendarPicker
                                selectedDate={selectedDate}
                                onDateSelect={setSelectedDate}
                                t={t}
                            />

                            {/* Time Slots */}
                            <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6">
                                <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                                    <Clock className="w-5 h-5 text-[var(--color-primary)]" />
                                    {t('Booking.dateTime.availableSlots')}
                                </h3>

                                {selectedDate ? (
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {TIME_SLOTS.map(slot => (
                                            <TimeSlotButton
                                                key={slot.id}
                                                slot={slot}
                                                isSelected={selectedTime?.id === slot.id}
                                                onSelect={setSelectedTime}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-white/40">
                                        <Calendar className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                        <p>{t('Booking.dateTime.selectDateFirst')}</p>
                                    </div>
                                )}

                                {/* Legend */}
                                <div className="flex items-center flex-wrap gap-4 sm:gap-6 mt-4 sm:mt-6 pt-4 border-t border-white/10">
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded bg-white/5 border border-white/10" />
                                        <span className="text-sm text-white/50">{t('Booking.dateTime.available')}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded bg-[var(--color-primary)]" />
                                        <span className="text-sm text-white/50">{t('Booking.dateTime.selectedLabel')}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="w-4 h-4 rounded bg-white/5 line-through" />
                                        <span className="text-sm text-white/50">{t('Booking.dateTime.booked')}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 3:
                return (
                    <div>
                        <div className="mb-4 sm:mb-6">
                            <h2 className="text-xl sm:text-2xl font-bold mb-1">{t('Booking.payment.title')}</h2>
                            <p className="text-white/50">{t('Booking.payment.subtitle')}</p>
                        </div> 
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 xl:gap-6">
                            {/* Payment Methods */}
                            <div className="lg:col-span-2 space-y-6">
                                {/* Promo Code */}
                                <PromoCodeInput
                                    promoCode={promoCode}
                                    setPromoCode={setPromoCode}
                                    appliedPromo={appliedPromo}
                                     onApply={handleApplyPromo}
                                    onRemove={handleRemovePromo}
                                    t={t}
                                />

                                {/* Payment Methods */}
                                <div className="space-y-3">
                                    {PAYMENT_METHODS.map(method => (
                                        <PaymentMethodCard
                                            key={method.id}
                                            method={method}
                                            isSelected={selectedPayment?.id === method.id}
                                            onSelect={() => setSelectedPayment(method)}
                                            t={t}
                                        />
                                    ))}
                                </div> 
                                {/* Card Details Form (if card selected) */}
                                {selectedPayment?.id === 'card' && (
                                    <CardInputForm cardDetails={cardDetails} setCardDetails={setCardDetails} t={t} />
                                )}
                            </div> 

                            {/* Order Summary Sidebar */} 
                            <OrderSummary
                                selectedServices={selectedServices}
                                selectedDate={selectedDate}
                                selectedTime={selectedTime}
                                appliedPromo={appliedPromo}
                                onRemoveService={(service) => {
                                    setSelectedServices(prev => prev.filter(s => s.id !== service.id));
                                }}
                                onClearDate={() => {
                                    setSelectedDate(null);
                                    setSelectedTime(null);
                                }}
                                t={t}
                            />
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="booking-page min-h-screen bg-[#0a0a0a]">
            {/* Common Banner */}
            <div className="relative">
                <CommonBanner height="h-[350px] sm:h-[400px] lg:h-[450px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a]" /> 
                {/* Title Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{t('Booking.banner.title')}</h2>
                        <p className="text-sm sm:text-base text-white/60">{t('Booking.banner.subtitle')}</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 -mt-8 relative z-10 pb-8"> 
                {/* Step Indicator */}
                <div className="bg-[#12121f] rounded-2xl border border-white/10 p-4 sm:p-6 mb-4 sm:mb-6">
                    <StepIndicator steps={STEPS} currentStep={currentStep} onStepClick={goToStep} />
                </div>

                {/* Step Content */}
                <div className="steps-content mb-5">
                    {renderStepContent()}
                </div>

                {/* Navigation Buttons */}
                {!bookingComplete && (
                    <div className="flex flex-col xs:flex-row items-center justify-between gap-4 bg-[#12121f] rounded-2xl border border-white/10 p-4 lg:p-6">
                        {/* Back Button */}
                        <button
                            onClick={prevStep}
                            disabled={currentStep === 1}
                            className={`
                                flex items-center gap-2 px-4 py-2 text-sm rounded-full font-medium transition-all duration-300 w-full xs:w-auto justify-center
                                ${currentStep === 1
                                    ? 'bg-white/5 text-white/30 cursor-not-allowed'
                                    : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
                                }
                            `}
                        >
                            <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                            {t('Booking.navigation.back')}
                        </button>

                        {/* Step Info */}
                        <div className="text-center text-white/50 text-sm order-first xs:order-none">
                            {t('Booking.navigation.step')} {currentStep} {t('Booking.navigation.of')} {STEPS.length - 1}
                        </div>

                        {/* Next/Submit Button */}
                        {currentStep < 3 ? (
                            <Button
                                onClick={nextStep}
                                disabled={!isStepValid()}
                                className={`w-full xs:w-auto ${!isStepValid() ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {t('Booking.navigation.continue')}
                                <ChevronRight className="w-5 h-5 rtl:rotate-180" />
                            </Button>
                        ) : (
                            <Button
                                onClick={handleSubmitBooking}
                                disabled={!isStepValid() || isProcessing}
                                className={`w-full sm:w-auto ${!isStepValid() || isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {isProcessing ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                        {t('Booking.navigation.processing')}
                                    </>
                                ) : (
                                    <>
                                        <Lock className="w-5 h-5" />
                                        {t('Booking.navigation.confirmPay')}
                                    </>
                                )}
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookingPage;
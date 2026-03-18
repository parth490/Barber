
const FormInput = ({
    label,
    name,
    value,
    onChange,
    onKeyDown,
    type = 'text',
    placeholder = '',
    maxLength,
    error = '',
    required = false,
    disabled = false,
    className = '',
    inputClassName = '',
    labelClassName = '',
}) => {
    return (
        <div className={className}>
            {label && (
                <label
                    className={`block text-white text-13 sm:text-14 font-medium mb-2 ${labelClassName}`}
                    htmlFor={name}
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <input
                id={name}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                onKeyDown={onKeyDown}
                placeholder={placeholder}
                maxLength={maxLength}
                disabled={disabled}
                className={`w-full bg-[#141414] border rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-[var(--color-primary)] transition-all duration-300 ${
                    error ? 'border-red-500' : 'border-white/10'
                } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${inputClassName}`}
                autoFocus
            />

            {error && <p className="text-red-500 text-13">{error}</p>}
        </div>
    );
};

export default FormInput;
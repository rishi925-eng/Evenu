import { FaSpinner } from 'react-icons/fa';

// Button Components
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  loading = false, 
  disabled = false,
  fullWidth = false,
  icon: Icon,
  onClick,
  type = 'button',
  className = ''
}) => {
  const baseClasses = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-500 via-primary-600 to-purple-600 text-white hover:shadow-glow-lg hover:scale-105 focus:ring-primary-300',
    secondary: 'bg-white text-primary-600 border-2 border-primary-500 hover:bg-primary-500 hover:text-white hover:shadow-lg focus:ring-primary-300',
    outline: 'bg-transparent text-white border-2 border-white hover:bg-white hover:text-primary-600 focus:ring-white/50',
    ghost: 'bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 focus:ring-white/30',
    danger: 'bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:scale-105 focus:ring-red-300',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-lg hover:scale-105 focus:ring-green-300',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
    >
      {loading ? (
        <FaSpinner className="animate-spin" />
      ) : Icon ? (
        <Icon />
      ) : null}
      {children}
    </button>
  );
};

// Card Components
export const Card = ({ children, hover = true, gradient = false, className = '' }) => {
  const baseClasses = 'bg-white rounded-2xl shadow-soft p-8 border border-gray-100 transition-all duration-300';
  const hoverClasses = hover ? 'hover:shadow-xl-colored hover:scale-[1.02] hover:-translate-y-1 hover:border-primary-200' : '';
  const gradientClasses = gradient ? 'bg-gradient-to-br from-white to-primary-50 border-primary-100' : '';

  return (
    <div className={`${baseClasses} ${hoverClasses} ${gradientClasses} ${className}`}>
      {children}
    </div>
  );
};

// Badge Components
export const Badge = ({ children, variant = 'primary', size = 'md', className = '' }) => {
  const baseClasses = 'inline-flex items-center rounded-full font-semibold';
  
  const variants = {
    primary: 'bg-primary-100 text-primary-700 border border-primary-200',
    secondary: 'bg-secondary-100 text-secondary-700 border border-secondary-200',
    success: 'bg-green-100 text-green-700 border border-green-200',
    warning: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
    danger: 'bg-red-100 text-red-700 border border-red-200',
    gradient: 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white border-none',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-4 py-1.5 text-sm',
    lg: 'px-6 py-2 text-base',
  };

  return (
    <span className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}>
      {children}
    </span>
  );
};

// Input Components
export const Input = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  error,
  label,
  icon: Icon,
  fullWidth = true,
  disabled = false,
  className = ''
}) => {
  return (
    <div className={`${fullWidth ? 'w-full' : ''}`}>
      {label && (
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
            <Icon />
          </div>
        )}
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={`w-full ${Icon ? 'pl-12' : 'pl-5'} pr-5 py-4 border-2 ${
            error ? 'border-red-500' : 'border-gray-200'
          } rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-all outline-none bg-white hover:border-gray-300 disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
          <span>⚠️</span> {error}
        </p>
      )}
    </div>
  );
};

// Loading Spinner
export const Spinner = ({ size = 'md', color = 'primary' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  const colors = {
    primary: 'text-primary-600',
    white: 'text-white',
    gray: 'text-gray-600',
  };

  return (
    <div className="flex justify-center items-center">
      <FaSpinner className={`animate-spin ${sizes[size]} ${colors[color]}`} />
    </div>
  );
};

// Alert Components
export const Alert = ({ children, variant = 'info', icon: Icon, className = '' }) => {
  const variants = {
    info: 'bg-blue-50 text-blue-800 border-blue-200',
    success: 'bg-green-50 text-green-800 border-green-200',
    warning: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    danger: 'bg-red-50 text-red-800 border-red-200',
  };

  return (
    <div className={`p-4 rounded-xl border-2 flex items-start gap-3 ${variants[variant]} ${className}`}>
      {Icon && <Icon className="text-xl flex-shrink-0 mt-0.5" />}
      <div className="flex-1">{children}</div>
    </div>
  );
};

// Modal Component
export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className={`relative bg-white rounded-2xl shadow-2xl ${sizes[size]} w-full animate-scale-in`}>
        {/* Header */}
        {title && (
          <div className="flex items-center justify-between p-6 border-b-2 border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              ✕
            </button>
          </div>
        )}
        
        {/* Content */}
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// Feature Icon Box
export const FeatureIcon = ({ icon: Icon, color = 'primary', size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-12 h-12 text-xl',
    md: 'w-16 h-16 text-2xl',
    lg: 'w-20 h-20 text-3xl',
  };

  const colors = {
    primary: 'bg-gradient-to-br from-primary-500 to-primary-600',
    secondary: 'bg-gradient-to-br from-secondary-500 to-secondary-600',
    success: 'bg-gradient-to-br from-green-500 to-green-600',
    warning: 'bg-gradient-to-br from-yellow-500 to-yellow-600',
    danger: 'bg-gradient-to-br from-red-500 to-red-600',
    blue: 'bg-gradient-to-br from-blue-500 to-blue-600',
    purple: 'bg-gradient-to-br from-purple-500 to-purple-600',
  };

  return (
    <div className={`${sizes[size]} ${colors[color]} rounded-2xl flex items-center justify-center text-white shadow-lg hover:scale-110 transition-transform duration-300 ${className}`}>
      <Icon />
    </div>
  );
};

// Stats Card
export const StatCard = ({ number, label, icon: Icon, color = 'primary', trend, className = '' }) => {
  const colors = {
    primary: 'from-primary-500 to-primary-600',
    secondary: 'from-secondary-500 to-secondary-600',
    success: 'from-green-500 to-green-600',
    warning: 'from-yellow-500 to-yellow-600',
    danger: 'from-red-500 to-red-600',
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
  };

  return (
    <Card className={className}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-4xl font-bold text-gray-900 mb-2">{number}</div>
          <div className="text-sm text-gray-600 font-medium">{label}</div>
          {trend && (
            <div className={`text-xs font-semibold mt-2 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
            </div>
          )}
        </div>
        {Icon && (
          <div className={`w-16 h-16 bg-gradient-to-br ${colors[color]} rounded-2xl flex items-center justify-center shadow-xl`}>
            <Icon className="text-white text-2xl" />
          </div>
        )}
      </div>
    </Card>
  );
};

// Section Header
export const SectionHeader = ({ badge, title, subtitle, centered = true, className = '' }) => {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {badge && (
        <div className={`inline-block badge-gradient px-6 py-2 rounded-full mb-6 animate-pulse-slow`}>
          <span className="text-sm font-bold">{badge}</span>
        </div>
      )}
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
};

// Progress Bar
export const ProgressBar = ({ progress = 0, color = 'primary', size = 'md', showLabel = false, className = '' }) => {
  const sizes = {
    sm: 'h-2',
    md: 'h-4',
    lg: 'h-6',
  };

  const colors = {
    primary: 'from-primary-500 to-primary-600',
    secondary: 'from-secondary-500 to-secondary-600',
    success: 'from-green-500 to-green-600',
    warning: 'from-yellow-500 to-yellow-600',
    danger: 'from-red-500 to-red-600',
  };

  return (
    <div className={className}>
      {showLabel && (
        <div className="flex justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-bold text-gray-900">{progress}%</span>
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${sizes[size]}`}>
        <div 
          className={`${sizes[size]} bg-gradient-to-r ${colors[color]} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
};

// Avatar Component
export const Avatar = ({ src, alt, name, size = 'md', status, className = '' }) => {
  const sizes = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-12 h-12 text-sm',
    lg: 'w-16 h-16 text-base',
    xl: 'w-20 h-20 text-lg',
  };

  const getInitials = (name) => {
    return name?.split(' ').map(n => n[0]).join('').toUpperCase() || '?';
  };

  return (
    <div className={`relative ${className}`}>
      <div className={`${sizes[size]} rounded-full overflow-hidden bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold shadow-lg`}>
        {src ? (
          <img src={src} alt={alt || name} className="w-full h-full object-cover" />
        ) : (
          <span>{getInitials(name)}</span>
        )}
      </div>
      {status && (
        <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
          status === 'online' ? 'bg-green-500' : status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
        }`} />
      )}
    </div>
  );
};

// Tooltip Component
export const Tooltip = ({ children, text, position = 'top' }) => {
  const positions = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  };

  return (
    <div className="relative group inline-block">
      {children}
      <div className={`absolute ${positions[position]} px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50`}>
        {text}
      </div>
    </div>
  );
};

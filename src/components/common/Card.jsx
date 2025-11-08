const Card = ({ children, className = '', padding = true, hover = false }) => {
  const baseClasses = 'bg-white dark:bg-dark-100 rounded-lg shadow-sm border border-gray-200 dark:border-dark-200';
  const paddingClasses = padding ? 'p-6' : '';
  const hoverClasses = hover ? 'hover:shadow-md transition-shadow duration-200' : '';

  return (
    <div className={`${baseClasses} ${paddingClasses} ${hoverClasses} ${className}`}>
      {children}
    </div>
  );
};

export default Card;

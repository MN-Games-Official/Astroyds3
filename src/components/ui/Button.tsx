import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { Link } from 'react-router-dom';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  href?: string;
  className?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  asLink = false,
  href = '#',
  className,
  ...props
}: ButtonProps) {

  const baseStyles = "inline-flex items-center justify-center font-sans font-medium transition-all duration-300 rounded-sm relative overflow-hidden group tracking-wide";

  const variants = {
    primary: "bg-[var(--foreground)] text-[var(--background)] hover:bg-[var(--foreground)]/90 border border-[var(--foreground)]",
    secondary: "bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--border)] border border-[var(--border)]",
    outline: "bg-transparent text-[var(--foreground)] border border-[var(--foreground)]/20 hover:border-[var(--foreground)]",
    ghost: "bg-transparent text-[var(--foreground)] hover:bg-[var(--surface)]",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  const innerContent = (
    <>
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-white/20 z-0 origin-left"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
      {variant === 'outline' && (
        <motion.div
          className="absolute inset-0 bg-[var(--foreground)]/5 z-0 origin-bottom"
          initial={{ scaleY: 0 }}
          whileHover={{ scaleY: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        />
      )}
    </>
  );

  if (asLink) {
    return (
      <Link to={href} className={classes}>
        {innerContent}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {innerContent}
    </button>
  );
}

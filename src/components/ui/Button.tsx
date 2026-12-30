import React from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'emergency'
  | 'success'
  | 'disabled';

interface CommonStyleProps {
  variant?: ButtonVariant;
  size?: 'default' | 'compact';
  className?: string;
}

export function getButtonClasses({
  variant = 'primary',
  size = 'default',
  className = '',
}: CommonStyleProps): string {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-[8px] font-semibold leading-[1.2] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-teal whitespace-nowrap cursor-pointer';

  const sizing =
    size === 'compact'
      ? 'min-h-[44px] md:min-h-[40px] px-5 py-2 text-[15px]'
      : 'min-h-[44px] md:min-h-[44px] px-5 py-2.5 text-[15px] md:text-[16px]';

  const variants: Record<ButtonVariant, string> = {
    primary:
      'bg-primary-blue text-white hover:bg-primary-blue-hover active:bg-primary-blue-hover',
    secondary:
      'bg-white text-primary-blue border-[1.5px] border-primary-blue hover:bg-soft-blue-subtle active:bg-soft-blue',
    tertiary:
      'bg-transparent text-primary-blue hover:bg-soft-blue-subtle underline-offset-4 hover:underline px-3',
    emergency:
      'bg-emergency text-white hover:bg-emergency-hover active:bg-emergency-hover',
    success: 'bg-success text-white hover:opacity-95',
    disabled:
      'bg-disabled-bg text-white opacity-70 cursor-not-allowed pointer-events-none',
  };

  return `${base} ${sizing} ${variants[variant]} ${className}`.trim();
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    CommonStyleProps {}

export function Button({
  variant = 'primary',
  size = 'default',
  className,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const effectiveVariant = disabled ? 'disabled' : variant;
  return (
    <button
      type={type}
      disabled={disabled}
      className={getButtonClasses({ variant: effectiveVariant, size, className })}
      {...props}
    />
  );
}

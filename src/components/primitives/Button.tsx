import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

interface CommonProps {
  variant?: Variant;
  size?: Size;
  helper?: string;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    as?: 'button';
  };

type ButtonAsAnchor = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'className'> & {
    as: 'a';
    href: string;
  };

type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const base =
  'inline-flex items-center justify-center rounded-full font-medium tracking-wide transition-transform duration-[var(--dur-fast)] ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:opacity-50 disabled:cursor-not-allowed';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-paper hover:-translate-y-[1px]',
  secondary: 'bg-paper text-ink border border-ink/20 hover:border-ink/60',
  ghost: 'bg-transparent text-ink underline underline-offset-4 decoration-ink/30 hover:decoration-ink',
};

const sizes: Record<Size, string> = {
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-base',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    helper,
    children,
    className,
  } = props;

  const classes = [base, variants[variant], sizes[size], className ?? ''].join(' ').trim();

  if (props.as === 'a') {
    const { as: _as, variant: _v, size: _s, helper: _h, children: _c, className: _cn, ...rest } =
      props;
    void _as; void _v; void _s; void _h; void _c; void _cn;
    return (
      <span className="inline-flex flex-col items-start gap-1.5">
        <a className={classes} {...rest}>
          {children}
        </a>
        {helper ? <span className="text-xs text-ink-muted">{helper}</span> : null}
      </span>
    );
  }

  const { as: _as, variant: _v, size: _s, helper: _h, children: _c, className: _cn, ...rest } =
    props as ButtonAsButton;
  void _as; void _v; void _s; void _h; void _c; void _cn;
  return (
    <span className="inline-flex flex-col items-start gap-1.5">
      <button type="button" className={classes} {...rest}>
        {children}
      </button>
      {helper ? <span className="text-xs text-ink-muted">{helper}</span> : null}
    </span>
  );
}

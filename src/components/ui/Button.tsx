import Link from "next/link";
import { cn } from "@/lib/utils/classnames";

type ButtonVariant = "primary" | "secondary";

interface ButtonProps {
    children: React.ReactNode;
    variant?: ButtonVariant;
    href?: string;
    className?: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
    primary:
        "bg-brand-gold text-brand-navy hover:opacity-90 focus-visible:ring-brand-gold",
    secondary:
        "border border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-white focus-visible:ring-brand-navy",
};

const baseStyles =
    "inline-flex items-center justify-center px-6 py-2.5 text-sm font-medium tracking-wide rounded transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

export function Button({
    children,
    variant = "primary",
    href,
    className,
    type = "button",
    onClick,
}: ButtonProps) {
    const classes = cn(baseStyles, variantStyles[variant], className);

    if (href) {
        return (
            <Link href={href} className={classes}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={classes} onClick={onClick}>
            {children}
        </button>
    );
}

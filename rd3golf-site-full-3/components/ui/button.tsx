import * as React from "react";
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary"; size?: "sm" | "md" | "lg";
}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "default", size = "md", ...props }, ref) => {
    const base = "inline-flex items-center justify-center rounded-xl font-medium transition-colors";
    const variants: Record<string,string> = {
      default: "bg-[#0E5ACB] text-white hover:bg-blue-700",
      secondary: "bg-white text-blue-900 border hover:bg-blue-50",
    };
    const sizes: Record<string,string> = { sm: "h-8 px-3 text-sm", md: "h-10 px-4 text-sm", lg: "h-11 px-6 text-base" };
    return (<button ref={ref} className={[base, variants[variant], sizes[size], className].join(" ")} {...props} />);
  }
);
Button.displayName = "Button";
export default Button;

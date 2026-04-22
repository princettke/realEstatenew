import { Loader2 } from "lucide-react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  text?: string;
}

const sizes = { sm: "w-5 h-5", md: "w-8 h-8", lg: "w-12 h-12" };

const LoadingSpinner = ({ size = "md", text }: LoadingSpinnerProps) => (
  <div className="flex flex-col items-center justify-center gap-3 py-12">
    <Loader2 className={`${sizes[size]} text-primary animate-spin`} />
    {text && <p className="font-body text-sm text-muted-foreground">{text}</p>}
  </div>
);

export default LoadingSpinner;

import { cn } from "@/lib/utils";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

const inputStyles =
  "w-full bg-smoke border border-silk/10 px-4 py-3 text-silk text-sm font-body placeholder:text-mist focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all duration-300";

export function Input({ label, className, ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[10px] font-accent font-medium tracking-widest uppercase text-mist">
          {label}
        </label>
      )}
      <input className={cn(inputStyles, className)} {...props} />
    </div>
  );
}

export function Textarea({ label, className, ...props }: TextareaProps) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-[10px] font-accent font-medium tracking-widest uppercase text-mist">
          {label}
        </label>
      )}
      <textarea className={cn(inputStyles, "min-h-[120px] resize-none", className)} {...props} />
    </div>
  );
}

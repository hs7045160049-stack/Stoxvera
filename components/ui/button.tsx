import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={cn("rounded-xl px-4 py-2 bg-primary hover:bg-blue-500 transition", className)} {...props} />;
}

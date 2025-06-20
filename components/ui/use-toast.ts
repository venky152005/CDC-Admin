"use client"

// A simplified toast implementation since we don't have the full shadcn/ui toast component
interface ToastProps {
  title?: string
  description?: string
  variant?: "default" | "destructive"
}

export function toast({ title, description, variant = "default" }: ToastProps) {
  // In a real implementation, this would use a proper toast library
  console.log(`Toast (${variant}):`, title, description);
  
  // For now, we'll just use alert for demonstration purposes
  if (typeof window !== "undefined") {
    const message = `${title ? title + ": " : ""}${description || ""}`;
    alert(message);
  }
} 
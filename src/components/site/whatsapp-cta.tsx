import { Link } from "@tanstack/react-router"
import { MessageCircleIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { whatsappLink } from "@/content/site"
import { cn } from "@/lib/utils"

type Props = {
  children?: React.ReactNode
  message?: string
  variant?: "silver" | "whatsapp" | "default" | "outline"
  size?: "default" | "lg" | "sm"
  className?: string
}

/** Opens a chat with the business number. Until the number is set, it goes to the contact page. */
export function WhatsAppCta({ children = "Start on WhatsApp", message = "Hi Menions, I'd like to register my shop.", variant = "silver", size = "lg", className }: Props) {
  const href = whatsappLink(message)
  const content = (
    <>
      <MessageCircleIcon />
      {children}
    </>
  )
  return (
    <Button asChild variant={variant} size={size} className={cn(className)}>
      {href ? (
        <a href={href} target="_blank" rel="noreferrer">
          {content}
        </a>
      ) : (
        <Link to="/contact" search={{ topic: "merchant" }}>
          {content}
        </Link>
      )}
    </Button>
  )
}

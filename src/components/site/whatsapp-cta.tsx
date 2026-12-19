import { Link } from "@tanstack/react-router"
import { MessageCircleIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { site, whatsappLink } from "@/content/site"
import { cn } from "@/lib/utils"

type Props = {
  children?: React.ReactNode
  message?: string
  /** Which Get started form opens while we're on the sandbox channel. */
  as?: "shop" | "rider"
  variant?: "gold" | "silver" | "whatsapp" | "default" | "outline"
  size?: "default" | "lg" | "sm"
  className?: string
}

/**
 * Opens a chat with the business number. While we're on the sandbox channel it opens the Get started
 * form (a number must be activated before it can chat); until a number is set, the contact page.
 */
export function WhatsAppCta({ children = "Start on WhatsApp", message = "Hi Menions, I'd like to register my shop.", as = "shop", variant = "gold", size = "lg", className }: Props) {
  const href = site.channel.active ? null : whatsappLink(message)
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
        site.channel.active ? (
          <Link to="/get-started" search={{ as }}>
            {content}
          </Link>
        ) : (
          <Link to="/contact" search={{ topic: "merchant" }}>
            {content}
          </Link>
        )
      )}
    </Button>
  )
}

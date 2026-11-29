import { Button } from "@/components/ui/button"
import { HugeiconsIcon } from "@hugeicons/react"
import { ChatBotIcon } from "@hugeicons/core-free-icons"

export const ChatbotTrigger = () => {
  return (
    <Button
      variant="secondary"
      size="icon-lg"
      className="fixed right-10 bottom-10 z-9"
    >
      <HugeiconsIcon icon={ChatBotIcon} />
    </Button>
  )
}

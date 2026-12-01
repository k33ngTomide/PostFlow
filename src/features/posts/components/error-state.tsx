import { AlertCircle, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StateMessage } from "@/components/ui/state-message"

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <StateMessage
      tone="error"
      icon={<AlertCircle size={22} aria-hidden="true" />}
      title="Posts could not be loaded"
      description={message}
      action={
        <Button variant="secondary" onClick={onRetry}>
          <RefreshCw size={16} aria-hidden="true" /> Retry
        </Button>
      }
    />
  )
}

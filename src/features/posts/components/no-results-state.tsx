import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StateMessage } from "@/components/ui/state-message"

export function NoResultsState({ onClear }: Readonly<{ onClear: () => void }>) {
  return (
    <StateMessage
      icon={<Search size={22} aria-hidden="true" />}
      title="No matching posts"
      description="Try a different title search."
      action={
        <Button variant="secondary" onClick={onClear}>
          Clear search
        </Button>
      }
    />
  )
}

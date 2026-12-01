import { FileText, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StateMessage } from "@/components/ui/state-message"

export function EmptyState({ onCreate }: Readonly<{ onCreate: () => void }>) {
  return (
    <StateMessage
      icon={<FileText size={22} aria-hidden="true" />}
      title="No posts available"
      description="Create the first post to get started."
      action={
        <Button onClick={onCreate}>
          <Plus size={16} aria-hidden="true" /> Create post
        </Button>
      }
    />
  )
}

import { MoreHorizontal } from "lucide-react";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
export default function TaskQuickActions({
  providedActions,
  onAction,
}: {
  providedActions?: string[]
  onAction?: (action: string) => void
}) {
  const actions = providedActions?.length
    ? providedActions
    : ["Edit Task", "Reassign", "Change Status", "Mark Complete"]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <MoreHorizontal className="h-4 w-4" />
          <span className="sr-only">Task actions</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-44 bg-popover text-popover-foreground">
        {actions.map((action) => (
          <DropdownMenuItem key={action} onClick={() => onAction?.(action)}>
            {action}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
import { Badge } from "./ui/badge";

type PriorityValue = "low" | "medium" | "high"

const priorityVariantMap: Record<PriorityValue, "destructive" | "secondary" | "outline"> = {
  low: "outline",
  medium: "secondary",
  high: "destructive",
}

const priorityLabelMap: Record<PriorityValue, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
}

export default function PriorityBadge({ priority }: { priority: string }) {
  const normalizedPriority = priority.toLowerCase() as PriorityValue

  return (
    <Badge variant={priorityVariantMap[normalizedPriority] ?? "outline"} className="uppercase tracking-wide text-xs">
      {priorityLabelMap[normalizedPriority] ?? priority}
    </Badge>
  )
}
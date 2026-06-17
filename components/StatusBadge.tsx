import { Badge } from "./ui/badge";

type StatusValue = "todo" | "inprogress" | "done"

const statusVariantMap: Record<StatusValue, "default" | "secondary" | "outline"> = {
  todo: "secondary",
  inprogress: "default",
  done: "outline",
}

const statusLabelMap: Record<StatusValue, string> = {
  todo: "To Do",
  inprogress: "In Progress",
  done: "Done",
}

export default function StatusBadge({ status }: { status: string }) {
  const normalizedStatus = status.toLowerCase().replace(/\s+/g, "") as StatusValue

  return (
    <Badge variant={statusVariantMap[normalizedStatus] ?? "secondary"} className="capitalize">
      {statusLabelMap[normalizedStatus] ?? status}
    </Badge>
  )
}
import { Bell, Search } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
export default function Header({
  searchValue,
  onSearchChange,
  onOpenNotifications,
}: {
  searchValue: string
  onSearchChange?: (value: string) => void
  onOpenNotifications?: () => void
}) {
  return (
    <header className="flex h-14 items-center justify-between gap-3 border-b border-border bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:px-6">
      <div className="relative w-full max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={searchValue}
          onChange={(event) => onSearchChange?.(event.target.value)}
          placeholder="Search projects, tasks, teammates"
          className="pl-9"
        />
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative" onClick={onOpenNotifications}>
          <Bell className="h-4 w-4" />
          <Badge className="absolute -right-1 -top-1 h-5 min-w-5 rounded-full px-1 text-[10px]">3</Badge>
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarFallback>PM</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
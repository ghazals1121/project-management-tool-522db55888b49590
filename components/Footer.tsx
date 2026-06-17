import { Separator } from "./ui/separator";

export default function Footer() {
  return (
    <footer className="mt-auto px-4 pb-4 pt-3 md:px-6">
      <Separator className="mb-3" />
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} ProjectPulse · Stay aligned and ship with confidence.</p>
    </footer>
  )
}
import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { ScrollArea } from "../components/ui/scroll-area";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";

export default function Notifications() {
    const [tab, setTab] = useState("all")
    const [items, setItems] = useState([
      { id: "n1", type: "mentions", text: "Riya mentioned you in 'Checkout QA'", when: "5m ago", read: false },
      { id: "n2", type: "assignments", text: "You were assigned 'Update release notes'", when: "1h ago", read: false },
      { id: "n3", type: "all", text: "Website Revamp moved to 72% complete", when: "Today", read: true },
    ])
    const filtered = useMemo(() => {
      if (tab === "all") {
        return items
      }
      return items.filter((item) => item.type === tab)
    }, [items, tab])
    const handleMarkAllRead = () => {
      setItems((prev) => prev.map((item) => ({ ...item, read: true })))
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4">
      <Card>
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
      <CardTitle>Notifications</CardTitle>
      <CardDescription>Mentions, assignments, and project updates.</CardDescription>
      </div>
      <div className="flex items-center gap-2">
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="mentions">Mentions</TabsTrigger>
      <TabsTrigger value="assignments">Assignments</TabsTrigger>
      </TabsList>
      </Tabs>
      <Button variant="outline" onClick={handleMarkAllRead}>Mark all as read</Button>
      </div>
      </CardHeader>
      <CardContent>
      <ScrollArea className="h-[420px] pr-3">
      <div className="space-y-2">
      {filtered.length ? filtered.map((item, index) => (
      <div key={item.id}>
      <div className="flex items-start justify-between gap-3 rounded-md border border-border p-3">
      <div>
      <p className="text-sm text-foreground">{item.text}</p>
      <p className="mt-1 text-xs text-muted-foreground">{item.when}</p>
      </div>
      <div className="flex items-center gap-2">
      {!item.read ? <Badge>New</Badge> : null}
      <Badge variant="outline">{item.type}</Badge>
      </div>
      </div>
      {index < filtered.length - 1 ? <Separator className="my-2" /> : null}
      </div>
      )) : (
      <p className="py-10 text-center text-sm text-muted-foreground">You're all caught up</p>
      )}
      </div>
      </ScrollArea>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
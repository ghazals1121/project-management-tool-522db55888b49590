import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import PriorityBadge from "../components/PriorityBadge";
import StatusBadge from "../components/StatusBadge";

import { ArrowRight, CheckCircle2, Clock3, Users } from "lucide-react";
import { useMemo, useState } from "react";

export default function Landing() {
    const defaultTasks = [
      { id: "t1", title: "Finalize onboarding checklist", status: "todo", priority: "high", dueDate: "Apr 12", project: "Website Revamp" },
      { id: "t2", title: "Draft sprint summary", status: "inprogress", priority: "medium", dueDate: "Apr 10", project: "Ops Improvements" },
      { id: "t3", title: "QA payment flow fixes", status: "done", priority: "high", dueDate: "Apr 8", project: "Billing" },
      { id: "t4", title: "Prepare stakeholder update", status: "inprogress", priority: "low", dueDate: "Apr 14", project: "Mobile App" },
    ]
    const [tasks, setTasks] = useState(defaultTasks)
    const [statusFilter, setStatusFilter] = useState("all")
    const [sortBy, setSortBy] = useState("due")
    const filteredTasks = useMemo(() => {
      const filtered = statusFilter === "all" ? tasks : tasks.filter((task) => task.status === statusFilter)
      return [...filtered].sort((a, b) => {
        if (sortBy === "priority") {
          const order: Record<string, number> = { high: 0, medium: 1, low: 2 }
          return order[a.priority] - order[b.priority]
        }

        return a.dueDate.localeCompare(b.dueDate)
      })
    }, [tasks, sortBy, statusFilter])
    const upcoming = filteredTasks.slice(0, 3)
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2 border bg-card shadow-sm">
      <CardHeader>
      <div className="flex items-center justify-between gap-2">
      <Badge>Project Owner</Badge>
      <Badge variant="secondary">Q2 Planning</Badge>
      </div>
      <CardTitle className="text-2xl font-bold md:text-3xl">Keep every project on track</CardTitle>
      <CardDescription className="text-muted-foreground">View priorities, deadlines, and team activity in one place.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-wrap gap-2">
      <Button>
      Create Project
      <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
      <Button variant="outline">Create Task</Button>
      </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
      <Card className="shadow-sm">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm text-muted-foreground">Open Tasks</CardTitle>
      </CardHeader>
      <CardContent>
      <p className="text-3xl font-semibold text-foreground">12</p>
      <Progress value={68} className="mt-3" />
      </CardContent>
      </Card>
      <Card className="shadow-sm">
      <CardHeader className="pb-2">
      <CardTitle className="text-sm text-muted-foreground">Team Velocity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
      <div className="flex items-center justify-between text-sm">
      <span className="inline-flex items-center gap-2 text-muted-foreground"><CheckCircle2 className="h-4 w-4 text-emerald-500" />Completed</span>
      <span className="font-medium text-foreground">18</span>
      </div>
      <div className="flex items-center justify-between text-sm">
      <span className="inline-flex items-center gap-2 text-muted-foreground"><Clock3 className="h-4 w-4 text-amber-500" />Due This Week</span>
      <span className="font-medium text-foreground">5</span>
      </div>
      <div className="flex items-center justify-between text-sm">
      <span className="inline-flex items-center gap-2 text-muted-foreground"><Users className="h-4 w-4 text-blue-500" />Team Members</span>
      <span className="font-medium text-foreground">4</span>
      </div>
      </CardContent>
      </Card>
      </div>
      </section>
  <section className="grid gap-4 xl:grid-cols-3">
      <Card className="xl:col-span-2 shadow-sm">
      <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div>
      <CardTitle>Assigned to me</CardTitle>
      <CardDescription>Track status and priorities for current sprint work.</CardDescription>
      </div>
      <div className="flex flex-wrap items-center gap-2">
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="w-[140px]">
      <SelectValue placeholder="Status" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="todo">To Do</SelectItem>
      <SelectItem value="inprogress">In Progress</SelectItem>
      <SelectItem value="done">Done</SelectItem>
      </SelectContent>
      </Select>
      <Select value={sortBy} onValueChange={setSortBy}>
      <SelectTrigger className="w-[140px]">
      <SelectValue placeholder="Sort by" />
      </SelectTrigger>
      <SelectContent>
      <SelectItem value="due">Due Date</SelectItem>
      <SelectItem value="priority">Priority</SelectItem>
      </SelectContent>
      </Select>
      <Button variant="outline" onClick={() => setTasks(defaultTasks)}>Reset</Button>
      </div>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Task</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Priority</TableHead>
      <TableHead>Due</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filteredTasks.map((task) => (
      <TableRow key={task.id}>
      <TableCell className="font-medium">{task.title}</TableCell>
      <TableCell><StatusBadge status={task.status} /></TableCell>
      <TableCell><PriorityBadge priority={task.priority} /></TableCell>
      <TableCell>{task.dueDate}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>

      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Upcoming Deadlines</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      {upcoming.map((item) => (
      <div key={item.id} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2">
      <div>
      <p className="text-sm font-medium text-foreground">{item.title}</p>
      <p className="text-xs text-muted-foreground">{item.project}</p>
      </div>
      <p className="text-xs text-amber-600">{item.dueDate}</p>
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
  <section className="grid gap-4">
      <Card className="shadow-sm">
      <CardHeader>
      <CardTitle>Mentions, comments, and assignments</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      {[
      { id: "a1", user: "Alex", text: "mentioned you in API migration task", time: "5m", tone: "Mentions" },
      { id: "a2", user: "Jordan", text: "assigned you 'Finalize handoff checklist'", time: "1h", tone: "Assignments" },
      { id: "a3", user: "Riya", text: "commented on Mobile QA bug fix", time: "3h", tone: "Comments" },
      ].map((item, index) => (
      <div key={item.id}>
      <div className="flex items-start gap-3">
      <Avatar className="h-8 w-8">
      <AvatarFallback>{item.user.slice(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div className="flex-1">
      <p className="text-sm text-foreground"><span className="font-medium">{item.user}</span> {item.text}</p>
      <p className="text-xs text-muted-foreground">{item.time} ago</p>
      </div>
      <Badge variant="outline">{item.tone}</Badge>
      </div>
      {index < 2 ? <Separator className="mt-4" /> : null}
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
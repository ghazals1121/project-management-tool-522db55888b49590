import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import PriorityBadge from "../components/PriorityBadge";
import StatusBadge from "../components/StatusBadge";
import TaskQuickActions from "../components/TaskQuickActions";

import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ProjectTasks() {
    const { projectId = "1" } = useParams()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState("tasks")
    const columns: Array<
    "todo" | "inprogress" | "done"> = ["todo", "inprogress", "done"]
    const columnLabels: Record<string, string> = { todo: "To Do", inprogress: "In Progress", done: "Done" }
    const tasks = [
      { id: "1", title: "Finalize onboarding checklist", status: "todo", priority: "high", due: "Apr 12" },
      { id: "2", title: "Audit error states on dashboard", status: "todo", priority: "medium", due: "Apr 14" },
      { id: "3", title: "Review API throttling changes", status: "inprogress", priority: "high", due: "Apr 10" },
      { id: "4", title: "Write release notes", status: "done", priority: "low", due: "Apr 8" },
    ]
    const [query, setQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const [priorityFilter, setPriorityFilter] = useState("any")
    const filtered = useMemo(() => {
      return tasks.filter((task) => {
        const matchesQuery = task.title.toLowerCase().includes(query.toLowerCase())
        const matchesStatus = statusFilter === "all" || task.status === statusFilter
        const matchesPriority = priorityFilter === "any" || task.priority === priorityFilter
        return matchesQuery && matchesStatus && matchesPriority
      })
    }, [priorityFilter, query, statusFilter])
    const grouped = useMemo(() => {
      return {
        todo: filtered.filter((task) => task.status === "todo"),
        inprogress: filtered.filter((task) => task.status === "inprogress"),
        done: filtered.filter((task) => task.status === "done"),
      }
    }, [filtered])
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 md:flex-row md:items-center md:justify-between">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
      <TabsTrigger value="overview" onClick={() => navigate(`/projects/${projectId}`)}>Overview</TabsTrigger>
      <TabsTrigger value="tasks" onClick={() => navigate(`/projects/${projectId}/tasks`)}>Tasks</TabsTrigger>
      </TabsList>
      </Tabs>
      <Button onClick={() => window.alert("Demo: add task dialog")}>Add Task</Button>
      </div>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardContent className="flex flex-col gap-2 pt-6 md:flex-row md:items-center">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search tasks" className="md:max-w-xs" />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="md:w-[150px]"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="todo">To Do</SelectItem>
      <SelectItem value="inprogress">In Progress</SelectItem>
      <SelectItem value="done">Done</SelectItem>
      </SelectContent>
      </Select>
      <Select value={priorityFilter} onValueChange={setPriorityFilter}>
      <SelectTrigger className="md:w-[150px]"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="any">Any</SelectItem>
      <SelectItem value="low">Low</SelectItem>
      <SelectItem value="medium">Medium</SelectItem>
      <SelectItem value="high">High</SelectItem>
      </SelectContent>
      </Select>
      <Button variant="outline" onClick={() => { setStatusFilter("all"); setPriorityFilter("any"); setQuery("") }}>Clear</Button>
      </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
      {columns.map((column) => (
      <Card key={column}>
      <CardHeader className="pb-3">
      <CardTitle className="text-base">{columnLabels[column]} ({grouped[column].length})</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      {grouped[column].map((task) => (
      <div key={task.id} className="rounded-lg border border-border bg-card p-3 transition-colors duration-200 hover:bg-muted/40">
      <div className="mb-2 flex items-start justify-between gap-2">
      <p className="text-sm font-medium text-foreground">{task.title}</p>
      <TaskQuickActions onAction={(action) => window.alert(`${action}: ${task.title}`)} />
      </div>
      <div className="flex items-center justify-between">
      <PriorityBadge priority={task.priority} />
      <p className="text-xs text-muted-foreground">Due {task.due}</p>
      </div>
      </div>
      ))}
      </CardContent>
      </Card>
      ))}
      </div>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader>
      <CardTitle>All tasks</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Task</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Assignee</TableHead>
      <TableHead>Updated</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[
      { id: "1", task: "Finalize onboarding checklist", status: "todo", assignee: "Priya", updated: "Today" },
      { id: "2", task: "Audit error states on dashboard", status: "inprogress", assignee: "Alex", updated: "1h ago" },
      { id: "3", task: "Write release notes", status: "done", assignee: "Riya", updated: "Yesterday" },
      ].map((row) => (
      <TableRow key={row.id}>
      <TableCell className="font-medium">{row.task}</TableCell>
      <TableCell><StatusBadge status={row.status} /></TableCell>
      <TableCell>{row.assignee}</TableCell>
      <TableCell>{row.updated}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
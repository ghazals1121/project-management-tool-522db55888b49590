import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";

export default function Projects() {
    const projects = [
      { id: "p1", name: "Website Revamp", status: "active", description: "Refresh landing pages and onboarding flows.", progress: 72, dueDate: "May 2", team: ["PM", "AL", "RJ"] },
      { id: "p2", name: "Mobile App", status: "active", description: "Improve sprint board and push notifications.", progress: 44, dueDate: "May 14", team: ["KR", "MN", "SV"] },
      { id: "p3", name: "Billing Cleanup", status: "completed", description: "Resolve reconciliation gaps across invoices.", progress: 100, dueDate: "Apr 5", team: ["JT", "ND"] },
    ]
    const [query, setQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState("all")
    const filteredProjects = useMemo(() => {
      return projects.filter((project) => {
        const matchesQuery = project.name.toLowerCase().includes(query.toLowerCase())
        const matchesStatus = statusFilter === "all" || project.status === statusFilter
        return matchesQuery && matchesStatus
      })
    }, [query, statusFilter])
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4">
      <Card>
      <CardContent className="flex flex-col gap-2 pt-6 md:flex-row md:items-center md:justify-between">
      <div className="flex w-full flex-col gap-2 md:max-w-md md:flex-row">
      <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" />
      <Select value={statusFilter} onValueChange={setStatusFilter}>
      <SelectTrigger className="w-full md:w-[150px]"><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="all">All</SelectItem>
      <SelectItem value="active">Active</SelectItem>
      <SelectItem value="completed">Completed</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <Button>New Project</Button>
      </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {filteredProjects.length ? filteredProjects.map((project) => (
      <Card key={project.id} className="shadow-sm">
      <CardHeader>
      <div className="flex items-center justify-between gap-2">
      <CardTitle className="text-base">{project.name}</CardTitle>
      <Badge variant={project.status === "active" ? "default" : "secondary"}>{project.status}</Badge>
      </div>
      <CardDescription>{project.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3">
      <div>
      <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
      <span>Progress</span><span>{project.progress}%</span>
      </div>
      <Progress value={project.progress} />
      </div>
      <div className="flex items-center justify-between">
      <div className="flex -space-x-2">
      {project.team.map((member) => (
      <Avatar key={member} className="h-7 w-7 border border-background">
      <AvatarFallback className="text-[10px]">{member}</AvatarFallback>
      </Avatar>
      ))}
      </div>
      <p className="text-xs text-muted-foreground">Due {project.dueDate}</p>
      </div>
      </CardContent>
      </Card>
      )) : (
      <Card className="md:col-span-2 xl:col-span-3">
      <CardContent className="py-10 text-center text-sm text-muted-foreground">No projects yet. Create your first project.</CardContent>
      </Card>
      )}
      </div>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Task distribution by assignee</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Assignee</TableHead>
      <TableHead>Open Tasks</TableHead>
      <TableHead>In Progress</TableHead>
      <TableHead>Done This Week</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[
      { name: "Alex Lee", open: 6, progress: 3, done: 5 },
      { name: "Riya Jain", open: 4, progress: 4, done: 6 },
      { name: "Nina Das", open: 3, progress: 2, done: 7 },
      { name: "Sam Verma", open: 5, progress: 2, done: 4 },
      ].map((row) => (
      <TableRow key={row.name}>
      <TableCell className="font-medium">{row.name}</TableCell>
      <TableCell><Badge variant="outline">{row.open}</Badge></TableCell>
      <TableCell><Badge>{row.progress}</Badge></TableCell>
      <TableCell>{row.done}</TableCell>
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
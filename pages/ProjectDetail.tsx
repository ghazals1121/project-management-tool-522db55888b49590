import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ProjectDetail() {
    const { projectId = "1" } = useParams()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState("overview")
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
      <div className="flex items-center gap-2">
      <Badge variant="secondary">Project #{projectId}</Badge>
      <Button onClick={() => navigate(`/projects/${projectId}/tasks`)}>Create Task</Button>
      </div>
      </div>
      </section>
  <section className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-2">
      <CardHeader>
      <div className="flex flex-wrap items-center gap-2">
      <Badge>Active</Badge>
      <Badge variant="outline">Platform</Badge>
      </div>
      <CardTitle>Website Revamp</CardTitle>
      <CardDescription>Improve first-session activation across onboarding and dashboard surfaces.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-1">
      <div className="flex items-center justify-between text-sm text-muted-foreground"><span>Project Progress</span><span>72%</span></div>
      <Progress value={72} />
      </div>
      <div className="flex items-center gap-2">
      <p className="text-sm text-muted-foreground">Owners</p>
      <div className="flex -space-x-2">
      {['PM', 'AL', 'RJ'].map((owner) => (
      <Avatar key={owner} className="h-8 w-8 border border-background">
      <AvatarFallback className="text-xs">{owner}</AvatarFallback>
      </Avatar>
      ))}
      </div>
      </div>
      </CardContent>
      </Card>

      <div className="grid gap-4">
      <Card>
      <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Open Tasks</CardTitle></CardHeader>
      <CardContent><p className="text-3xl font-semibold">14</p></CardContent>
      </Card>
      <Card>
      <CardHeader className="pb-2"><CardTitle className="text-sm text-muted-foreground">Overdue</CardTitle></CardHeader>
      <CardContent><p className="text-3xl font-semibold text-destructive">2</p></CardContent>
      </Card>
      </div>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Latest updates</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      {[
      { id: 'u1', action: 'Riya moved "Checkout QA" to In Progress', time: '20 min ago', type: 'Status' },
      { id: 'u2', action: 'Alex added 3 subtasks to "Navigation polish"', time: '1 hour ago', type: 'Scope' },
      { id: 'u3', action: 'Nina marked "Pricing bugfix" complete', time: 'Today', type: 'Complete' },
      ].map((event, index) => (
      <div key={event.id}>
      <div className="flex items-center justify-between gap-3">
      <p className="text-sm text-foreground">{event.action}</p>
      <Badge variant="outline">{event.type}</Badge>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{event.time}</p>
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
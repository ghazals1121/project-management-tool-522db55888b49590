import { useParams } from "react-router-dom";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Textarea } from "../components/ui/textarea";
import React from "react";
import PriorityBadge from "../components/PriorityBadge";
import StatusBadge from "../components/StatusBadge";

import { useState } from "react";

export default function TaskDetail() {
    const [status, setStatus] = useState("inprogress")
    const [assignee, setAssignee] = useState("Alex")
    const [newComment, setNewComment] = useState("")
    const [comments, setComments] = useState([
      { id: "c1", author: "Riya", body: "@Alex please verify checklist item #4 before EOD.", time: "10m ago" },
      { id: "c2", author: "Alex", body: "Looks good. I am testing edge cases now.", time: "35m ago" },
    ])
    const handleAddComment = () => {
      setComments((prev) => [
        { id: `c${prev.length + 1}`, author: "You", body: newComment, time: "Just now" },
        ...prev,
      ])
      setNewComment("")
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-2">
      <CardHeader>
      <CardTitle>Finalize onboarding checklist</CardTitle>
      <CardDescription>Complete final QA pass and stakeholder sign-off before launch.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
      <StatusBadge status={status} />
      <PriorityBadge priority="high" />
      <p className="text-sm text-muted-foreground">Due Apr 12</p>
      </div>
      <p className="text-sm text-muted-foreground">This task tracks all remaining launch-blockers and final documentation updates.</p>
      <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => setStatus("todo")}>Set To Do</Button>
      <Button variant="outline" onClick={() => setStatus("inprogress")}>Set In Progress</Button>
      <Button onClick={() => setStatus("done")}>Mark Complete</Button>
      </div>
      </CardContent>
      </Card>

      <Card>
      <CardHeader>
      <CardTitle>Assignee</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
      <div className="flex items-center gap-3">
      <Avatar>
      <AvatarFallback>{assignee.slice(0, 2).toUpperCase()}</AvatarFallback>
      </Avatar>
      <div>
      <p className="text-sm font-medium">{assignee}</p>
      <p className="text-xs text-muted-foreground">Collaborator</p>
      </div>
      </div>
      <Select value={assignee} onValueChange={setAssignee}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="Alex">Alex</SelectItem>
      <SelectItem value="Riya">Riya</SelectItem>
      <SelectItem value="Nina">Nina</SelectItem>
      </SelectContent>
      </Select>
      </CardContent>
      </Card>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Comments & Mentions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
      <div className="space-y-2">
      <Textarea
      value={newComment}
      onChange={(event) => setNewComment(event.target.value)}
      placeholder="Write a comment and use @ to mention collaborators"
      />
      <div className="flex justify-end">
      <Button onClick={handleAddComment} disabled={!newComment.trim()}>Post Comment</Button>
      </div>
      </div>
      <Separator />
      <div className="space-y-4">
      {comments.map((comment) => (
      <div key={comment.id} className="flex items-start gap-3">
      <Avatar className="h-8 w-8"><AvatarFallback>{comment.author.slice(0, 2).toUpperCase()}</AvatarFallback></Avatar>
      <div className="flex-1 rounded-lg border border-border p-3">
      <div className="mb-1 flex items-center justify-between">
      <p className="text-sm font-medium">{comment.author}</p>
      <p className="text-xs text-muted-foreground">{comment.time}</p>
      </div>
      <p className="text-sm text-foreground">{comment.body}</p>
      </div>
      </div>
      ))}
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader><CardTitle>Status and assignment history</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      {[
      { id: "l1", text: "Status changed to In Progress by Priya", type: "Status", when: "Today 9:20" },
      { id: "l2", text: "Assignee changed from Nina to Alex", type: "Assignment", when: "Yesterday" },
      { id: "l3", text: "Task created in Website Revamp project", type: "Created", when: "2 days ago" },
      ].map((entry, index) => (
      <div key={entry.id}>
      <div className="flex items-center justify-between gap-2">
      <p className="text-sm text-foreground">{entry.text}</p>
      <Badge variant="outline">{entry.type}</Badge>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">{entry.when}</p>
      {index < 2 ? <Separator className="mt-3" /> : null}
      </div>
      ))}
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
import React from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";

export default function Feedback() {
    const [form, setForm] = useState({ subject: "", category: "feature", priority: "medium", details: "" })
    const handleSubmit = () => {
      if (!form.subject.trim() || !form.details.trim()) {
        window.alert("Please complete subject and details.")
        return
      }

      window.alert("Feedback submitted. Thanks for helping us improve!")
      setForm({ subject: "", category: "feature", priority: "medium", details: "" })
    }
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4 lg:grid-cols-3">
      <Card className="lg:col-span-1">
      <CardHeader>
      <Badge variant="secondary" className="w-fit">Product Feedback</Badge>
      <CardTitle>Help us improve ProjectPulse</CardTitle>
      <CardDescription>Tell us what works, what doesn't, and what you'd like next.</CardDescription>
      </CardHeader>
      <CardContent>
      <p className="text-sm text-muted-foreground">Your input directly influences the roadmap and sprint priorities.</p>
      </CardContent>
      </Card>

      <Card className="lg:col-span-2">
      <CardHeader><CardTitle>Submit feedback</CardTitle></CardHeader>
      <CardContent className="grid gap-4">
      <div className="grid gap-2">
      <Label htmlFor="subject">Subject</Label>
      <Input id="subject" value={form.subject} onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))} />
      </div>
      <div className="grid gap-2 md:grid-cols-2">
      <div className="grid gap-2">
      <Label>Category</Label>
      <Select value={form.category} onValueChange={(value) => setForm((prev) => ({ ...prev, category: value }))}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="bug">Bug</SelectItem>
      <SelectItem value="feature">Feature Request</SelectItem>
      <SelectItem value="usability">Usability</SelectItem>
      <SelectItem value="general">General</SelectItem>
      </SelectContent>
      </Select>
      </div>
      <div className="grid gap-2">
      <Label>Priority</Label>
      <Select value={form.priority} onValueChange={(value) => setForm((prev) => ({ ...prev, priority: value }))}>
      <SelectTrigger><SelectValue /></SelectTrigger>
      <SelectContent>
      <SelectItem value="low">Low</SelectItem>
      <SelectItem value="medium">Medium</SelectItem>
      <SelectItem value="high">High</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </div>
      <div className="grid gap-2">
      <Label htmlFor="details">Details</Label>
      <Textarea id="details" value={form.details} onChange={(event) => setForm((prev) => ({ ...prev, details: event.target.value }))} placeholder="Share context, expected behavior, and impact." />
      </div>
      <div className="flex justify-end">
      <Button onClick={handleSubmit}>Submit Feedback</Button>
      </div>
      </CardContent>
      </Card>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Your feedback history</CardTitle>
      </CardHeader>
      <CardContent className="overflow-x-auto">
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Subject</TableHead>
      <TableHead>Category</TableHead>
      <TableHead>Priority</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[
      { id: "f1", subject: "Bulk task edit support", category: "Feature", priority: "High", status: "Reviewed" },
      { id: "f2", subject: "Comment notifications delayed", category: "Bug", priority: "Medium", status: "In Progress" },
      { id: "f3", subject: "Simpler archive action", category: "Usability", priority: "Low", status: "Planned" },
      ].map((row) => (
      <TableRow key={row.id}>
      <TableCell className="font-medium">{row.subject}</TableCell>
      <TableCell>{row.category}</TableCell>
      <TableCell>{row.priority}</TableCell>
      <TableCell><Badge variant="outline">{row.status}</Badge></TableCell>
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
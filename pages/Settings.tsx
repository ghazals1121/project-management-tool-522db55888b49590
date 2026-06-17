import React from "react";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Switch } from "../components/ui/switch";

import { useState } from "react";

export default function Settings() {
    const [profile, setProfile] = useState({ name: "Priya Mehta", email: "priya@projectpulse.app", role: "Project Owner" })
    const [toggles, setToggles] = useState({ assignments: true, mentions: true, weekly: false })
    const labels: Record<string, string> = {
      assignments: "Task Assignment Alerts",
      mentions: "Mention Alerts",
      weekly: "Weekly Summary",
    }
    const [organization, setOrganization] = useState({ name: "ProjectPulse Labs", timezone: "UTC+05:30" })
  return (
   <div className="w-full min-w-0 overflow-x-hidden">
      <div className="mx-auto flex w-full min-w-0 max-w-7xl flex-col gap-6">
          <section className="grid gap-4 lg:grid-cols-2">
      <Card>
      <CardHeader>
      <CardTitle>Profile</CardTitle>
      <CardDescription>Update your details used across assignments and comments.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
      <div className="flex items-center gap-3">
      <Avatar className="h-10 w-10"><AvatarFallback>PM</AvatarFallback></Avatar>
      <p className="text-sm text-muted-foreground">Project Owner</p>
      </div>
      <div className="grid gap-2">
      <Label htmlFor="name">Name</Label>
      <Input id="name" value={profile.name} onChange={(event) => setProfile((prev) => ({ ...prev, name: event.target.value }))} />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" value={profile.email} onChange={(event) => setProfile((prev) => ({ ...prev, email: event.target.value }))} />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="role">Role</Label>
      <Input id="role" value={profile.role} onChange={(event) => setProfile((prev) => ({ ...prev, role: event.target.value }))} />
      </div>
      <div className="flex justify-end"><Button onClick={() => window.alert("Profile saved")}>Save Profile</Button></div>
      </CardContent>
      </Card>

      <Card>
      <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
      <CardContent className="space-y-3">
      {Object.entries(toggles).map(([key, value]) => (
      <div key={key} className="flex items-center justify-between rounded-lg border border-border px-3 py-2">
      <p className="text-sm text-foreground">{labels[key]}</p>
      <Switch checked={value} onCheckedChange={(checked) => setToggles((prev) => ({ ...prev, [key]: checked }))} />
      </div>
      ))}
      <div className="flex justify-end"><Button variant="outline" onClick={() => window.alert("Preferences updated")}>Save Preferences</Button></div>
      </CardContent>
      </Card>
      </section>
  <section className="grid gap-4">
      <Card>
      <CardHeader>
      <CardTitle>Organization</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 md:max-w-xl">
      <div className="grid gap-2">
      <Label htmlFor="org">Organization Name</Label>
      <Input id="org" value={organization.name} onChange={(event) => setOrganization((prev) => ({ ...prev, name: event.target.value }))} />
      </div>
      <div className="grid gap-2">
      <Label htmlFor="timezone">Timezone</Label>
      <Input id="timezone" value={organization.timezone} onChange={(event) => setOrganization((prev) => ({ ...prev, timezone: event.target.value }))} />
      </div>
      <div className="flex justify-end">
      <Button onClick={() => window.alert("Organization settings saved")}>Save Organization</Button>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}
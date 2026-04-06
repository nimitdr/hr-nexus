import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { employees } from "@/lib/mock-data";
import { Clock, LogIn, LogOut, CheckCircle } from "lucide-react";
import { toast } from "sonner";

const todayAttendance = employees.filter(e => e.status === "active").map((e, i) => ({
  ...e,
  checkIn: i < 7 ? `09:${String(Math.floor(Math.random() * 30)).padStart(2, "0")} AM` : null,
  checkOut: i < 5 ? `05:${String(Math.floor(Math.random() * 30)).padStart(2, "0")} PM` : null,
  hours: i < 5 ? `${7 + Math.random().toFixed(1)}h` : i < 7 ? "In progress" : "Not checked in",
}));

const Attendance = () => {
  const [checkedIn, setCheckedIn] = useState(false);

  return (
    <div className="space-y-6">
      <div className="page-header">
        <h1 className="page-title">Attendance</h1>
        <p className="page-description">Track daily attendance and work hours</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Present Today", value: "42", icon: CheckCircle, color: "text-success" },
          { title: "Absent", value: "5", icon: Clock, color: "text-destructive" },
          { title: "Late Arrivals", value: "3", icon: LogIn, color: "text-warning" },
          { title: "Avg. Hours", value: "8.1h", icon: Clock, color: "text-info" },
        ].map((s) => (
          <Card key={s.title} className="stat-card">
            <CardContent className="p-0 flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">{s.title}</p>
                <p className="text-2xl font-bold mt-1">{s.value}</p>
              </div>
              <s.icon className={`h-8 w-8 ${s.color} opacity-50`} />
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base">My Attendance</CardTitle>
          <Button
            variant={checkedIn ? "outline" : "default"}
            onClick={() => { setCheckedIn(!checkedIn); toast.success(checkedIn ? "Checked out!" : "Checked in!"); }}
          >
            {checkedIn ? <><LogOut className="h-4 w-4 mr-2" />Check Out</> : <><LogIn className="h-4 w-4 mr-2" />Check In</>}
          </Button>
        </CardHeader>
      </Card>

      <div className="data-table">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Employee</TableHead>
              <TableHead>Check In</TableHead>
              <TableHead>Check Out</TableHead>
              <TableHead>Hours</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {todayAttendance.map((a) => (
              <TableRow key={a.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full avatar-gradient flex items-center justify-center text-primary-foreground text-xs font-medium">{a.name.split(" ").map(n => n[0]).join("")}</div>
                    <span className="text-sm font-medium">{a.name}</span>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{a.checkIn || "—"}</TableCell>
                <TableCell className="text-sm">{a.checkOut || "—"}</TableCell>
                <TableCell className="text-sm">{a.hours}</TableCell>
                <TableCell>
                  <Badge variant={a.checkIn ? "default" : "secondary"}>{a.checkIn ? "Present" : "Absent"}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Attendance;

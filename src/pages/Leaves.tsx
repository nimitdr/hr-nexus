import { leaveRequests } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Check, X, Calendar } from "lucide-react";
import { toast } from "sonner";

const statusBadge: Record<string, "default" | "secondary" | "destructive"> = {
  pending: "secondary",
  approved: "default",
  rejected: "destructive",
};

const Leaves = () => (
  <div className="space-y-6">
    <div className="page-header flex items-center justify-between">
      <div>
        <h1 className="page-title">Leave Management</h1>
        <p className="page-description">Manage leave requests and approvals</p>
      </div>
      <Dialog>
        <DialogTrigger asChild>
          <Button size="sm"><Plus className="h-4 w-4 mr-2" />Request Leave</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader><DialogTitle>Apply for Leave</DialogTitle></DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Leave Type</Label>
              <Select><SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="sick">Sick Leave</SelectItem>
                  <SelectItem value="vacation">Vacation</SelectItem>
                  <SelectItem value="personal">Personal</SelectItem>
                  <SelectItem value="maternity">Maternity</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2"><Label>Start Date</Label><Input type="date" /></div>
              <div className="space-y-2"><Label>End Date</Label><Input type="date" /></div>
            </div>
            <div className="space-y-2"><Label>Reason</Label><Textarea placeholder="Describe your reason..." /></div>
            <Button className="w-full" onClick={() => toast.success("Leave request submitted!")}>Submit Request</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[
        { title: "Pending", value: leaveRequests.filter(l => l.status === "pending").length, color: "text-warning" },
        { title: "Approved", value: leaveRequests.filter(l => l.status === "approved").length, color: "text-success" },
        { title: "Rejected", value: leaveRequests.filter(l => l.status === "rejected").length, color: "text-destructive" },
      ].map((s) => (
        <Card key={s.title} className="stat-card">
          <CardContent className="p-0">
            <p className="text-sm text-muted-foreground">{s.title}</p>
            <p className={`text-3xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="data-table">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Employee</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Duration</TableHead>
            <TableHead>Reason</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leaveRequests.map((lr) => (
            <TableRow key={lr.id}>
              <TableCell className="font-medium text-sm">{lr.employeeName}</TableCell>
              <TableCell><Badge variant="outline" className="capitalize">{lr.type}</Badge></TableCell>
              <TableCell className="text-sm">{new Date(lr.startDate).toLocaleDateString()} — {new Date(lr.endDate).toLocaleDateString()}</TableCell>
              <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{lr.reason}</TableCell>
              <TableCell><Badge variant={statusBadge[lr.status]} className="capitalize">{lr.status}</Badge></TableCell>
              <TableCell className="text-right">
                {lr.status === "pending" && (
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-success" onClick={() => toast.success("Leave approved")}><Check className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => toast.success("Leave rejected")}><X className="h-4 w-4" /></Button>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
);

export default Leaves;

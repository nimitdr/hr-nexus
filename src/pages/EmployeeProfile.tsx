import { useParams, useNavigate } from "react-router-dom";
import { employees } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Mail, Phone, MapPin, Building, Calendar, DollarSign, Pencil } from "lucide-react";

const EmployeeProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const emp = employees.find((e) => e.id === id);

  if (!emp) return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <p className="text-lg font-medium">Employee not found</p>
        <Button variant="outline" className="mt-4" onClick={() => navigate("/employees")}>Back to Employees</Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <Button variant="ghost" onClick={() => navigate("/employees")} className="gap-2">
        <ArrowLeft className="h-4 w-4" />Back to Employees
      </Button>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Profile Card */}
        <Card className="lg:w-80 flex-shrink-0">
          <CardContent className="pt-6 text-center">
            <div className="w-20 h-20 rounded-full avatar-gradient flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto">
              {emp.name.split(" ").map(n => n[0]).join("")}
            </div>
            <h2 className="text-xl font-bold mt-4">{emp.name}</h2>
            <p className="text-muted-foreground">{emp.role}</p>
            <Badge variant="secondary" className="mt-2">{emp.department}</Badge>
            <div className="mt-6 space-y-3 text-left">
              <div className="flex items-center gap-3 text-sm"><Mail className="h-4 w-4 text-muted-foreground" />{emp.email}</div>
              <div className="flex items-center gap-3 text-sm"><Phone className="h-4 w-4 text-muted-foreground" />{emp.phone}</div>
              <div className="flex items-center gap-3 text-sm"><MapPin className="h-4 w-4 text-muted-foreground" />{emp.address || "Not specified"}</div>
              <div className="flex items-center gap-3 text-sm"><Building className="h-4 w-4 text-muted-foreground" />{emp.department}</div>
              <div className="flex items-center gap-3 text-sm"><Calendar className="h-4 w-4 text-muted-foreground" />{new Date(emp.joiningDate).toLocaleDateString()}</div>
              <div className="flex items-center gap-3 text-sm"><DollarSign className="h-4 w-4 text-muted-foreground" />${emp.salary.toLocaleString()}/yr</div>
            </div>
            <Button className="w-full mt-6" variant="outline"><Pencil className="h-4 w-4 mr-2" />Edit Profile</Button>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex-1">
          <Tabs defaultValue="overview">
            <TabsList>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="attendance">Attendance</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-4 space-y-4">
              <Card>
                <CardHeader><CardTitle className="text-base">Employment Details</CardTitle></CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    <div><p className="text-xs text-muted-foreground">Employee ID</p><p className="font-mono text-sm font-medium">{emp.id}</p></div>
                    <div><p className="text-xs text-muted-foreground">Status</p><p className="text-sm font-medium capitalize">{emp.status}</p></div>
                    <div><p className="text-xs text-muted-foreground">Department</p><p className="text-sm font-medium">{emp.department}</p></div>
                    <div><p className="text-xs text-muted-foreground">Role</p><p className="text-sm font-medium">{emp.role}</p></div>
                    <div><p className="text-xs text-muted-foreground">Joining Date</p><p className="text-sm font-medium">{new Date(emp.joiningDate).toLocaleDateString()}</p></div>
                    <div><p className="text-xs text-muted-foreground">Annual Salary</p><p className="text-sm font-medium">${emp.salary.toLocaleString()}</p></div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="attendance" className="mt-4">
              <Card><CardContent className="py-12 text-center text-muted-foreground">Attendance records will appear here</CardContent></Card>
            </TabsContent>
            <TabsContent value="performance" className="mt-4">
              <Card><CardContent className="py-12 text-center text-muted-foreground">Performance data will appear here</CardContent></Card>
            </TabsContent>
            <TabsContent value="documents" className="mt-4">
              <Card><CardContent className="py-12 text-center text-muted-foreground">Documents will appear here</CardContent></Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default EmployeeProfile;

export interface Employee {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: string;
  salary: number;
  joiningDate: string;
  status: "active" | "inactive" | "on-leave";
  avatar?: string;
  address?: string;
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  type: "sick" | "vacation" | "personal" | "maternity";
  startDate: string;
  endDate: string;
  status: "pending" | "approved" | "rejected";
  reason: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  timestamp: string;
  type: "login" | "action" | "system";
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning";
}

export const departments = ["Engineering", "Design", "Marketing", "Sales", "HR", "Finance", "Operations"];

export const employees: Employee[] = [
  { id: "EMP-001", name: "Sarah Johnson", email: "sarah.j@company.com", phone: "+1 555-0101", department: "Engineering", role: "Senior Developer", salary: 95000, joiningDate: "2022-03-15", status: "active" },
  { id: "EMP-002", name: "Michael Chen", email: "m.chen@company.com", phone: "+1 555-0102", department: "Design", role: "UI/UX Lead", salary: 88000, joiningDate: "2021-07-01", status: "active" },
  { id: "EMP-003", name: "Emily Rodriguez", email: "e.rodriguez@company.com", phone: "+1 555-0103", department: "Marketing", role: "Marketing Manager", salary: 82000, joiningDate: "2023-01-10", status: "active" },
  { id: "EMP-004", name: "James Wilson", email: "j.wilson@company.com", phone: "+1 555-0104", department: "Sales", role: "Sales Executive", salary: 75000, joiningDate: "2022-09-20", status: "on-leave" },
  { id: "EMP-005", name: "Lisa Anderson", email: "l.anderson@company.com", phone: "+1 555-0105", department: "HR", role: "HR Specialist", salary: 70000, joiningDate: "2023-05-12", status: "active" },
  { id: "EMP-006", name: "David Kim", email: "d.kim@company.com", phone: "+1 555-0106", department: "Engineering", role: "DevOps Engineer", salary: 92000, joiningDate: "2021-11-08", status: "active" },
  { id: "EMP-007", name: "Anna Martinez", email: "a.martinez@company.com", phone: "+1 555-0107", department: "Finance", role: "Financial Analyst", salary: 78000, joiningDate: "2022-06-25", status: "active" },
  { id: "EMP-008", name: "Robert Taylor", email: "r.taylor@company.com", phone: "+1 555-0108", department: "Operations", role: "Operations Lead", salary: 85000, joiningDate: "2021-04-03", status: "inactive" },
  { id: "EMP-009", name: "Jennifer Lee", email: "j.lee@company.com", phone: "+1 555-0109", department: "Engineering", role: "Frontend Developer", salary: 80000, joiningDate: "2023-02-14", status: "active" },
  { id: "EMP-010", name: "Thomas Brown", email: "t.brown@company.com", phone: "+1 555-0110", department: "Sales", role: "Account Manager", salary: 72000, joiningDate: "2022-12-01", status: "active" },
];

export const leaveRequests: LeaveRequest[] = [
  { id: "LV-001", employeeId: "EMP-004", employeeName: "James Wilson", type: "vacation", startDate: "2024-04-01", endDate: "2024-04-05", status: "pending", reason: "Family vacation" },
  { id: "LV-002", employeeId: "EMP-003", employeeName: "Emily Rodriguez", type: "sick", startDate: "2024-03-28", endDate: "2024-03-29", status: "approved", reason: "Medical appointment" },
  { id: "LV-003", employeeId: "EMP-006", employeeName: "David Kim", type: "personal", startDate: "2024-04-10", endDate: "2024-04-10", status: "pending", reason: "Personal matter" },
];

export const activityLogs: ActivityLog[] = [
  { id: "1", user: "Sarah Johnson", action: "Logged in", timestamp: "2 min ago", type: "login" },
  { id: "2", user: "Admin", action: "Approved leave for James Wilson", timestamp: "15 min ago", type: "action" },
  { id: "3", user: "Michael Chen", action: "Updated profile information", timestamp: "1 hour ago", type: "action" },
  { id: "4", user: "System", action: "Payroll processed for March 2024", timestamp: "3 hours ago", type: "system" },
  { id: "5", user: "Emily Rodriguez", action: "Submitted leave request", timestamp: "5 hours ago", type: "action" },
  { id: "6", user: "David Kim", action: "Logged out", timestamp: "6 hours ago", type: "login" },
];

export const notifications: Notification[] = [
  { id: "1", title: "Leave Request", message: "James Wilson requested vacation leave", time: "5 min ago", read: false, type: "warning" },
  { id: "2", title: "New Employee", message: "Jennifer Lee has joined Engineering", time: "1 hour ago", read: false, type: "success" },
  { id: "3", title: "System Update", message: "Payroll module updated successfully", time: "3 hours ago", read: true, type: "info" },
];

export const attendanceData = [
  { day: "Mon", present: 45, absent: 3, late: 2 },
  { day: "Tue", present: 47, absent: 2, late: 1 },
  { day: "Wed", present: 44, absent: 4, late: 2 },
  { day: "Thu", present: 46, absent: 3, late: 1 },
  { day: "Fri", present: 42, absent: 5, late: 3 },
];

export const employeeGrowthData = [
  { month: "Jan", count: 38 },
  { month: "Feb", count: 40 },
  { month: "Mar", count: 42 },
  { month: "Apr", count: 45 },
  { month: "May", count: 47 },
  { month: "Jun", count: 50 },
];

export const departmentDistribution = [
  { name: "Engineering", value: 15, fill: "hsl(var(--chart-1))" },
  { name: "Design", value: 8, fill: "hsl(var(--chart-2))" },
  { name: "Marketing", value: 6, fill: "hsl(var(--chart-3))" },
  { name: "Sales", value: 10, fill: "hsl(var(--chart-4))" },
  { name: "HR", value: 4, fill: "hsl(var(--chart-5))" },
  { name: "Finance", value: 5, fill: "hsl(var(--primary))" },
  { name: "Operations", value: 2, fill: "hsl(var(--accent))" },
];

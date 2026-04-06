import { useState } from "react";
import { Users, UserCheck, Building, Clock, TrendingUp, ArrowUpRight, ArrowDownRight, CalendarOff, AlertTriangle, Zap, Filter } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from "recharts";
import { attendanceData, employeeGrowthData, departmentDistribution, activityLogs, notifications, leaveRequests } from "@/lib/mock-data";

const stats = [
  { title: "Total Employees", value: "50", change: "+12%", trend: "up" as const, icon: Users, accent: "from-primary/20 to-primary/5" },
  { title: "Active Today", value: "45", change: "+5%", trend: "up" as const, icon: UserCheck, accent: "from-success/20 to-success/5" },
  { title: "Departments", value: "7", change: "0%", trend: "neutral" as const, icon: Building, accent: "from-accent/20 to-accent/5" },
  { title: "Avg. Hours", value: "8.2h", change: "-2%", trend: "down" as const, icon: Clock, accent: "from-warning/20 to-warning/5" },
];

const insights = [
  { icon: AlertTriangle, label: "2 leave requests pending approval", type: "warning" as const, action: "Review" },
  { icon: TrendingUp, label: "Attendance up 5% this week", type: "success" as const, action: "Details" },
  { icon: CalendarOff, label: "3 employees on leave tomorrow", type: "info" as const, action: "View" },
  { icon: Zap, label: "Performance reviews due in 5 days", type: "warning" as const, action: "Start" },
];

const timeFilters = ["Today", "This Week", "This Month", "Quarter"];

const Dashboard = () => {
  const [activeFilter, setActiveFilter] = useState("This Week");

  return (
    <div className="space-y-6">
      {/* Header with filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="page-header mb-0">
          <h1 className="page-title">Dashboard</h1>
          <p className="page-description">Welcome back! Here's your workforce overview.</p>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <div className="flex rounded-xl overflow-hidden glass-card-subtle p-1 gap-1">
            {timeFilters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 ${
                  activeFilter === f
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="bento-grid">
        {/* Stats Row - each takes 1 column */}
        {stats.map((stat, i) => (
          <Card key={stat.title} className="animate-fade-in" style={{ animationDelay: `${i * 80}ms` }}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.title}</p>
                  <p className="text-3xl font-bold mt-2 tracking-tight">{stat.value}</p>
                  <div className="flex items-center gap-1.5 mt-2">
                    {stat.trend === "up" ? (
                      <span className="flex items-center gap-0.5 text-xs font-semibold text-success bg-success/10 px-1.5 py-0.5 rounded-md">
                        <ArrowUpRight className="h-3 w-3" />{stat.change}
                      </span>
                    ) : stat.trend === "down" ? (
                      <span className="flex items-center gap-0.5 text-xs font-semibold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded-md">
                        <ArrowDownRight className="h-3 w-3" />{stat.change}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-muted-foreground">{stat.change}</span>
                    )}
                    <span className="text-[10px] text-muted-foreground/60">vs last month</span>
                  </div>
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.accent} flex items-center justify-center`}>
                  <stat.icon className="h-5 w-5 text-foreground/80" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* Attendance Chart - spans 2 cols */}
        <Card className="bento-span-2 bento-row-2">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Attendance Overview</CardTitle>
              <Badge variant="outline" className="text-[10px]">Weekly</Badge>
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={attendanceData} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(220, 15%, 25%, 0.4)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "hsla(222, 20%, 14%, 0.9)",
                    border: "1px solid hsla(220, 20%, 30%, 0.3)",
                    borderRadius: 12,
                    backdropFilter: "blur(12px)",
                    boxShadow: "0 8px 32px hsla(222, 30%, 4%, 0.4)"
                  }}
                  cursor={{ fill: "hsla(220, 15%, 25%, 0.2)" }}
                />
                <Bar dataKey="present" fill="hsl(var(--chart-1))" radius={[6, 6, 0, 0]} />
                <Bar dataKey="absent" fill="hsl(var(--chart-4))" radius={[6, 6, 0, 0]} />
                <Bar dataKey="late" fill="hsl(var(--chart-2))" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Actionable Insights - spans 2 cols, 2 rows */}
        <Card className="bento-span-2 bento-row-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Actionable Insights</CardTitle>
              <Zap className="h-4 w-4 text-warning" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {insights.map((insight, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl transition-all duration-200 hover:bg-muted/20"
                  style={{
                    background: `hsla(${insight.type === "warning" ? "38, 80%, 58%" : insight.type === "success" ? "160, 60%, 50%" : "199, 80%, 55%"}, 0.06)`,
                    border: `1px solid hsla(${insight.type === "warning" ? "38, 80%, 58%" : insight.type === "success" ? "160, 60%, 50%" : "199, 80%, 55%"}, 0.12)`
                  }}
                >
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    insight.type === "warning" ? "bg-warning/15" : insight.type === "success" ? "bg-success/15" : "bg-info/15"
                  }`}>
                    <insight.icon className={`h-4 w-4 ${
                      insight.type === "warning" ? "text-warning" : insight.type === "success" ? "text-success" : "text-info"
                    }`} />
                  </div>
                  <span className="text-sm flex-1">{insight.label}</span>
                  <Button variant="ghost" size="sm" className="text-xs h-7 px-3 rounded-lg hover:bg-muted/30">
                    {insight.action}
                  </Button>
                </div>
              ))}
            </div>

            {/* Quick Pending Leaves */}
            <div className="mt-4 pt-4 border-t border-border/30">
              <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Pending Approvals</p>
              <div className="space-y-2">
                {leaveRequests.filter(l => l.status === "pending").map((lr) => (
                  <div key={lr.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/15 transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full avatar-gradient flex items-center justify-center text-[10px] text-primary-foreground font-medium">
                        {lr.employeeName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-xs font-medium">{lr.employeeName}</p>
                        <p className="text-[10px] text-muted-foreground capitalize">{lr.type} leave</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-success hover:bg-success/10 rounded-md">Approve</Button>
                      <Button variant="ghost" size="sm" className="h-6 px-2 text-[10px] text-destructive hover:bg-destructive/10 rounded-md">Reject</Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Growth Chart - spans 3 cols */}
        <Card className="bento-span-3">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Employee Growth</CardTitle>
              <Badge variant="outline" className="text-[10px]">6 months</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={employeeGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsla(220, 15%, 25%, 0.4)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: 'hsl(220, 10%, 55%)' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    background: "hsla(222, 20%, 14%, 0.9)",
                    border: "1px solid hsla(220, 20%, 30%, 0.3)",
                    borderRadius: 12,
                    backdropFilter: "blur(12px)"
                  }}
                />
                <defs>
                  <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <Area type="monotone" dataKey="count" stroke="hsl(var(--primary))" fill="url(#colorGrowth)" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 3, strokeWidth: 0 }} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Donut */}
        <Card>
          <CardHeader className="pb-1">
            <CardTitle className="text-base">Departments</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={departmentDistribution} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value" strokeWidth={0}>
                  {departmentDistribution.map((entry, index) => (
                    <Cell key={index} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "hsla(222, 20%, 14%, 0.9)",
                    border: "1px solid hsla(220, 20%, 30%, 0.3)",
                    borderRadius: 12
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1.5 mt-1">
              {departmentDistribution.slice(0, 4).map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-[11px]">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.fill }} />
                  <span className="text-muted-foreground truncate">{d.name}</span>
                  <span className="font-semibold ml-auto">{d.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity - spans 2 cols */}
        <Card className="bento-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activityLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/15 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    log.type === "login" ? "bg-success/15" : log.type === "system" ? "bg-info/15" : "bg-primary/15"
                  }`}>
                    <div className={`w-2 h-2 rounded-full ${
                      log.type === "login" ? "bg-success" : log.type === "system" ? "bg-info" : "bg-primary"
                    }`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm"><span className="font-medium">{log.user}</span> {log.action}</p>
                    <p className="text-[11px] text-muted-foreground">{log.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Notifications - spans 2 cols */}
        <Card className="bento-span-2">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Latest Alerts</CardTitle>
              <Badge className="text-[10px] bg-primary/15 text-primary border-0">{notifications.length} new</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {notifications.map((n) => (
                <div key={n.id} className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-muted/15 transition-colors"
                  style={{
                    background: `hsla(${n.type === "warning" ? "38, 80%, 58%" : n.type === "success" ? "160, 60%, 50%" : "199, 80%, 55%"}, 0.04)`,
                  }}
                >
                  <div className={`mt-0.5 w-2 h-2 rounded-full flex-shrink-0 ${
                    n.type === "warning" ? "bg-warning" : n.type === "success" ? "bg-success" : "bg-info"
                  }`} />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                    <p className="text-[10px] text-muted-foreground/50 mt-1">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

import { employees } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Star, TrendingUp, Award, Target } from "lucide-react";

const performanceData = employees.slice(0, 6).map((e) => ({
  name: e.name.split(" ")[0],
  score: Math.floor(60 + Math.random() * 40),
  tasks: Math.floor(10 + Math.random() * 30),
}));

const kpis = [
  { title: "Avg. Score", value: "78%", icon: Star, color: "text-warning" },
  { title: "Top Performers", value: "8", icon: Award, color: "text-success" },
  { title: "Goals Met", value: "85%", icon: Target, color: "text-primary" },
  { title: "Improvement", value: "+12%", icon: TrendingUp, color: "text-info" },
];

const Performance = () => (
  <div className="space-y-6">
    <div className="page-header">
      <h1 className="page-title">Performance & Analytics</h1>
      <p className="page-description">Track employee performance and KPIs</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {kpis.map((k) => (
        <Card key={k.title} className="stat-card">
          <CardContent className="p-0 flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{k.title}</p>
              <p className="text-2xl font-bold mt-1">{k.value}</p>
            </div>
            <k.icon className={`h-8 w-8 ${k.color} opacity-50`} />
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader><CardTitle className="text-base">Performance Scores</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
              <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Employee Ratings</CardTitle></CardHeader>
        <CardContent className="space-y-5">
          {performanceData.map((p) => (
            <div key={p.name} className="space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{p.name}</span>
                <span className="text-muted-foreground">{p.score}%</span>
              </div>
              <Progress value={p.score} className="h-2" />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </div>
);

export default Performance;

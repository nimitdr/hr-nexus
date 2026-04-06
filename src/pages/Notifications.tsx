import { notifications, activityLogs } from "@/lib/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, CheckCheck, Clock, Activity } from "lucide-react";

const Notifications = () => (
  <div className="space-y-6">
    <div className="page-header flex items-center justify-between">
      <div>
        <h1 className="page-title">Notifications</h1>
        <p className="page-description">Stay updated with the latest activities</p>
      </div>
      <Button variant="outline" size="sm"><CheckCheck className="h-4 w-4 mr-2" />Mark all read</Button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Bell className="h-4 w-4" />Notifications</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {notifications.map((n) => (
            <div key={n.id} className={`flex items-start gap-3 p-3 rounded-lg ${!n.read ? "bg-primary/5" : ""}`}>
              <Badge variant={n.type === "warning" ? "destructive" : n.type === "success" ? "default" : "secondary"} className="mt-0.5 text-[10px] h-5">{n.type}</Badge>
              <div className="flex-1">
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-muted-foreground">{n.message}</p>
              </div>
              <span className="text-xs text-muted-foreground flex-shrink-0">{n.time}</span>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base flex items-center gap-2"><Activity className="h-4 w-4" />Activity Log</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {activityLogs.map((log) => (
            <div key={log.id} className="flex items-start gap-3 p-3">
              <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${log.type === "login" ? "bg-success" : log.type === "system" ? "bg-info" : "bg-primary"}`} />
              <div className="flex-1">
                <p className="text-sm"><span className="font-medium">{log.user}</span> {log.action}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5"><Clock className="h-3 w-3" />{log.timestamp}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  </div>
);

export default Notifications;

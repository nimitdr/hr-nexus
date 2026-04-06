import { ReactNode, useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { useAuth } from "@/lib/auth-context";
import { Navigate, useNavigate } from "react-router-dom";
import { Bell, Search, LogOut, Settings, User, ChevronDown, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { notifications } from "@/lib/mock-data";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [readNotifs, setReadNotifs] = useState<string[]>([]);

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  const unreadCount = notifications.filter(n => !readNotifs.includes(n.id)).length;

  const markRead = (id: string) => {
    setReadNotifs(prev => prev.includes(id) ? prev : [...prev, id]);
  };

  const markAllRead = () => {
    setReadNotifs(notifications.map(n => n.id));
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30 glass-header">
            <div className="flex items-center gap-4">
              <SidebarTrigger />
              <div className="hidden md:flex relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search employees, departments..." className="pl-10 w-80 border-0 glass-input" />
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Notifications Popover */}
              <Popover open={notifOpen} onOpenChange={setNotifOpen}>
                <PopoverTrigger asChild>
                  <Button variant="ghost" size="icon" className="relative rounded-xl hover:bg-muted/30">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-[10px] bg-primary text-primary-foreground border-0">
                        {unreadCount}
                      </Badge>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="glass-popover w-80 p-0" align="end" sideOffset={8}>
                  <div className="p-4 flex items-center justify-between">
                    <h4 className="text-sm font-semibold">Notifications</h4>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs text-primary hover:underline">
                        Mark all read
                      </button>
                    )}
                  </div>
                  <Separator className="bg-border/30" />
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((n) => {
                      const isRead = readNotifs.includes(n.id);
                      return (
                        <button
                          key={n.id}
                          onClick={() => markRead(n.id)}
                          className={`w-full text-left p-4 flex items-start gap-3 hover:bg-muted/20 transition-colors ${!isRead ? 'bg-primary/5' : ''}`}
                        >
                          <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${
                            n.type === "warning" ? "bg-warning" : n.type === "success" ? "bg-success" : "bg-info"
                          }`} />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium">{n.title}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
                            <p className="text-xs text-muted-foreground/60 mt-1">{n.time}</p>
                          </div>
                          {isRead && <Check className="h-3 w-3 text-muted-foreground mt-1 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  <Separator className="bg-border/30" />
                  <button
                    onClick={() => { setNotifOpen(false); navigate("/notifications"); }}
                    className="w-full p-3 text-center text-xs text-primary hover:bg-muted/20 transition-colors font-medium"
                  >
                    View all notifications
                  </button>
                </PopoverContent>
              </Popover>

              {/* Profile Popover */}
              <Popover open={profileOpen} onOpenChange={setProfileOpen}>
                <PopoverTrigger asChild>
                  <button className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-muted/30 transition-colors">
                    <div className="w-8 h-8 rounded-full avatar-gradient flex items-center justify-center text-primary-foreground text-sm font-medium">
                      {user?.name?.charAt(0)}
                    </div>
                    <div className="text-left">
                      <span className="text-sm font-medium block leading-tight">{user?.name}</span>
                      <span className="text-[10px] text-muted-foreground capitalize leading-tight">{user?.role}</span>
                    </div>
                    <ChevronDown className="h-3.5 w-3.5 text-muted-foreground ml-1" />
                  </button>
                </PopoverTrigger>
                <PopoverContent className="glass-popover w-64 p-0" align="end" sideOffset={8}>
                  <div className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full avatar-gradient flex items-center justify-center text-primary-foreground font-semibold">
                        {user?.name?.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Badge variant="secondary" className="text-[10px] capitalize">{user?.role}</Badge>
                      <Badge variant="outline" className="text-[10px]">{user?.department}</Badge>
                    </div>
                  </div>
                  <Separator className="bg-border/30" />
                  <div className="p-1.5">
                    <button
                      onClick={() => { setProfileOpen(false); navigate("/settings"); }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-muted/20 transition-colors"
                    >
                      <User className="h-4 w-4 text-muted-foreground" />
                      My Profile
                    </button>
                    <button
                      onClick={() => { setProfileOpen(false); navigate("/settings"); }}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-muted/20 transition-colors"
                    >
                      <Settings className="h-4 w-4 text-muted-foreground" />
                      Settings
                    </button>
                  </div>
                  <Separator className="bg-border/30" />
                  <div className="p-1.5">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      Sign out
                    </button>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </header>
          <main className="flex-1 p-4 lg:p-6 overflow-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}

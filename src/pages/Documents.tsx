import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, Download, Eye, Trash2 } from "lucide-react";
import { toast } from "sonner";

const documents = [
  { id: 1, name: "Employment Contract - Sarah Johnson", type: "Contract", size: "245 KB", date: "2024-01-15", employee: "Sarah Johnson" },
  { id: 2, name: "CV - Michael Chen", type: "CV", size: "180 KB", date: "2024-02-10", employee: "Michael Chen" },
  { id: 3, name: "ID Proof - Emily Rodriguez", type: "ID", size: "120 KB", date: "2024-03-01", employee: "Emily Rodriguez" },
  { id: 4, name: "NDA - David Kim", type: "Legal", size: "300 KB", date: "2024-01-20", employee: "David Kim" },
  { id: 5, name: "Offer Letter - Jennifer Lee", type: "Contract", size: "210 KB", date: "2024-02-14", employee: "Jennifer Lee" },
];

const typeColors: Record<string, string> = { Contract: "default", CV: "secondary", ID: "outline", Legal: "destructive" };

const Documents = () => (
  <div className="space-y-6">
    <div className="page-header flex items-center justify-between">
      <div>
        <h1 className="page-title">Documents</h1>
        <p className="page-description">Manage employee documents securely</p>
      </div>
      <Button size="sm" onClick={() => toast.info("Upload feature coming soon")}>
        <Upload className="h-4 w-4 mr-2" />Upload Document
      </Button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {[
        { title: "Total Documents", value: documents.length, icon: FileText },
        { title: "Contracts", value: documents.filter(d => d.type === "Contract").length, icon: FileText },
        { title: "Storage Used", value: "1.2 MB", icon: FileText },
      ].map((s) => (
        <Card key={s.title} className="stat-card">
          <CardContent className="p-0">
            <p className="text-sm text-muted-foreground">{s.title}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>

    <div className="data-table">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Document</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Employee</TableHead>
            <TableHead>Size</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((doc) => (
            <TableRow key={doc.id}>
              <TableCell>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium">{doc.name}</span>
                </div>
              </TableCell>
              <TableCell><Badge variant={typeColors[doc.type] as any}>{doc.type}</Badge></TableCell>
              <TableCell className="text-sm">{doc.employee}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{doc.size}</TableCell>
              <TableCell className="text-sm text-muted-foreground">{new Date(doc.date).toLocaleDateString()}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Eye className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Download className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-3.5 w-3.5" /></Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  </div>
);

export default Documents;

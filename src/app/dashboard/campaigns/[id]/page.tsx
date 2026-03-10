'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Upload, 
  FileSpreadsheet, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Send,
  MoreVertical,
  Table as TableIcon,
  Filter
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  getCampaignDetail, 
  getRecipients, 
  Campaign, 
  Recipient 
} from '@/lib/mock';
import Link from 'next/link';

export default function CampaignDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [uploadPreview, setUploadPreview] = useState<any[] | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const campaignData = await getCampaignDetail(id as string);
        const recipientsData = await getRecipients(id as string);
        setCampaign(campaignData || null);
        setRecipients(recipientsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Mock upload preview
    setUploadPreview([
      { name: 'Test User 1', phone: '628123456789', status: 'valid' },
      { name: 'Invalid User', phone: '08123', status: 'invalid' },
      { name: 'Duplicate User', phone: '628123456789', status: 'duplicate' },
    ]);
  };

  const getStatusBadge = (status: Recipient['status']) => {
    switch (status) {
      case 'pending':
        return <Badge variant="secondary" className="capitalize">Pending</Badge>;
      case 'sent':
        return <Badge variant="default" className="bg-blue-500 hover:bg-blue-600 capitalize">Sent</Badge>;
      case 'delivered':
        return <Badge variant="outline" className="text-green-600 border-green-600 capitalize">Delivered</Badge>;
      case 'failed':
        return <Badge variant="destructive" className="capitalize">Failed</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const filteredRecipients = recipients.filter((r) => 
    filter === 'all' ? true : r.status === filter
  );

  if (loading || !campaign) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-10 w-48 bg-muted rounded" />
        <div className="h-64 bg-muted/20 rounded" />
      </div>
    );
  }

  const progress = Math.round((recipients.filter(r => r.status !== 'pending').length / recipients.length) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4">
        <Link href="/dashboard/campaigns" className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors transition-all hover:translate-x-[-4px]">
          <ArrowLeft className="h-4 w-4" />
          Back to Campaigns
        </Link>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-3xl font-bold tracking-tight">{campaign.name}</h2>
            <p className="text-muted-foreground">ID: {campaign.id} • Created {new Date(campaign.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="gap-2">
              <MoreVertical className="h-4 w-4" />
              Manage Campaign
            </Button>
            <Button className="gap-2 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90">
              <Send className="h-4 w-4" />
              Start Blasting
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-1 md:col-span-2 shadow-sm border-none bg-card hover:bg-accent/5 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between mb-4">
              <CardTitle className="text-lg">Campaign Progress</CardTitle>
              <Badge variant="outline">{campaign.status}</Badge>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>{progress}% complete</span>
                <span>{recipients.length} recipients</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 border-t">
              <div className="space-y-1 text-center md:text-left">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Sent</p>
                <p className="text-2xl font-bold text-blue-500">{recipients.filter(r => r.status === 'sent').length}</p>
              </div>
              <div className="space-y-1 text-center md:text-left">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Delivered</p>
                <p className="text-2xl font-bold text-green-500">{recipients.filter(r => r.status === 'delivered').length}</p>
              </div>
              <div className="space-y-1 text-center md:text-left">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Failed</p>
                <p className="text-2xl font-bold text-red-500">{recipients.filter(r => r.status === 'failed').length}</p>
              </div>
              <div className="space-y-1 text-center md:text-left">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Pending</p>
                <p className="text-2xl font-bold text-slate-400">{recipients.filter(r => r.status === 'pending').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upload Excel UI */}
        <Card className="shadow-sm border-none bg-card hover:bg-accent/5 transition-colors group">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Upload className="h-5 w-5 text-primary group-hover:scale-110 transition-transform" /> 
              Upload Recipients
            </CardTitle>
            <CardDescription>Upload .xlsx or .csv files to add new recipients to this campaign.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 hover:bg-muted/30 transition-all border-muted group-hover:border-primary/50">
            <input 
              type="file" 
              id="excel-upload" 
              className="hidden" 
              accept=".xlsx,.csv" 
              onChange={handleFileUpload}
            />
            <label htmlFor="excel-upload" className="cursor-pointer text-center">
              <FileSpreadsheet className="h-10 w-10 text-muted-foreground mb-4 mx-auto group-hover:text-primary transition-colors" />
              <p className="text-sm font-medium mb-1">Click to upload or drag & drop</p>
              <p className="text-xs text-muted-foreground">XLSX, CSV (max. 10MB)</p>
            </label>
          </CardContent>
        </Card>
      </div>

      {uploadPreview && (
        <Card className="shadow-lg border-2 border-primary/20 animate-in fade-in slide-in-from-top-4 duration-300">
          <CardHeader className="bg-primary/5">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <TableIcon className="h-5 w-5" /> Preview Upload Data
              </CardTitle>
              <div className="flex gap-2">
                 <Badge className="bg-green-500">1 Valid</Badge>
                 <Badge className="bg-red-500">1 Invalid</Badge>
                 <Badge className="bg-yellow-500">1 Duplicate</Badge>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No.</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Status Mapping</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {uploadPreview.map((row, i) => (
                  <TableRow key={i} className={row.status !== 'valid' ? 'bg-muted/20' : ''}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.phone}</TableCell>
                    <TableCell>
                      {row.status === 'valid' && <Badge variant="outline" className="text-green-600 border-green-600 gap-1"><CheckCircle className="h-3 w-3" /> Valid</Badge>}
                      {row.status === 'invalid' && <Badge variant="outline" className="text-red-600 border-red-600 gap-1"><XCircle className="h-3 w-3" /> Invalid Format</Badge>}
                      {row.status === 'duplicate' && <Badge variant="outline" className="text-yellow-600 border-yellow-600 gap-1"><AlertTriangle className="h-3 w-3" /> Duplicate</Badge>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter className="bg-muted/10 border-t py-4 justify-end gap-3">
             <Button variant="outline" onClick={() => setUploadPreview(null)}>Cancel</Button>
             <Button className="shadow-md shadow-primary/20">Confirm & Import (1)</Button>
          </CardFooter>
        </Card>
      )}

      <Card className="shadow-sm border-none">
        <CardHeader className="flex flex-row items-center justify-between border-b pb-6">
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" /> Recipients List
          </CardTitle>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground mr-2">Filter by Status</span>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="sent">Sent</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="failed">Failed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="p-0 overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 border-none">
                <TableHead className="pl-6 py-4">Name</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-center">Retries</TableHead>
                <TableHead className="pr-6">Error Message</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecipients.map((recipient) => (
                <TableRow key={recipient.id} className="hover:bg-muted/30 transition-colors border-b last:border-0">
                  <TableCell className="pl-6 font-medium">{recipient.name}</TableCell>
                  <TableCell className="font-mono text-xs">{recipient.phone}</TableCell>
                  <TableCell>{getStatusBadge(recipient.status)}</TableCell>
                  <TableCell className="text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-mono font-semibold ${recipient.retryCount > 0 ? 'bg-yellow-100 text-yellow-700' : 'bg-slate-100 text-slate-500'}`}>
                      {recipient.retryCount}
                    </span>
                  </TableCell>
                  <TableCell className="pr-6 text-sm text-red-500">
                    {recipient.errorMessage || '-'}
                  </TableCell>
                </TableRow>
              ))}
              {filteredRecipients.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-32 text-center text-muted-foreground italic">
                    No recipients found for this filter.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

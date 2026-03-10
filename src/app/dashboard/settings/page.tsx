'use client';

import { useState, useEffect } from 'react';
import { 
  Settings2, 
  Key, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Edit2, 
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogFooter, 
  DialogHeader, 
  DialogTitle 
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { getSettings, Setting } from '@/lib/mock';

export default function SettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSetting, setEditingSetting] = useState<Setting | null>(null);
  const [showSecrets, setShowSecrets] = useState<Record<string, boolean>>({});

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const toggleSecret = (key: string) => {
    setShowSecrets(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleUpdateSetting = () => {
    console.log('Updating setting:', editingSetting);
    setEditingSetting(null);
  };

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-10 w-48 bg-muted rounded" />
        <div className="h-64 bg-muted/20 rounded" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">System Settings</h2>
          <p className="text-muted-foreground">Configure your Meta API and system preferences.</p>
        </div>
        <Button variant="outline" className="gap-2 shadow-sm">
          <ShieldCheck className="h-4 w-4 text-green-500" />
          Connection Status: OK
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <Card className="md:col-span-3 shadow-md border-none bg-card hover:bg-accent/5 transition-colors">
          <CardHeader className="bg-muted/30 border-b py-6">
            <CardTitle className="flex items-center gap-2 text-xl">
              <Key className="h-5 w-5 text-primary" /> API Configuration
            </CardTitle>
            <CardDescription>Managed integration with Meta WhatsApp Business API.</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/10 border-none">
                  <TableHead className="pl-6 py-4">Key</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead className="text-right pr-6">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {settings.map((setting) => (
                  <TableRow key={setting.key} className="hover:bg-muted/30 transition-colors border-b last:border-0 h-[72px]">
                    <TableCell className="pl-6 font-mono font-semibold text-primary/80 lowercase">
                      {setting.key}
                    </TableCell>
                    <TableCell className="max-w-[150px] md:max-w-none">
                      <div className="flex items-center gap-2 group">
                        <span className="font-mono text-sm tracking-tight truncate">
                          {setting.isSecret && !showSecrets[setting.key] 
                            ? '••••••••••••••••' 
                            : setting.value}
                        </span>
                        {setting.isSecret && (
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 hover:bg-muted"
                            onClick={() => toggleSecret(setting.key)}
                          >
                            {showSecrets[setting.key] ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                          </Button>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground h-12 leading-relaxed max-w-[200px] line-clamp-2 md:line-clamp-none">
                      {setting.description}
                    </TableCell>
                    <TableCell className="text-right pr-6">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="hover:text-primary transition-colors"
                        onClick={() => setEditingSetting(setting)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Info Sidebar Card */}
        <Card className="shadow-sm border-none bg-primary/5 hover:bg-primary/10 transition-colors">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                    <Info className="h-5 w-5 text-primary" /> Helper Docs
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-1">
                    <p className="text-sm font-semibold">How to get tokens?</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                        Navigate to Meta Developer Portal, select your app, and generate a system user access token.
                    </p>
                </div>
                <Button variant="link" className="p-0 h-auto text-xs text-primary flex items-center gap-1">
                    Meta Developers Guide <ExternalLink className="h-3 w-3" />
                </Button>
            </CardContent>
            <CardFooter className="pt-0">
                <div className="w-full h-24 flex items-center justify-center border-t border-primary/10 mt-6 relative overflow-hidden group">
                   <ChevronRight className="h-4 w-4 text-primary absolute right-2 opacity-30 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                   <div className="text-center font-bold text-primary/10 group-hover:text-primary/20 scale-[4] transition-all absolute select-none">API</div>
                   <span className="text-xs font-semibold text-primary/60">Documentation</span>
                </div>
            </CardFooter>
        </Card>
      </div>

      <Dialog open={!!editingSetting} onOpenChange={() => setEditingSetting(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Setting</DialogTitle>
            <DialogDescription>
              Update the value for {editingSetting?.key}. Changes are applied immediately.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="setting-value">Value</Label>
              <Input
                id="setting-value"
                value={editingSetting?.value || ''}
                onChange={(e) => setEditingSetting(prev => prev ? { ...prev, value: e.target.value } : null)}
                type={editingSetting?.isSecret && !showSecrets[editingSetting.key] ? 'password' : 'text'}
                className="font-mono text-sm"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingSetting(null)}>Cancel</Button>
            <Button onClick={handleUpdateSetting}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

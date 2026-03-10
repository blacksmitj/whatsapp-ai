'use client';

import { useEffect, useState } from 'react';
import { 
  Users, 
  Clock, 
  SendHorizontal, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { getDashboardStats, DashboardStats } from '@/lib/mock';

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  if (loading || !stats) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5 animate-pulse">
        {Array.from({ length: 5 }).map((_, i) => (
          <Card key={i} className="h-32 bg-muted/20" />
        ))}
        <Card className="col-span-full h-40 bg-muted/20" />
      </div>
    );
  }

  const sentPercentage = Math.round((stats.sent / stats.total) * 100);
  const deliveredPercentage = Math.round((stats.delivered / stats.total) * 100);

  const statCards = [
    {
      title: 'Total Recipients',
      value: stats.total,
      icon: Users,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'text-yellow-500',
      bg: 'bg-yellow-100',
    },
    {
      title: 'Sent',
      value: stats.sent,
      icon: SendHorizontal,
      color: 'text-blue-500',
      bg: 'bg-blue-100',
    },
    {
      title: 'Delivered',
      value: stats.delivered,
      icon: CheckCircle2,
      color: 'text-green-500',
      bg: 'bg-green-100',
    },
    {
      title: 'Failed',
      value: stats.failed,
      icon: AlertCircle,
      color: 'text-red-500',
      bg: 'bg-red-100',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Dashboard Overview</h2>
        <p className="text-muted-foreground">Welcome back, admin. Tracking your campaign progress.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
        {statCards.map((card) => (
          <Card key={card.title} className="shadow-sm border-none bg-card hover:bg-accent/5 transition-colors">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.bg}`}>
                <card.icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value.toLocaleString()}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="shadow-sm border-none">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <CardTitle className="text-lg">Overall Blast Progress</CardTitle>
              <p className="text-sm text-muted-foreground">
                Progress based on total recipients and sent status across all active campaigns.
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary">{sentPercentage}%</span>
              <span className="ml-2 text-sm text-muted-foreground">sent</span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span>SENT (Progress)</span>
              <span>{stats.sent} / {stats.total}</span>
            </div>
            <Progress value={sentPercentage} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-medium">
              <span>DELIVERED (Success Rate)</span>
              <span>{stats.delivered} / {stats.sent} sent</span>
            </div>
            <Progress 
                value={stats.sent > 0 ? (stats.delivered / stats.sent) * 100 : 0} 
                className="h-2 bg-blue-100 dark:bg-blue-950" 
            />
          </div>
        </CardContent>
      </Card>
      
      {/* Visual Placeholder for more data */}
      <div className="grid gap-6 md:grid-cols-2">
          <Card className="h-48 flex items-center justify-center border-dashed text-muted-foreground bg-muted/10">
              [Activity Chart Placeholder]
          </Card>
          <Card className="h-48 flex items-center justify-center border-dashed text-muted-foreground bg-muted/10">
              [Recent Alerts Placeholder]
          </Card>
      </div>
    </div>
  );
}

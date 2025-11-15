'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Heart, TrendingUp, DollarSign } from 'lucide-react';
import type { ImpactMetrics } from '@/lib/types';

interface ImpactDashboardProps {
  metrics: ImpactMetrics | null;
}

export function ImpactDashboard({ metrics }: ImpactDashboardProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  if (!metrics) {
    return <div className="text-center py-8 text-muted-foreground">Loading metrics...</div>;
  }

  const metrics_data = [
    {
      title: 'Total Volunteers',
      value: metrics.totalVolunteers,
      description: `${metrics.activeVolunteers} active`,
      icon: Users,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950',
    },
    {
      title: 'Volunteer Hours',
      value: metrics.totalVolunteerHours.toLocaleString(),
      description: 'Total hours served',
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950',
    },
    {
      title: 'Total Donors',
      value: metrics.totalDonors,
      description: `${metrics.recurringDonors} recurring`,
      icon: Heart,
      color: 'text-red-500',
      bgColor: 'bg-red-50 dark:bg-red-950',
    },
    {
      title: 'Total Raised',
      value: formatCurrency(metrics.totalDonationsAmount),
      description: 'Funds raised',
      icon: DollarSign,
      color: 'text-amber-500',
      bgColor: 'bg-amber-50 dark:bg-amber-950',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics_data.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <Card key={index} className="overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={`${metric.bgColor} p-2 rounded-lg`}>
                <Icon className={`w-4 h-4 ${metric.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

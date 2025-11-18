'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, TrendingUp, AlertCircle, ClipboardList } from 'lucide-react';
import { DashboardStats } from '@/types';

interface StatsCardsProps {
  stats: DashboardStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    {
      title: 'Total Staff',
      value: stats.totalStaff,
      icon: Users,
      description: 'Active staff members',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Completion Rate',
      value: `${stats.completionRate}%`,
      icon: TrendingUp,
      description: 'Training completed',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Overdue Items',
      value: stats.overdueCount,
      icon: AlertCircle,
      description: 'Require attention',
      color: 'text-red-600',
      bgColor: 'bg-red-100',
    },
    {
      title: 'Active Assignments',
      value: stats.activeAssignments,
      icon: ClipboardList,
      description: 'In progress',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Card key={card.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {card.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${card.bgColor}`}>
                <Icon className={`h-4 w-4 ${card.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{card.value}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {card.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

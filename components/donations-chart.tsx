'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { Donation, Donor } from '@/lib/types';

interface DonationsChartProps {
  donations: Donation[];
  donors: Donor[];
}

export function DonationsChart({ donations, donors }: DonationsChartProps) {
  // Group donations by month
  const monthlyData = donations.reduce(
    (acc, donation) => {
      const date = new Date(donation.date);
      const monthKey = date.toLocaleString('default', { month: 'short', year: 'numeric' });
      const existing = acc.find((d) => d.month === monthKey);
      if (existing) {
        existing.amount += donation.amount;
        existing.count += 1;
      } else {
        acc.push({ month: monthKey, amount: donation.amount, count: 1 });
      }
      return acc;
    },
    [] as Array<{ month: string; amount: number; count: number }>
  ).slice(-6);

  // Donation type distribution
  const typeDistribution = [
    {
      name: 'One-Time',
      value: donations.filter((d) => d.type === 'one-time').length,
      color: '#3b82f6',
    },
    {
      name: 'Recurring',
      value: donations.filter((d) => d.type === 'recurring').length,
      color: '#10b981',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
        <CardHeader>
          <CardTitle>Monthly Donations</CardTitle>
          <CardDescription>Donation trends over the last 6 months</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
              <Legend />
              <Bar dataKey="amount" fill="#3b82f6" name="Amount (₹)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Donation Types</CardTitle>
          <CardDescription>Distribution of one-time vs recurring donations</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={typeDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {typeDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}

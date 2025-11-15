'use client';

import { useNgoData } from '@/hooks/use-ngo-data';
import { AppSidebar } from '@/components/app-sidebar';
import { ImpactDashboard } from '@/components/impact-dashboard';
import { DonationsChart } from '@/components/donations-chart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { downloadCSV, exportCSV } from '@/lib/csv-export';
import { Download } from 'lucide-react';

export default function DashboardPage() {
  const { volunteers, donors, donations, metrics, isLoaded } = useNgoData();

  const handleExportReport = () => {
    if (!metrics) return;
    const csv = exportCSV.report(metrics, volunteers, donors, donations);
    downloadCSV(`ngo-impact-report-${new Date().toISOString().split('T')[0]}.txt`, csv);
  };

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-8 bg-background overflow-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Impact Dashboard</h1>
            <p className="text-muted-foreground mt-2">Real-time overview of your organization's impact</p>
          </div>

          {isLoaded ? (
            <>
              <ImpactDashboard metrics={metrics} />

              {donations.length > 0 && <DonationsChart donations={donations} donors={donors} />}

              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Export Data</CardTitle>
                    <CardDescription>Download reports and data for compliance and backup</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleExportReport}
                      variant="outline"
                      size="sm"
                      className="gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Impact Report
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Use the buttons above to export reports for stakeholder communication, government compliance, or backup purposes.
                  </p>
                </CardContent>
              </Card>

              <div className="text-xs text-muted-foreground">
                <p>All data is stored locally on your device for offline access. Last updated: {metrics?.lastUpdated ? new Date(metrics.lastUpdated).toLocaleString() : 'Never'}</p>
              </div>
            </>
          ) : (
            <div className="text-center py-12">Loading application...</div>
          )}
        </div>
      </main>
    </div>
  );
}

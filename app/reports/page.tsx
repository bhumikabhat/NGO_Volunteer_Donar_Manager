'use client';

import { useState } from 'react';
import { useNgoData } from '@/hooks/use-ngo-data';
import { AppSidebar } from '@/components/app-sidebar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { downloadCSV, exportCSV } from '@/lib/csv-export';

export default function ReportsPage() {
  const { volunteers, donors, donations, metrics, isLoaded } = useNgoData();

  const handleExportType = (type: 'volunteers' | 'donors' | 'donations' | 'report') => {
    let csv = '';
    let filename = '';

    switch (type) {
      case 'volunteers':
        csv = exportCSV.volunteers(volunteers);
        filename = `ngo-volunteers-${new Date().toISOString().split('T')[0]}.csv`;
        break;
      case 'donors':
        csv = exportCSV.donors(donors);
        filename = `ngo-donors-${new Date().toISOString().split('T')[0]}.csv`;
        break;
      case 'donations':
        csv = exportCSV.donations(donations);
        filename = `ngo-donations-${new Date().toISOString().split('T')[0]}.csv`;
        break;
      case 'report':
        if (!metrics) return;
        csv = exportCSV.report(metrics, volunteers, donors, donations);
        filename = `ngo-impact-report-${new Date().toISOString().split('T')[0]}.txt`;
        break;
    }

    if (csv) downloadCSV(filename, csv);
  };

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-8 bg-background overflow-auto">
        <div className="max-w-4xl mx-auto space-y-6">
          <div>
            <h1 className="text-3xl font-bold">Reports & Exports</h1>
            <p className="text-muted-foreground mt-2">Download data for compliance, analysis, and backup</p>
          </div>

          {isLoaded ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Volunteer Export</CardTitle>
                  <CardDescription>
                    {volunteers.length} volunteers registered
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => handleExportType('volunteers')}
                    disabled={volunteers.length === 0}
                    className="w-full gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export as CSV
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Donor Export</CardTitle>
                  <CardDescription>
                    {donors.length} donors registered
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => handleExportType('donors')}
                    disabled={donors.length === 0}
                    className="w-full gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export as CSV
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Donation Export</CardTitle>
                  <CardDescription>
                    {donations.length} donations recorded
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => handleExportType('donations')}
                    disabled={donations.length === 0}
                    className="w-full gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Export as CSV
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Impact Report</CardTitle>
                  <CardDescription>
                    Summary of metrics and impact
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    onClick={() => handleExportType('report')}
                    className="w-full gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          ) : (
            <Card>
              <CardContent className="pt-6">Loading...</CardContent>
            </Card>
          )}

          <Card className="border-muted">
            <CardHeader>
              <CardTitle className="text-base">About Exports</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <p>• Volunteer data includes contact info, skills, hours, and activities</p>
              <p>• Donor data includes contact, donation history, and preferences</p>
              <p>• Donation records show individual transactions with amounts and dates</p>
              <p>• Impact reports provide a summary for stakeholders and government compliance</p>
              <p>• All data is stored locally and never sent to external servers</p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

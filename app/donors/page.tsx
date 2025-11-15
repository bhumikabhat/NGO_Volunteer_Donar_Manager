'use client';

import { useState } from 'react';
import { useNgoData } from '@/hooks/use-ngo-data';
import { AppSidebar } from '@/components/app-sidebar';
import { DonorForm } from '@/components/donor-form';
import { DonorList } from '@/components/donor-list';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download, Plus } from 'lucide-react';
import { downloadCSV, exportCSV } from '@/lib/csv-export';
import type { Donor } from '@/lib/types';

export default function DonorsPage() {
  const { donors, isLoaded, addDonor, updateDonor, deleteDonor } = useNgoData();
  const [showForm, setShowForm] = useState(false);
  const [editingDonor, setEditingDonor] = useState<Donor | undefined>();

  const handleAddDonor = (donor: Donor) => {
    if (editingDonor) {
      updateDonor(donor);
      setEditingDonor(undefined);
    } else {
      addDonor(donor);
    }
    setShowForm(false);
  };

  const handleEdit = (donor: Donor) => {
    setEditingDonor(donor);
    setShowForm(true);
  };

  const handleExportDonors = () => {
    const csv = exportCSV.donors(donors);
    downloadCSV(`ngo-donors-${new Date().toISOString().split('T')[0]}.csv`, csv);
  };

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-8 bg-background overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Donor Management</h1>
              <p className="text-muted-foreground mt-2">Track donors and manage contributions</p>
            </div>
            <div className="flex gap-2">
              {donors.length > 0 && (
                <Button onClick={handleExportDonors} variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Export CSV
                </Button>
              )}
              <Button onClick={() => {
                setEditingDonor(undefined);
                setShowForm(!showForm);
              }}>
                {showForm ? 'Cancel' : <><Plus className="w-4 h-4" /> Add Donor</>}
              </Button>
            </div>
          </div>

          {isLoaded ? (
            <>
              {showForm && (
                <DonorForm
                  donor={editingDonor}
                  onSubmit={handleAddDonor}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingDonor(undefined);
                  }}
                />
              )}
              <DonorList
                donors={donors}
                onEdit={handleEdit}
                onDelete={deleteDonor}
              />
            </>
          ) : (
            <Card>
              <CardContent className="pt-6">Loading donors...</CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

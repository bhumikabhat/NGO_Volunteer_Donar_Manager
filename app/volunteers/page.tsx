'use client';

import { useState } from 'react';
import { useNgoData } from '@/hooks/use-ngo-data';
import { AppSidebar } from '@/components/app-sidebar';
import { VolunteerForm } from '@/components/volunteer-form';
import { VolunteerList } from '@/components/volunteer-list';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Download } from 'lucide-react';
import { downloadCSV, exportCSV } from '@/lib/csv-export';
import type { Volunteer } from '@/lib/types';

export default function VolunteersPage() {
  const { volunteers, isLoaded, addVolunteer, updateVolunteer, deleteVolunteer } = useNgoData();
  const [showForm, setShowForm] = useState(false);
  const [editingVolunteer, setEditingVolunteer] = useState<Volunteer | undefined>();

  const handleAddVolunteer = (volunteer: Volunteer) => {
    if (editingVolunteer) {
      updateVolunteer(volunteer);
      setEditingVolunteer(undefined);
    } else {
      addVolunteer(volunteer);
    }
    setShowForm(false);
  };

  const handleEdit = (volunteer: Volunteer) => {
    setEditingVolunteer(volunteer);
    setShowForm(true);
  };

  const handleExportVolunteers = () => {
    const csv = exportCSV.volunteers(volunteers);
    downloadCSV(`ngo-volunteers-${new Date().toISOString().split('T')[0]}.csv`, csv);
  };

  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <main className="flex-1 p-8 bg-background overflow-auto">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Volunteer Management</h1>
              <p className="text-muted-foreground mt-2">Register, track, and manage volunteers</p>
            </div>
            <div className="flex gap-2">
              {volunteers.length > 0 && (
                <Button onClick={handleExportVolunteers} variant="outline" size="sm" className="gap-2">
                  <Download className="w-4 h-4" />
                  Export CSV
                </Button>
              )}
              <Button onClick={() => {
                setEditingVolunteer(undefined);
                setShowForm(!showForm);
              }}>
                {showForm ? 'Cancel' : 'Add Volunteer'}
              </Button>
            </div>
          </div>

          {isLoaded ? (
            <>
              {showForm && (
                <VolunteerForm
                  volunteer={editingVolunteer}
                  onSubmit={handleAddVolunteer}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingVolunteer(undefined);
                  }}
                />
              )}
              <VolunteerList
                volunteers={volunteers}
                onEdit={handleEdit}
                onDelete={deleteVolunteer}
              />
            </>
          ) : (
            <Card>
              <CardContent className="pt-6">Loading volunteers...</CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

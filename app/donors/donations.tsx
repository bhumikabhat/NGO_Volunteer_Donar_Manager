'use client';

import { useState } from 'react';
import { useNgoData } from '@/hooks/use-ngo-data';
import { DonationForm } from '@/components/donation-form';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Trash2, Plus, Search } from 'lucide-react';
import { useMemo, useState as useStateAlias } from 'react';
import type { Donation } from '@/lib/types';

interface DonationsTabProps {
  donors: any[];
  donations: Donation[];
  onAddDonation: (donation: Donation) => void;
  onDeleteDonation: (id: string) => void;
}

export function DonationsTab({ donors, donations, onAddDonation, onDeleteDonation }: DonationsTabProps) {
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDonations = useMemo(() => {
    return donations.filter((d) => {
      const donor = donors.find((don) => don.id === d.donorId);
      return (
        donor?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [donations, donors, searchTerm]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Donation Records</CardTitle>
            <CardDescription>Track all donations received</CardDescription>
          </div>
          <Button onClick={() => setShowForm(!showForm)}>
            {showForm ? 'Cancel' : <><Plus className="w-4 h-4" /> Record Donation</>}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {showForm && (
          <DonationForm
            donors={donors}
            onSubmit={(donation) => {
              onAddDonation(donation);
              setShowForm(false);
            }}
            onCancel={() => setShowForm(false)}
          />
        )}

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search donations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-muted">
              <tr>
                <th className="px-4 py-3 text-left font-semibold">Donor</th>
                <th className="px-4 py-3 text-left font-semibold">Amount</th>
                <th className="px-4 py-3 text-left font-semibold">Date</th>
                <th className="px-4 py-3 text-left font-semibold">Type</th>
                <th className="px-4 py-3 text-left font-semibold">Category</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDonations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                    {donations.length === 0 ? 'No donations recorded yet' : 'No donations match your search'}
                  </td>
                </tr>
              ) : (
                filteredDonations.map((donation) => {
                  const donor = donors.find((d) => d.id === donation.donorId);
                  return (
                    <tr key={donation.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 font-medium">{donor?.name || 'Unknown'}</td>
                      <td className="px-4 py-3 font-semibold">{formatCurrency(donation.amount)}</td>
                      <td className="px-4 py-3">{new Date(donation.date).toLocaleDateString('en-IN')}</td>
                      <td className="px-4 py-3 text-xs">{donation.type}</td>
                      <td className="px-4 py-3">{donation.category}</td>
                      <td className="px-4 py-3 text-right">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => onDeleteDonation(donation.id)}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

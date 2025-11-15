'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Donation, Donor } from '@/lib/types';

interface DonationFormProps {
  donors: Donor[];
  donation?: Donation;
  onSubmit: (donation: Donation) => void;
  onCancel: () => void;
}

export function DonationForm({ donors, donation, onSubmit, onCancel }: DonationFormProps) {
  const [formData, setFormData] = useState<Donation>(
    donation || {
      id: Math.random().toString(36).substr(2, 9),
      donorId: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0],
      type: 'one-time',
      category: '',
      notes: '',
    }
  );

  const handleInputChange = (field: keyof Donation, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.amount > 0 && formData.donorId) {
      onSubmit(formData);
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{donation ? 'Edit Donation' : 'Record New Donation'}</CardTitle>
        <CardDescription>
          {donation ? 'Update donation details' : 'Record a new donation from a donor'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="donorId">Donor *</Label>
              <select
                id="donorId"
                value={formData.donorId}
                onChange={(e) => handleInputChange('donorId', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                required
              >
                <option value="">Select a donor</option>
                {donors.map((donor) => (
                  <option key={donor.id} value={donor.id}>
                    {donor.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="amount">Amount (₹) *</Label>
              <Input
                id="amount"
                type="number"
                value={formData.amount}
                onChange={(e) => handleInputChange('amount', parseFloat(e.target.value) || 0)}
                placeholder="0"
                min="0"
                step="100"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => handleInputChange('date', e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="type">Type *</Label>
              <select
                id="type"
                value={formData.type}
                onChange={(e) => handleInputChange('type', e.target.value as any)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
              >
                <option value="one-time">One-Time</option>
                <option value="recurring">Recurring</option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => handleInputChange('category', e.target.value)}
                placeholder="e.g., Medical, Education, Food"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="Additional notes about this donation"
              className="w-full px-3 py-2 border border-input rounded-md bg-background min-h-20"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {donation ? 'Update Donation' : 'Record Donation'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

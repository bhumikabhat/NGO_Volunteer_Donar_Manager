'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Donor } from '@/lib/types';

interface DonorFormProps {
  donor?: Donor;
  onSubmit: (donor: Donor) => void;
  onCancel: () => void;
}

export function DonorForm({ donor, onSubmit, onCancel }: DonorFormProps) {
  const [formData, setFormData] = useState<Donor>(
    donor || {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      phone: '',
      email: '',
      totalDonated: 0,
      donationCount: 0,
      donationType: 'one-time',
      notes: '',
    }
  );

  const handleInputChange = (field: keyof Donor, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>{donor ? 'Edit Donor' : 'Add New Donor'}</CardTitle>
        <CardDescription>
          {donor ? 'Update donor information' : 'Register a new donor for your organization'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="Enter donor name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="donor@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="donationType">Donation Type *</Label>
              <select
                id="donationType"
                value={formData.donationType}
                onChange={(e) => handleInputChange('donationType', e.target.value)}
                className="w-full px-3 py-2 border border-input rounded-md bg-background"
                required
              >
                <option value="one-time">One-Time</option>
                <option value="recurring">Recurring</option>
                <option value="both">Both</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              placeholder="Additional notes about the donor"
              className="w-full px-3 py-2 border border-input rounded-md bg-background min-h-20"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit">
              {donor ? 'Update Donor' : 'Add Donor'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

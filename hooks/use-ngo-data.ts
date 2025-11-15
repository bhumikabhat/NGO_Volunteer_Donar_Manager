'use client';

import { useState, useCallback, useEffect } from 'react';
import { storage } from '@/lib/storage';
import type { Volunteer, Donor, Donation, ImpactMetrics } from '@/lib/types';

export function useNgoData() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [metrics, setMetrics] = useState<ImpactMetrics | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize data from localStorage
  useEffect(() => {
    const loadData = () => {
      setVolunteers(storage.getVolunteers());
      setDonors(storage.getDonors());
      setDonations(storage.getDonations());
      setMetrics(storage.calculateMetrics());
      setIsLoaded(true);
    };

    loadData();
  }, []);

  const addVolunteer = useCallback((volunteer: Volunteer) => {
    storage.saveVolunteer(volunteer);
    setVolunteers(storage.getVolunteers());
    setMetrics(storage.calculateMetrics());
  }, []);

  const updateVolunteer = useCallback((volunteer: Volunteer) => {
    storage.saveVolunteer(volunteer);
    setVolunteers(storage.getVolunteers());
    setMetrics(storage.calculateMetrics());
  }, []);

  const deleteVolunteer = useCallback((id: string) => {
    storage.deleteVolunteer(id);
    setVolunteers(storage.getVolunteers());
    setMetrics(storage.calculateMetrics());
  }, []);

  const addDonor = useCallback((donor: Donor) => {
    storage.saveDonor(donor);
    setDonors(storage.getDonors());
    setMetrics(storage.calculateMetrics());
  }, []);

  const updateDonor = useCallback((donor: Donor) => {
    storage.saveDonor(donor);
    setDonors(storage.getDonors());
    setMetrics(storage.calculateMetrics());
  }, []);

  const deleteDonor = useCallback((id: string) => {
    storage.deleteDonor(id);
    setDonors(storage.getDonors());
    setMetrics(storage.calculateMetrics());
  }, []);

  const addDonation = useCallback((donation: Donation) => {
    storage.saveDonation(donation);
    setDonations(storage.getDonations());
    
    // Update donor's donation count and total
    const donor = donors.find((d) => d.id === donation.donorId);
    if (donor) {
      donor.totalDonated += donation.amount;
      donor.donationCount += 1;
      donor.lastDonationDate = donation.date;
      updateDonor(donor);
    }
    
    setMetrics(storage.calculateMetrics());
  }, [donors, updateDonor]);

  const deleteDonation = useCallback((id: string) => {
    const donation = donations.find((d) => d.id === id);
    if (donation) {
      const donor = donors.find((d) => d.id === donation.donorId);
      if (donor) {
        donor.totalDonated -= donation.amount;
        donor.donationCount -= 1;
        updateDonor(donor);
      }
    }
    storage.deleteDonation(id);
    setDonations(storage.getDonations());
    setMetrics(storage.calculateMetrics());
  }, [donations, donors, updateDonor]);

  return {
    volunteers,
    donors,
    donations,
    metrics,
    isLoaded,
    addVolunteer,
    updateVolunteer,
    deleteVolunteer,
    addDonor,
    updateDonor,
    deleteDonor,
    addDonation,
    deleteDonation,
  };
}

// LocalStorage management for offline-first capability

const STORAGE_KEYS = {
  VOLUNTEERS: 'ngo_volunteers',
  DONORS: 'ngo_donors',
  DONATIONS: 'ngo_donations',
  LAST_SYNC: 'ngo_last_sync',
};

import type { Volunteer, Donor, Donation, ImpactMetrics } from './types';

export const storage = {
  // Volunteers
  getVolunteers: (): Volunteer[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.VOLUNTEERS);
    return data ? JSON.parse(data) : [];
  },

  saveVolunteer: (volunteer: Volunteer): void => {
    if (typeof window === 'undefined') return;
    const volunteers = storage.getVolunteers();
    const index = volunteers.findIndex((v) => v.id === volunteer.id);
    if (index > -1) {
      volunteers[index] = volunteer;
    } else {
      volunteers.push(volunteer);
    }
    localStorage.setItem(STORAGE_KEYS.VOLUNTEERS, JSON.stringify(volunteers));
  },

  deleteVolunteer: (id: string): void => {
    if (typeof window === 'undefined') return;
    const volunteers = storage.getVolunteers().filter((v) => v.id !== id);
    localStorage.setItem(STORAGE_KEYS.VOLUNTEERS, JSON.stringify(volunteers));
  },

  // Donors
  getDonors: (): Donor[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.DONORS);
    return data ? JSON.parse(data) : [];
  },

  saveDonor: (donor: Donor): void => {
    if (typeof window === 'undefined') return;
    const donors = storage.getDonors();
    const index = donors.findIndex((d) => d.id === donor.id);
    if (index > -1) {
      donors[index] = donor;
    } else {
      donors.push(donor);
    }
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
  },

  deleteDonor: (id: string): void => {
    if (typeof window === 'undefined') return;
    const donors = storage.getDonors().filter((d) => d.id !== id);
    localStorage.setItem(STORAGE_KEYS.DONORS, JSON.stringify(donors));
  },

  // Donations
  getDonations: (): Donation[] => {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem(STORAGE_KEYS.DONATIONS);
    return data ? JSON.parse(data) : [];
  },

  saveDonation: (donation: Donation): void => {
    if (typeof window === 'undefined') return;
    const donations = storage.getDonations();
    const index = donations.findIndex((d) => d.id === donation.id);
    if (index > -1) {
      donations[index] = donation;
    } else {
      donations.push(donation);
    }
    localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(donations));
  },

  deleteDonation: (id: string): void => {
    if (typeof window === 'undefined') return;
    const donations = storage.getDonations().filter((d) => d.id !== id);
    localStorage.setItem(STORAGE_KEYS.DONATIONS, JSON.stringify(donations));
  },

  // Calculations
  calculateMetrics: (): ImpactMetrics => {
    const volunteers = storage.getVolunteers();
    const donors = storage.getDonors();
    const donations = storage.getDonations();

    const activeVolunteers = volunteers.filter((v) => v.status === 'active').length;
    const totalHours = volunteers.reduce((sum, v) => sum + v.volunteerHours, 0);
    const totalAmount = donations.reduce((sum, d) => sum + d.amount, 0);
    const recurringDonors = donors.filter((d) => d.donationType !== 'one-time').length;

    return {
      totalVolunteers: volunteers.length,
      activeVolunteers,
      totalVolunteerHours: totalHours,
      totalDonors: donors.length,
      totalDonationsAmount: totalAmount,
      recurringDonors,
      lastUpdated: new Date().toISOString(),
    };
  },

  // Sync tracking
  getLastSync: (): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEYS.LAST_SYNC);
  },

  setLastSync: (): void => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
  },

  // Clear all data (for testing/reset)
  clearAll: (): void => {
    if (typeof window === 'undefined') return;
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  },
};

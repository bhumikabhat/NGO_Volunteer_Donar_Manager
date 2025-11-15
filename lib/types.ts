// Data models for NGO Volunteer & Donor Manager

export interface Volunteer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  skills: string[];
  volunteerHours: number;
  activities: string[];
  joinDate: string;
  status: 'active' | 'inactive';
  notes?: string;
}

export interface Donation {
  id: string;
  donorId: string;
  amount: number;
  date: string;
  type: 'one-time' | 'recurring';
  category: string;
  notes?: string;
}

export interface Donor {
  id: string;
  name: string;
  phone: string;
  email?: string;
  totalDonated: number;
  donationCount: number;
  lastDonationDate?: string;
  donationType: 'one-time' | 'recurring' | 'both';
  notes?: string;
}

export interface ImpactMetrics {
  totalVolunteers: number;
  activeVolunteers: number;
  totalVolunteerHours: number;
  totalDonors: number;
  totalDonationsAmount: number;
  recurringDonors: number;
  lastUpdated: string;
}

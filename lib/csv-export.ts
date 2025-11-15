import type { Volunteer, Donor, Donation, ImpactMetrics } from './types';

export const exportCSV = {
  volunteers: (volunteers: Volunteer[]): string => {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Skills', 'Volunteer Hours', 'Activities', 'Join Date', 'Status', 'Notes'];
    const rows = volunteers.map((v) => [
      v.id,
      v.name,
      v.phone,
      v.email || '',
      v.skills.join('; '),
      v.volunteerHours,
      v.activities.join('; '),
      v.joinDate,
      v.status,
      v.notes || '',
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
  },

  donors: (donors: Donor[]): string => {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Total Donated', 'Donation Count', 'Last Donation', 'Type', 'Notes'];
    const rows = donors.map((d) => [
      d.id,
      d.name,
      d.phone,
      d.email || '',
      d.totalDonated,
      d.donationCount,
      d.lastDonationDate || '',
      d.donationType,
      d.notes || '',
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
  },

  donations: (donations: Donation[]): string => {
    const headers = ['ID', 'Donor ID', 'Amount', 'Date', 'Type', 'Category', 'Notes'];
    const rows = donations.map((d) => [
      d.id,
      d.donorId,
      d.amount,
      d.date,
      d.type,
      d.category,
      d.notes || '',
    ]);

    return [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
  },

  report: (metrics: ImpactMetrics, volunteers: Volunteer[], donors: Donor[], donations: Donation[]): string => {
    const lines = [
      'NGO Impact Report',
      `Generated: ${new Date().toLocaleString()}`,
      '',
      'IMPACT METRICS',
      `Total Volunteers: ${metrics.totalVolunteers}`,
      `Active Volunteers: ${metrics.activeVolunteers}`,
      `Total Volunteer Hours: ${metrics.totalVolunteerHours}`,
      `Total Donors: ${metrics.totalDonors}`,
      `Total Donations Amount: ₹${metrics.totalDonationsAmount.toLocaleString()}`,
      `Recurring Donors: ${metrics.recurringDonors}`,
      '',
      'VOLUNTEER SUMMARY',
      `Total: ${volunteers.length}`,
      `Average Hours per Volunteer: ${(metrics.totalVolunteerHours / (volunteers.length || 1)).toFixed(2)}`,
      '',
      'DONOR SUMMARY',
      `Total Donors: ${donors.length}`,
      `Total Donations Recorded: ${donations.length}`,
      `Average Donation: ₹${(metrics.totalDonationsAmount / (donations.length || 1)).toFixed(2)}`,
    ];

    return lines.join('\n');
  },
};

export const downloadCSV = (filename: string, csvContent: string) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

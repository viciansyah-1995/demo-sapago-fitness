export type Branch = { id: string; name: string; code: string };

export type Membership = {
  id: string;
  plan: string;
  start: string;
  expiry: string;
  status: 'Active' | 'Expired' | 'Completed';
};

export type Visit = { id: string; at: string; branchId: string };
export type Transaction = { id: string; at: string; label: string; amount: number; status: 'Paid' | 'Pending' };
export type FollowUpStatus = 'No Follow-up' | 'Need Follow-up' | 'Scheduled' | 'Contacted' | 'Interested' | 'Not Interested' | 'Renewed';

export type Member = {
  id: string;
  contactId: string;
  externalId: string;
  name: string;
  phone: string;
  email: string;
  branchId: string;
  joinedAt: string;
  followUp: FollowUpStatus;
  tags: string[];
  memberships: Membership[];
  visits: Visit[];
  transactions: Transaction[];
};

export type Activity = { id: string; memberId: string; at: string; title: string; detail?: string };
export type MemberNote = { id: string; memberId: string; author: string; at: string; content: string };
export type SegmentPreset = 'all' | 'active' | 'expiring7' | 'expired' | 'inactive30' | 'highValue' | 'followup';

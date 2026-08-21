import { Activity, Branch, Member } from './types';

export const branches: Branch[] = [
  { id: 'bsd', code: 'BSD', name: 'BSD' },
  { id: 'bintaro', code: 'BTR', name: 'Bintaro' },
  { id: 'alsut', code: 'ALS', name: 'Alam Sutera' },
  { id: 'gading', code: 'GS', name: 'Gading Serpong' },
  { id: 'driyorejo', code: 'DRY', name: 'Driyorejo' },
];

const DAY = 86_400_000;
const iso = (days: number, hour = 10) => {
  const date = new Date(Date.now() + days * DAY);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
};

const seed = [
  ['Andi Wijaya', 'bsd', 'Gold Annual', 7, -1, 12_750_000, 'Interested'],
  ['Maya Putri', 'bsd', 'Silver Monthly', 29, -35, 3_250_000, 'Need Follow-up'],
  ['Rizky Pratama', 'bsd', 'Gold Annual', -14, -48, 9_800_000, 'Contacted'],
  ['Nadia Lestari', 'bintaro', 'Platinum Annual', 120, -2, 18_400_000, 'No Follow-up'],
  ['Dimas Saputra', 'bintaro', 'Silver Monthly', 5, -18, 2_100_000, 'Scheduled'],
  ['Sarah Amelia', 'alsut', 'Gold Annual', 44, -42, 11_200_000, 'Need Follow-up'],
  ['Kevin Tan', 'alsut', 'Silver Monthly', -21, -67, 1_850_000, 'Not Interested'],
  ['Putri Maharani', 'gading', 'Platinum Annual', 14, 0, 21_700_000, 'Renewed'],
  ['Bagas Aditya', 'gading', 'Gold Annual', 82, -9, 7_450_000, 'No Follow-up'],
  ['Citra Dewi', 'bintaro', 'Gold Annual', -3, -39, 6_300_000, 'Need Follow-up'],
] as const;

export const initialMembers: Member[] = seed.map((row, index) => {
  const [name, branchId, plan, expiryDays, lastVisitDays, ltv, followUp] = row;
  const id = `member-${index + 1}`;
  return {
    id,
    contactId: `contact-${index + 1}`,
    externalId: `GYM-${12345 + index}`,
    name,
    phone: `62812${String(34567890 + index)}`,
    email: `${name.toLowerCase().replace(/ /g, '.')}@example.com`,
    branchId,
    joinedAt: iso(-300 - index * 19),
    followUp,
    tags: expiryDays < 0 ? ['Expired'] : ['Member', plan.split(' ')[0]],
    memberships: [
      { id: `${id}-m1`, plan, start: iso(-350), expiry: iso(expiryDays), status: expiryDays >= 0 ? 'Active' : 'Expired' },
      { id: `${id}-m0`, plan: 'Silver Monthly', start: iso(-390), expiry: iso(-360), status: 'Completed' },
    ],
    visits: Array.from({ length: Math.max(2, (index % 7) + 4) }, (_, visitIndex) => ({
      id: `${id}-v${visitIndex}`,
      at: iso(lastVisitDays - visitIndex * 3, 7 + (visitIndex % 12)),
      branchId,
    })),
    transactions: [
      { id: `${id}-t1`, at: iso(-20), label: 'Membership Renewal', amount: Math.round(ltv * 0.55), status: 'Paid' },
      { id: `${id}-t2`, at: iso(-80), label: 'Personal Trainer', amount: Math.round(ltv * 0.3), status: 'Paid' },
      { id: `${id}-t3`, at: iso(-140), label: 'Supplement', amount: Math.round(ltv * 0.15), status: 'Paid' },
    ],
  };
});

export const initialActivities: Activity[] = initialMembers.flatMap((member, index) => [
  { id: `a-${index}-1`, memberId: member.id, at: member.visits[0].at, title: `Member visited ${branches.find((b) => b.id === member.branchId)?.name}` },
  { id: `a-${index}-2`, memberId: member.id, at: iso(-19), title: 'WhatsApp renewal reminder sent', detail: 'Delivered' },
  { id: `a-${index}-3`, memberId: member.id, at: member.transactions[0].at, title: 'Transaction recorded', detail: `Rp${member.transactions[0].amount.toLocaleString('id-ID')}` },
]);

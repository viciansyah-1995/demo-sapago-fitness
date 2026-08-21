import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, PropsWithChildren, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { initialActivities, initialMembers } from './mock-data';
import { Activity, FollowUpStatus, Member, MemberNote, SegmentPreset } from './types';

const STORAGE_KEY = 'sapago-member-demo-v1';
const DAY = 86_400_000;

export const activeMembership = (member: Member) => member.memberships[0];
export const lastVisit = (member: Member) => member.visits.slice().sort((a, b) => b.at.localeCompare(a.at))[0];
export const ltv = (member: Member) => member.transactions.filter((t) => t.status === 'Paid').reduce((sum, t) => sum + t.amount, 0);
export const daysUntil = (date: string) => Math.ceil((new Date(date).getTime() - Date.now()) / DAY);
export const daysSince = (date?: string) => date ? Math.floor((Date.now() - new Date(date).getTime()) / DAY) : 9999;

export function matchesPreset(member: Member, preset: SegmentPreset) {
  const membership = activeMembership(member);
  const expiryDays = daysUntil(membership.expiry);
  if (preset === 'active') return membership.status === 'Active' && expiryDays >= 0;
  if (preset === 'expiring7') return membership.status === 'Active' && expiryDays >= 0 && expiryDays <= 7;
  if (preset === 'expired') return expiryDays < 0;
  if (preset === 'inactive30') return membership.status === 'Active' && daysSince(lastVisit(member)?.at) > 30;
  if (preset === 'highValue') return ltv(member) >= 10_000_000;
  if (preset === 'followup') return ['Need Follow-up', 'Scheduled'].includes(member.followUp);
  return true;
}

type DemoContextValue = {
  members: Member[];
  activities: Activity[];
  notes: MemberNote[];
  ready: boolean;
  upsertMembers: (rows: Member[]) => { created: number; updated: number };
  addActivity: (activity: Omit<Activity, 'id' | 'at'> & { at?: string }) => void;
  addNote: (memberId: string, content: string) => void;
  updateFollowUp: (memberId: string, status: FollowUpStatus) => void;
  reset: () => Promise<void>;
};

const DemoContext = createContext<DemoContextValue | null>(null);

export function MemberDemoProvider({ children }: PropsWithChildren) {
  const [members, setMembers] = useState(initialMembers);
  const [activities, setActivities] = useState(initialActivities);
  const [notes, setNotes] = useState<MemberNote[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then((raw) => {
      if (raw) {
        const saved = JSON.parse(raw) as { members: Member[]; activities: Activity[]; notes?: MemberNote[] };
        setMembers(saved.members);
        setActivities(saved.activities);
        setNotes(saved.notes ?? []);
      }
    }).finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ members, activities, notes }));
  }, [members, activities, notes, ready]);

  const upsertMembers = useCallback((rows: Member[]) => {
    let created = 0;
    let updated = 0;
    setMembers((current) => {
      const next = [...current];
      rows.forEach((row) => {
        const index = next.findIndex((item) => item.externalId === row.externalId || item.phone === row.phone || (!!row.email && item.email === row.email));
        if (index >= 0) { next[index] = { ...next[index], ...row, id: next[index].id, contactId: next[index].contactId }; updated += 1; }
        else { next.push(row); created += 1; }
      });
      return next;
    });
    return { created, updated };
  }, []);

  const addActivity = useCallback((activity: Omit<Activity, 'id' | 'at'> & { at?: string }) => {
    setActivities((current) => [{ ...activity, id: `activity-${Date.now()}`, at: activity.at ?? new Date().toISOString() }, ...current]);
  }, []);

  const addNote = useCallback((memberId: string, content: string) => {
    const at = new Date().toISOString();
    setNotes((current) => [{ id: `note-${Date.now()}`, memberId, author: 'Demo Admin', at, content }, ...current]);
    setActivities((current) => [{ id: `activity-note-${Date.now()}`, memberId, at, title: 'Member note added', detail: 'Demo Admin' }, ...current]);
  }, []);

  const updateFollowUp = useCallback((memberId: string, status: FollowUpStatus) => {
    const at = new Date().toISOString();
    setMembers((current) => current.map((member) => member.id === memberId ? { ...member, followUp: status } : member));
    setActivities((current) => [{ id: `activity-followup-${Date.now()}`, memberId, at, title: 'Follow-up status updated', detail: status }, ...current]);
  }, []);

  const reset = useCallback(async () => {
    setMembers(initialMembers);
    setActivities(initialActivities);
    setNotes([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo(() => ({ members, activities, notes, ready, upsertMembers, addActivity, addNote, updateFollowUp, reset }), [members, activities, notes, ready, upsertMembers, addActivity, addNote, updateFollowUp, reset]);
  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useMemberDemo() {
  const value = useContext(DemoContext);
  if (!value) throw new Error('useMemberDemo must be used inside MemberDemoProvider');
  return value;
}

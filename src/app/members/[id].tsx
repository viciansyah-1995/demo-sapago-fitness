import { DemoCard, SectionTitle, StatusPill } from '@/components/member-demo/demo-ui';
import { AppHeader } from '@/components/ui/app-header';
import { ProfileAvatar } from '@/components/ui/profile-avatar';
import { Screen } from '@/components/ui/screen';
import { colors, fonts, radius, spacing } from '@/constants/theme';
import { branches } from '@/lib/member-demo/mock-data';
import { activeMembership, daysSince, daysUntil, lastVisit, ltv, useMemberDemo } from '@/lib/member-demo/store';
import { FollowUpStatus } from '@/lib/member-demo/types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Bot, MessageCircle, NotebookPen, Phone } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const followUps: FollowUpStatus[] = ['No Follow-up', 'Need Follow-up', 'Scheduled', 'Contacted', 'Interested', 'Not Interested', 'Renewed'];
const date = (iso: string) => new Date(iso).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
const money = (value: number) => `Rp${value.toLocaleString('id-ID')}`;

export default function MemberDetail() {
  const router: any = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { members, activities, notes, addNote, updateFollowUp } = useMemberDemo();
  const [note, setNote] = useState('');
  const [followUpOpen, setFollowUpOpen] = useState(false);
  const member = members.find((item) => item.id === id);
  if (!member) return <Screen><Text>Member tidak ditemukan.</Text></Screen>;

  const membership = activeMembership(member);
  const visit = lastVisit(member);
  const expiry = daysUntil(membership.expiry);
  const branch = branches.find((item) => item.id === member.branchId);
  const memberNotes = notes.filter((item) => item.memberId === member.id);
  const saveNote = () => { if (note.trim()) { addNote(member.id, note.trim()); setNote(''); } };

  return <Screen padded={false} style={styles.screen}>
    <AppHeader title="Member 360°" subtitle={member.externalId} left={<Pressable onPress={() => router.back()} style={styles.back}><ArrowLeft size={23} color={colors.text} /></Pressable>} />
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <DemoCard style={styles.profile}>
        <ProfileAvatar name={member.name} size={72} />
        <Text style={styles.name}>{member.name}</Text><Text style={styles.contact}>{member.phone} · {member.email}</Text>
        <View style={styles.pills}><StatusPill label={expiry < 0 ? 'Expired' : expiry <= 7 ? 'Expiring' : 'Active'} /><StatusPill label={member.followUp} /></View>
        <View style={styles.actions}><Action icon={MessageCircle} label="Chat" /><Action icon={Phone} label="Call" /><Action icon={Bot} label="AI Context" onPress={() => router.push('/members/ai-demo')} /></View>
      </DemoCard>

      <SectionTitle title="Follow-up" action={followUpOpen ? 'Close' : 'Change status'} onAction={() => setFollowUpOpen(!followUpOpen)} />
      <DemoCard><Text style={styles.currentFollowUp}>{member.followUp}</Text>{followUpOpen && <View style={styles.optionGrid}>{followUps.map((status) => <Pressable key={status} onPress={() => { updateFollowUp(member.id, status); setFollowUpOpen(false); }} style={[styles.option, status === member.followUp && styles.optionActive]}><Text style={[styles.optionText, status === member.followUp && styles.optionTextActive]}>{status}</Text></Pressable>)}</View>}</DemoCard>

      <SectionTitle title="Membership" />
      <DemoCard><View style={styles.planHead}><View><Text style={styles.plan}>{membership.plan}</Text><Text style={styles.sub}>{branch?.name} Branch</Text></View><Text style={styles.remaining}>{expiry < 0 ? 'Expired' : `${expiry} days left`}</Text></View><View style={styles.infoGrid}><Info label="START" value={date(membership.start)} /><Info label="EXPIRY" value={date(membership.expiry)} /><Info label="JOINED" value={date(member.joinedAt)} /><Info label="LTV" value={money(ltv(member))} /></View></DemoCard>

      <SectionTitle title="Member notes" action={`${memberNotes.length} notes`} />
      <DemoCard><View style={styles.noteComposer}><NotebookPen size={18} color={colors.green} /><TextInput value={note} onChangeText={setNote} multiline placeholder="Tambah catatan atau jadwal follow-up…" placeholderTextColor={colors.softText} style={styles.noteInput} /></View><Pressable onPress={saveNote} style={[styles.saveButton, !note.trim() && styles.disabled]}><Text style={styles.saveText}>Save note</Text></Pressable>{memberNotes.map((item) => <View key={item.id} style={styles.noteRow}><Text style={styles.rowTitle}>{item.content}</Text><Text style={styles.sub}>{item.author} · {date(item.at)}</Text></View>)}</DemoCard>

      <SectionTitle title="Visit history" action={`${daysSince(visit?.at)}d since last visit`} />
      <DemoCard>{member.visits.slice(0, 5).map((item) => <Row key={item.id} title={date(item.at)} sub={`${new Date(item.at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} · ${branch?.name}`} />)}</DemoCard>
      <SectionTitle title="Transaction history" action={money(ltv(member))} />
      <DemoCard>{member.transactions.map((item) => <Row key={item.id} title={item.label} sub={`${date(item.at)} · ${item.status}`} right={money(item.amount)} />)}</DemoCard>
      <SectionTitle title="Membership history" />
      <DemoCard>{member.memberships.map((item) => <View key={item.id} style={styles.row}><View style={{ flex: 1 }}><Text style={styles.rowTitle}>{item.plan}</Text><Text style={styles.sub}>{date(item.start)} – {date(item.expiry)}</Text></View><StatusPill label={item.status} /></View>)}</DemoCard>
      <SectionTitle title="Activity timeline" />
      <DemoCard>{activities.filter((item) => item.memberId === member.id).sort((a, b) => b.at.localeCompare(a.at)).map((item) => <Row key={item.id} title={item.title} sub={`${date(item.at)}${item.detail ? ` · ${item.detail}` : ''}`} />)}</DemoCard>
    </ScrollView>
  </Screen>;
}

function Action({ icon: Icon, label, onPress }: { icon: typeof Bot; label: string; onPress?: () => void }) { return <Pressable style={styles.action} onPress={onPress}><Icon size={18} color={colors.green} /><Text style={styles.actionText}>{label}</Text></Pressable>; }
function Info({ label, value }: { label: string; value: string }) { return <View style={styles.info}><Text style={styles.infoLabel}>{label}</Text><Text style={styles.infoValue}>{value}</Text></View>; }
function Row({ title, sub, right }: { title: string; sub: string; right?: string }) { return <View style={styles.row}><View style={styles.dot} /><View style={{ flex: 1 }}><Text style={styles.rowTitle}>{title}</Text><Text style={styles.sub}>{sub}</Text></View>{right && <Text style={styles.amount}>{right}</Text>}</View>; }

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.appBg }, back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }, content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl }, profile: { alignItems: 'center' }, name: { color: colors.text, fontFamily: fonts.bold, fontSize: 19, marginTop: spacing.sm }, contact: { color: colors.muted, fontFamily: fonts.regular, fontSize: 10 }, pills: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.sm }, actions: { flexDirection: 'row', gap: spacing.xxl, marginTop: spacing.lg }, action: { alignItems: 'center', gap: 4 }, actionText: { color: colors.muted, fontFamily: fonts.medium, fontSize: 9 },
  currentFollowUp: { color: colors.text, fontFamily: fonts.semibold }, optionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.sm }, option: { borderRadius: radius.pill, backgroundColor: colors.appBg, paddingHorizontal: 10, paddingVertical: 7 }, optionActive: { backgroundColor: colors.green }, optionText: { color: colors.muted, fontFamily: fonts.medium, fontSize: 9 }, optionTextActive: { color: colors.white },
  planHead: { flexDirection: 'row', justifyContent: 'space-between' }, plan: { color: colors.text, fontFamily: fonts.bold, fontSize: 17 }, remaining: { color: colors.warning, fontFamily: fonts.semibold, fontSize: 11 }, infoGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: spacing.md }, info: { width: '50%', paddingVertical: spacing.sm }, infoLabel: { color: colors.softText, fontFamily: fonts.semibold, fontSize: 8 }, infoValue: { color: colors.text, fontFamily: fonts.medium, fontSize: 11, marginTop: 3 },
  noteComposer: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm }, noteInput: { flex: 1, minHeight: 70, color: colors.text, fontFamily: fonts.regular, fontSize: 11, textAlignVertical: 'top' }, saveButton: { alignSelf: 'flex-end', backgroundColor: colors.green, borderRadius: radius.md, paddingHorizontal: spacing.md, paddingVertical: 9 }, disabled: { opacity: .4 }, saveText: { color: colors.white, fontFamily: fonts.semibold, fontSize: 10 }, noteRow: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.separator, marginTop: spacing.sm, paddingTop: spacing.sm },
  row: { minHeight: 57, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.separator }, dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: colors.green }, rowTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 11 }, sub: { color: colors.muted, fontFamily: fonts.regular, fontSize: 9, marginTop: 2 }, amount: { color: colors.text, fontFamily: fonts.semibold, fontSize: 10 },
});

import { DemoCard, SectionTitle } from '@/components/member-demo/demo-ui';
import { AppHeader } from '@/components/ui/app-header';
import { Screen } from '@/components/ui/screen';
import { colors, fonts, radius, spacing } from '@/constants/theme';
import { branches } from '@/lib/member-demo/mock-data';
import { ltv, matchesPreset, useMemberDemo } from '@/lib/member-demo/store';
import { useRouter } from 'expo-router';
import { ArrowLeft, BarChart3 } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function Reporting() {
  const router = useRouter();
  const { members, activities } = useMemberDemo();
  const [branchId, setBranchId] = useState('all');
  const scoped = useMemo(() => branchId === 'all' ? members : members.filter((member) => member.branchId === branchId), [branchId, members]);
  const revenue = scoped.reduce((sum, member) => sum + ltv(member), 0);
  const visits = scoped.reduce((sum, member) => sum + member.visits.length, 0);
  const memberIds = new Set(scoped.map((member) => member.id));
  const activityCount = (title: string) => activities.filter((item) => memberIds.has(item.memberId) && item.title.toLowerCase().includes(title)).length;
  const cards = [
    ['Total Members', scoped.length], ['Active', scoped.filter((m) => matchesPreset(m, 'active')).length],
    ['Expired', scoped.filter((m) => matchesPreset(m, 'expired')).length], ['Expiring H-7', scoped.filter((m) => matchesPreset(m, 'expiring7')).length],
    ['Visits', visits], ['Average Visit', scoped.length ? (visits / scoped.length).toFixed(1) : '0'],
    ['Revenue', `Rp${Math.round(revenue / 1_000_000)} jt`], ['Need Follow-up', scoped.filter((m) => matchesPreset(m, 'followup')).length],
    ['Campaign Sent', activityCount('campaign sent')], ['Automation', activityCount('automation triggered')],
  ];
  const maxMembers = Math.max(...branches.map((branch) => members.filter((member) => member.branchId === branch.id).length), 1);

  return <Screen padded={false} style={styles.screen}>
    <AppHeader title="Member Reporting" subtitle="Local demo analytics" left={<Pressable onPress={() => router.back()} style={styles.back}><ArrowLeft size={23} color={colors.text} /></Pressable>} />
    <ScrollView contentContainerStyle={styles.content}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>{[{ id: 'all', name: 'All Branches' }, ...branches].map((branch) => <Pressable key={branch.id} onPress={() => setBranchId(branch.id)} style={[styles.filter, branchId === branch.id && styles.filterActive]}><Text style={[styles.filterText, branchId === branch.id && styles.filterTextActive]}>{branch.name}</Text></Pressable>)}</ScrollView>
      <View style={styles.hero}><BarChart3 size={30} color={colors.white} /><View><Text style={styles.heroTitle}>Performance overview</Text><Text style={styles.heroSub}>Current dataset · all-time demo</Text></View></View>
      <View style={styles.grid}>{cards.map(([label, value]) => <DemoCard key={String(label)} style={styles.metric}><Text style={styles.metricValue}>{value}</Text><Text style={styles.metricLabel}>{label}</Text></DemoCard>)}</View>
      <SectionTitle title="Members by branch" />
      <DemoCard>{branches.map((branch) => { const count = members.filter((member) => member.branchId === branch.id).length; return <View key={branch.id} style={styles.barRow}><Text style={styles.branchName}>{branch.name}</Text><View style={styles.track}><View style={[styles.bar, { width: `${Math.round(count / maxMembers * 100)}%` }]} /></View><Text style={styles.count}>{count}</Text></View>; })}</DemoCard>
    </ScrollView>
  </Screen>;
}

const styles = StyleSheet.create({ screen: { backgroundColor: colors.appBg }, back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }, content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl }, filters: { gap: spacing.xs }, filter: { borderRadius: radius.pill, backgroundColor: colors.card, paddingHorizontal: 12, paddingVertical: 8 }, filterActive: { backgroundColor: colors.green }, filterText: { color: colors.muted, fontFamily: fonts.semibold, fontSize: 10 }, filterTextActive: { color: colors.white }, hero: { borderRadius: radius.xl, backgroundColor: colors.greenDark, padding: spacing.lg, flexDirection: 'row', alignItems: 'center', gap: spacing.md }, heroTitle: { color: colors.white, fontFamily: fonts.bold, fontSize: 17 }, heroSub: { color: '#DDF3E4', fontFamily: fonts.regular, fontSize: 10 }, grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, metric: { width: '47%', flexGrow: 1 }, metricValue: { color: colors.text, fontFamily: fonts.bold, fontSize: 19 }, metricLabel: { color: colors.muted, fontFamily: fonts.medium, fontSize: 9 }, barRow: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, branchName: { width: 82, color: colors.text, fontFamily: fonts.medium, fontSize: 10 }, track: { flex: 1, height: 9, borderRadius: 5, backgroundColor: colors.greenSoft, overflow: 'hidden' }, bar: { height: 9, backgroundColor: colors.green, borderRadius: 5 }, count: { width: 20, color: colors.text, fontFamily: fonts.semibold, fontSize: 10, textAlign: 'right' } });

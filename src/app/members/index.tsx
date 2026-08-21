import { DemoCard, SectionTitle } from '@/components/member-demo/demo-ui';
import { AppHeader } from '@/components/ui/app-header';
import { Screen } from '@/components/ui/screen';
import { colors, fonts, radius, shadow, spacing } from '@/constants/theme';
import { branches } from '@/lib/member-demo/mock-data';
import { daysSince, lastVisit, ltv, matchesPreset, useMemberDemo } from '@/lib/member-demo/store';
import { SegmentPreset } from '@/lib/member-demo/types';
import { useRouter } from 'expo-router';
import { BarChart3, Bot, ChevronDown, Database, GitBranch, Megaphone, RefreshCw, UsersRound, WandSparkles } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

const quick: { key: SegmentPreset; label: string }[] = [
  { key: 'active', label: 'Active' }, { key: 'expiring7', label: 'Expiring H-7' }, { key: 'expired', label: 'Expired' },
  { key: 'inactive30', label: 'Inactive 30 Days' }, { key: 'highValue', label: 'High Value' }, { key: 'followup', label: 'Need Follow-up' },
];

export default function MembersOverview() {
  const router: any = useRouter();
  const { members } = useMemberDemo();
  const [branchId, setBranchId] = useState('all');
  const [branchOpen, setBranchOpen] = useState(false);
  const scoped = useMemo(() => branchId === 'all' ? members : members.filter((m) => m.branchId === branchId), [members, branchId]);
  const revenue = scoped.reduce((sum, member) => sum + ltv(member), 0);
  const kpis = [
    ['Total Member', scoped.length, colors.green],
    ['Active', scoped.filter((m) => matchesPreset(m, 'active')).length, '#3B6DD8'],
    ['Expiring H-7', scoped.filter((m) => matchesPreset(m, 'expiring7')).length, colors.warning],
    ['Expired', scoped.filter((m) => matchesPreset(m, 'expired')).length, colors.danger],
    ['Inactive >30d', scoped.filter((m) => matchesPreset(m, 'inactive30')).length, '#7F56D9'],
    ['Revenue', `Rp${Math.round(revenue / 1_000_000)} jt`, '#087E8B'],
  ];

  const openMembers = (segment: SegmentPreset = 'all') => router.push({ pathname: '/members/list', params: { branchId, segment } });
  return <Screen padded={false} style={styles.screen}>
    <AppHeader title="Member Management" subtitle="Everyday i'm Fitness" />
    <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.branchWrap}>
        <Text style={styles.fieldLabel}>WORKSPACE</Text>
        <Pressable onPress={() => setBranchOpen(!branchOpen)} style={styles.branchButton}><GitBranch size={18} color={colors.green} /><Text style={styles.branchText}>{branchId === 'all' ? 'All Branches' : branches.find((b) => b.id === branchId)?.name}</Text><ChevronDown size={18} color={colors.muted} /></Pressable>
        {branchOpen && <DemoCard style={styles.branchMenu}>{[{ id: 'all', name: 'All Branches' }, ...branches].map((branch) => <Pressable key={branch.id} onPress={() => { setBranchId(branch.id); setBranchOpen(false); }} style={styles.branchOption}><Text style={[styles.branchOptionText, branch.id === branchId && styles.selected]}>{branch.name}</Text></Pressable>)}</DemoCard>}
      </View>

      <View style={styles.hero}><View><Text style={styles.heroEyebrow}>{branchId === 'all' ? 'HEAD OFFICE OVERVIEW' : `${branches.find((b) => b.id === branchId)?.name.toUpperCase()} BRANCH`}</Text><Text style={styles.heroTitle}>Member performance</Text><Text style={styles.heroCopy}>Data demo diperbarui dari import dan simulasi lokal.</Text></View><UsersRound size={38} color={colors.white} /></View>
      <View style={styles.kpiGrid}>{kpis.map(([label, value, color]) => <DemoCard key={String(label)} style={styles.kpi}><View style={[styles.kpiDot, { backgroundColor: String(color) }]} /><Text style={styles.kpiValue}>{value}</Text><Text style={styles.kpiLabel}>{label}</Text></DemoCard>)}</View>

      <SectionTitle title="Quick segments" action="View all members" onAction={() => openMembers()} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>{quick.map((item) => <Pressable key={item.key} onPress={() => openMembers(item.key)} style={styles.chip}><Text style={styles.chipValue}>{scoped.filter((m) => matchesPreset(m, item.key)).length}</Text><Text style={styles.chipLabel}>{item.label}</Text></Pressable>)}</ScrollView>

      {branchId === 'all' && <><SectionTitle title="Branch comparison" /><DemoCard>{branches.map((branch) => { const data = members.filter((m) => m.branchId === branch.id); return <Pressable key={branch.id} onPress={() => setBranchId(branch.id)} style={styles.branchRow}><View style={styles.branchMark}><Text style={styles.branchMarkText}>{branch.code}</Text></View><View style={{ flex: 1 }}><Text style={styles.branchName}>{branch.name}</Text><Text style={styles.branchMeta}>{data.filter((m) => matchesPreset(m, 'active')).length} active · {data.filter((m) => daysSince(lastVisit(m)?.at) > 30).length} inactive</Text></View><Text style={styles.branchRevenue}>Rp{Math.round(data.reduce((s, m) => s + ltv(m), 0) / 1_000_000)} jt</Text></Pressable>; })}</DemoCard></>}

      <SectionTitle title="Demo tools" />
      <View style={styles.tools}>
        {[
          [Database, 'Gymbook Import', 'CSV mapping & upsert', '/members/import'],
          [WandSparkles, 'Segmentation', 'Rule builder & audience', '/members/segments'],
          [Megaphone, 'Campaign', 'Targeted WA simulation', '/members/campaign'],
          [RefreshCw, 'Automation', 'Trigger & execution log', '/members/automation'],
          [Bot, 'AI Member Context', 'Tool-grounded response', '/members/ai-demo'],
          [BarChart3, 'Reporting', 'Branch & campaign metrics', '/members/reporting'],
        ].map(([Icon, title, subtitle, href]) => <Pressable key={String(title)} onPress={() => router.push(href as never)} style={styles.tool}><View style={styles.toolIcon}><Icon size={20} color={colors.green} /></View><Text style={styles.toolTitle}>{title as string}</Text><Text style={styles.toolSubtitle}>{subtitle as string}</Text></Pressable>)}
      </View>
      <Text style={styles.updated}>Demo date · {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</Text>
    </ScrollView>
  </Screen>;
}

const styles = StyleSheet.create({
  screen: { backgroundColor: colors.appBg }, content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  branchWrap: { zIndex: 5 }, fieldLabel: { color: colors.softText, fontFamily: fonts.semibold, fontSize: 9, letterSpacing: 1.4, marginBottom: 6 },
  branchButton: { height: 48, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.md, backgroundColor: colors.card, ...shadow.subtle }, branchText: { flex: 1, color: colors.text, fontFamily: fonts.semibold },
  branchMenu: { position: 'absolute', left: 0, right: 0, top: 70, zIndex: 10 }, branchOption: { paddingVertical: 10 }, branchOptionText: { color: colors.text, fontFamily: fonts.medium }, selected: { color: colors.green },
  hero: { backgroundColor: colors.greenDark, padding: spacing.lg, minHeight: 124, borderRadius: radius.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, heroEyebrow: { color: '#BCE7C9', fontFamily: fonts.semibold, fontSize: 9, letterSpacing: 1.2 }, heroTitle: { color: colors.white, fontFamily: fonts.bold, fontSize: 22, marginTop: 5 }, heroCopy: { color: '#DDF3E4', fontFamily: fonts.regular, fontSize: 11, marginTop: 4, maxWidth: 240 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, kpi: { width: '48%', flexGrow: 1, minHeight: 98 }, kpiDot: { width: 8, height: 8, borderRadius: 4 }, kpiValue: { color: colors.text, fontFamily: fonts.bold, fontSize: 22, marginTop: spacing.sm }, kpiLabel: { color: colors.muted, fontFamily: fonts.medium, fontSize: 10 },
  chips: { gap: spacing.sm }, chip: { width: 126, minHeight: 76, padding: spacing.md, backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.separator }, chipValue: { color: colors.green, fontFamily: fonts.bold, fontSize: 20 }, chipLabel: { color: colors.muted, fontFamily: fonts.medium, fontSize: 10 },
  branchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, minHeight: 62, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.separator }, branchMark: { width: 38, height: 38, borderRadius: 12, backgroundColor: colors.greenSoft, alignItems: 'center', justifyContent: 'center' }, branchMarkText: { color: colors.green, fontFamily: fonts.bold, fontSize: 10 }, branchName: { color: colors.text, fontFamily: fonts.semibold, fontSize: 12 }, branchMeta: { color: colors.muted, fontFamily: fonts.regular, fontSize: 9 }, branchRevenue: { color: colors.text, fontFamily: fonts.semibold, fontSize: 11 },
  tools: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm }, tool: { width: '48%', flexGrow: 1, backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, minHeight: 118, ...shadow.subtle }, toolIcon: { width: 36, height: 36, borderRadius: 11, backgroundColor: colors.greenSoft, alignItems: 'center', justifyContent: 'center', marginBottom: spacing.sm }, toolTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 12 }, toolSubtitle: { color: colors.muted, fontFamily: fonts.regular, fontSize: 9, marginTop: 3 }, updated: { color: colors.softText, textAlign: 'center', fontFamily: fonts.regular, fontSize: 9 },
});

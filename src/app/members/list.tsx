import { StatusPill } from '@/components/member-demo/demo-ui';
import { AppHeader } from '@/components/ui/app-header';
import { ProfileAvatar } from '@/components/ui/profile-avatar';
import { Screen } from '@/components/ui/screen';
import { colors, fonts, radius, spacing } from '@/constants/theme';
import { branches } from '@/lib/member-demo/mock-data';
import { activeMembership, daysUntil, ltv, matchesPreset, useMemberDemo } from '@/lib/member-demo/store';
import { SegmentPreset } from '@/lib/member-demo/types';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, ChevronRight, Search, SlidersHorizontal } from 'lucide-react-native';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

export default function MemberList() {
  const router: any = useRouter(); const params = useLocalSearchParams<{ branchId?: string; segment?: SegmentPreset }>(); const { members } = useMemberDemo(); const [query, setQuery] = useState('');
  const branchId = params.branchId ?? 'all'; const segment = params.segment ?? 'all';
  const data = useMemo(() => members.filter((m) => (branchId === 'all' || m.branchId === branchId) && matchesPreset(m, segment) && `${m.name} ${m.phone} ${m.externalId}`.toLowerCase().includes(query.toLowerCase())), [members, branchId, segment, query]);
  return <Screen padded={false} style={styles.screen}><AppHeader title="Members" subtitle={`${data.length} matched`} left={<Pressable onPress={() => router.back()} style={styles.back}><ArrowLeft size={23} color={colors.text} /></Pressable>} />
    <View style={styles.content}><View style={styles.search}><Search size={19} color={colors.muted} /><TextInput value={query} onChangeText={setQuery} placeholder="Cari nama, WhatsApp, Member ID" placeholderTextColor={colors.softText} style={styles.input} /><SlidersHorizontal size={18} color={colors.green} /></View>
      <View style={styles.scope}><Text style={styles.scopeText}>{branchId === 'all' ? 'All Branches' : branches.find((b) => b.id === branchId)?.name}</Text><Text style={styles.scopeText}>{segment.replace(/([A-Z0-9])/g, ' $1')}</Text></View>
      <FlatList data={data} keyExtractor={(m) => m.id} showsVerticalScrollIndicator={false} contentContainerStyle={styles.list} renderItem={({ item }) => { const membership = activeMembership(item); const expiry = daysUntil(membership.expiry); return <Pressable onPress={() => router.push(`/members/${item.id}`)} style={({ pressed }) => [styles.row, pressed && { opacity: .7 }]}><ProfileAvatar name={item.name} size={46} /><View style={styles.copy}><Text style={styles.name}>{item.name}</Text><Text style={styles.meta}>{item.externalId} · {branches.find((b) => b.id === item.branchId)?.name}</Text><View style={styles.statusRow}><StatusPill label={expiry < 0 ? 'Expired' : expiry <= 7 ? 'Expiring' : 'Active'} /><Text style={styles.plan}>{membership.plan}</Text></View></View><View style={styles.right}><Text style={styles.expiry}>{expiry < 0 ? `${Math.abs(expiry)}d ago` : `${expiry}d left`}</Text><Text style={styles.ltv}>Rp{(ltv(item) / 1_000_000).toFixed(1)} jt</Text><ChevronRight size={18} color={colors.softText} /></View></Pressable>; }} />
    </View></Screen>;
}
const styles = StyleSheet.create({ screen: { backgroundColor: colors.appBg }, back: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }, content: { flex: 1, padding: spacing.lg }, search: { height: 48, backgroundColor: colors.card, borderRadius: radius.md, paddingHorizontal: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.sm }, input: { flex: 1, color: colors.text, fontFamily: fonts.regular, fontSize: 12 }, scope: { flexDirection: 'row', gap: spacing.xs, paddingVertical: spacing.sm }, scopeText: { backgroundColor: colors.greenSoft, color: colors.green, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 5, fontFamily: fonts.semibold, fontSize: 9 }, list: { paddingBottom: spacing.xxl }, row: { minHeight: 105, backgroundColor: colors.card, marginBottom: spacing.sm, borderRadius: radius.md, padding: spacing.md, flexDirection: 'row', gap: spacing.sm, alignItems: 'center' }, copy: { flex: 1 }, name: { color: colors.text, fontFamily: fonts.semibold, fontSize: 13 }, meta: { color: colors.muted, fontFamily: fonts.regular, fontSize: 9, marginTop: 2 }, statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 8 }, plan: { color: colors.muted, fontFamily: fonts.medium, fontSize: 9 }, right: { alignItems: 'flex-end', gap: 5 }, expiry: { color: colors.warning, fontFamily: fonts.semibold, fontSize: 9 }, ltv: { color: colors.text, fontFamily: fonts.semibold, fontSize: 10 } });

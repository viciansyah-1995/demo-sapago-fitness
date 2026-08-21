import { colors, fonts, radius, shadow, spacing } from '@/constants/theme';
import { ChevronRight, LucideIcon } from 'lucide-react-native';
import { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export function DemoCard({ children, style }: PropsWithChildren<{ style?: object }>) {
  return <View style={[styles.card, style]}>{children}</View>;
}

export function SectionTitle({ title, action, onAction }: { title: string; action?: string; onAction?: () => void }) {
  return <View style={styles.sectionHead}><Text style={styles.sectionTitle}>{title}</Text>{action ? <Pressable onPress={onAction}><Text style={styles.action}>{action}</Text></Pressable> : null}</View>;
}

export function ActionRow({ icon: Icon, title, subtitle, onPress, tone = 'green' }: { icon: LucideIcon; title: string; subtitle: string; onPress: () => void; tone?: 'green' | 'orange' | 'blue' }) {
  const palette = tone === 'orange' ? ['#FFF6E7', colors.warning] : tone === 'blue' ? ['#EEF4FF', '#3B6DD8'] : [colors.greenSoft, colors.green];
  return <Pressable onPress={onPress} style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
    <View style={[styles.icon, { backgroundColor: palette[0] }]}><Icon size={20} color={palette[1]} /></View>
    <View style={styles.copy}><Text style={styles.rowTitle}>{title}</Text><Text style={styles.subtitle}>{subtitle}</Text></View>
    <ChevronRight size={19} color={colors.softText} />
  </Pressable>;
}

export function StatusPill({ label }: { label: string }) {
  const danger = label === 'Expired' || label === 'Need Follow-up';
  const warning = label === 'Scheduled' || label === 'Expiring';
  return <View style={[styles.pill, danger && styles.pillDanger, warning && styles.pillWarning]}><Text style={[styles.pillText, danger && styles.pillTextDanger, warning && styles.pillTextWarning]}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, ...shadow.subtle },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.xs },
  sectionTitle: { fontFamily: fonts.semibold, color: colors.text, fontSize: 16 },
  action: { color: colors.green, fontFamily: fonts.semibold, fontSize: 12 },
  row: { minHeight: 68, flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.separator },
  icon: { width: 40, height: 40, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1 },
  rowTitle: { color: colors.text, fontFamily: fonts.semibold, fontSize: 13 },
  subtitle: { color: colors.muted, fontFamily: fonts.regular, fontSize: 11, marginTop: 2 },
  pressed: { opacity: 0.7 },
  pill: { alignSelf: 'flex-start', borderRadius: radius.pill, paddingHorizontal: 9, paddingVertical: 4, backgroundColor: colors.greenSoft },
  pillDanger: { backgroundColor: '#FFF0EE' }, pillWarning: { backgroundColor: '#FFF6E7' },
  pillText: { color: colors.green, fontFamily: fonts.semibold, fontSize: 10 },
  pillTextDanger: { color: colors.danger }, pillTextWarning: { color: '#B86E00' },
});


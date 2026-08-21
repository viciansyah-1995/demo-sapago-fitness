import { colors, fonts, spacing } from '@/constants/theme';
import { ChevronDown } from 'lucide-react-native';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type Props = {
  title: string;
  subtitle?: string;
  onSubtitlePress?: () => void;
  left?: ReactNode;
  right?: ReactNode;
};

export function AppHeader({ title, subtitle, onSubtitlePress, left, right }: Props) {
  const subtitleContent = subtitle ? (
    <Pressable disabled={!onSubtitlePress} onPress={onSubtitlePress} style={styles.subtitleRow}>
      <Text style={styles.subtitle}>{subtitle}</Text>
      {onSubtitlePress && <ChevronDown size={14} color={colors.muted} strokeWidth={2.4} />}
    </Pressable>
  ) : null;

  return (
    <View style={styles.header}>
      {left}
      <View style={styles.copy}>
        <Text style={styles.title}>{title}</Text>
        {subtitleContent}
      </View>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 64,
    backgroundColor: colors.appBg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },
  copy: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    lineHeight: 28,
    fontFamily: fonts.extrabold,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: -2,
  },
  subtitle: {
    color: colors.muted,
    fontSize: 13,
    fontFamily: fonts.regular,
  },
});

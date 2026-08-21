import { colors, fonts } from '@/constants/theme';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

type Props = {
  size?: number;
  online?: boolean;
  uri?: string | null;
  name?: string | null;
  spam?: boolean;
};

function initials(name?: string | null): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '')).toUpperCase() || '?';
}

export function ProfileAvatar({ size = 48, online = true, uri, name, spam = false }: Props) {
  return (
    <View
      style={[
        styles.wrap,
        { width: size, height: size, borderRadius: size / 2 },
        spam && styles.spamRing,
      ]}
    >
      {uri ? (
        <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="cover" />
      ) : (
        <View style={[StyleSheet.absoluteFill, styles.initialsWrap]}>
          <Text style={[styles.initialsText, { fontSize: size * 0.38 }]}>{initials(name)}</Text>
        </View>
      )}
      {online && <View style={[styles.online, { borderColor: colors.card }]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    backgroundColor: colors.greenSoft,
  },
  spamRing: {
    borderWidth: 2,
    borderColor: colors.danger,
  },
  initialsWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initialsText: {
    color: colors.greenDark,
    fontFamily: fonts.bold,
  },
  online: {
    position: 'absolute',
    right: 1,
    bottom: 1,
    width: 13,
    height: 13,
    borderRadius: 7,
    backgroundColor: colors.green,
    borderWidth: 2,
  },
});

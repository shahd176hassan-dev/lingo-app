import { Pressable, Text, StyleSheet } from 'react-native';
import { Languages } from 'lucide-react-native';
import { useLanguage } from '@/lib/LanguageContext';
import { colors, typography, spacing, radius } from '@/lib/theme';

export function LanguageToggle() {
  const { toggle, t } = useLanguage();

  return (
    <Pressable style={styles.container} onPress={toggle}>
      <Languages size={15} color={colors.pink[400]} strokeWidth={2} />
      <Text style={styles.text}>{t('lang.toggle')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: 8,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.dark[600],
  },
  text: {
    fontFamily: typography.fontFamilyMedium,
    fontSize: 13,
    color: colors.textPrimary,
  },
});

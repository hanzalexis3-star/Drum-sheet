import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import type { Section } from '../schema/song';
import { colors, sectionColors } from '../theme';

type Props = { sections: Section[]; activeId: string | null; onSelect: (id: string | null) => void };

export function SectionBar({ sections, activeId, onSelect }: Props) {
  const pill = (key: string, id: string | null, label: string, tint: string) => {
    const on = activeId === id;
    return (
      <Pressable
        key={key}
        onPress={() => onSelect(id)}
        accessibilityRole="button"
        accessibilityState={{ selected: on }}
        style={[styles.pill, { borderColor: tint, backgroundColor: on ? tint : 'transparent' }]}
      >
        <Text style={[styles.text, { color: on ? colors.bg : colors.text }]}>{label}</Text>
      </Pressable>
    );
  };
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      {pill('all', null, 'Full song', colors.text)}
      {sections.map((s) => pill(s.id, s.id, s.label, sectionColors[s.type]))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 10, paddingHorizontal: 16 },
  pill: { minHeight: 60, minWidth: 110, paddingHorizontal: 20, borderRadius: 30, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  text: { fontSize: 18, fontWeight: '700' },
});

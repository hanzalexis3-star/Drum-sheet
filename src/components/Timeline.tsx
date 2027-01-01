import { Pressable, View } from 'react-native';
import type { Section } from '../schema/song';
import { barCount } from '../lib/song';
import { sectionColors } from '../theme';

type Props = { sections: Section[]; activeId?: string | null; onPress?: (id: string) => void };

export function Timeline({ sections, activeId, onPress }: Props) {
  return (
    <View style={{ flexDirection: 'row', gap: 3 }}>
      {sections.map((s) => (
        <Pressable
          key={s.id}
          disabled={!onPress}
          onPress={() => onPress?.(s.id)}
          accessibilityLabel={s.label}
          hitSlop={{ top: 14, bottom: 14 }}
          style={{
            flex: barCount(s),
            height: onPress ? 18 : 6,
            borderRadius: 4,
            backgroundColor: sectionColors[s.type],
            opacity: !activeId || activeId === s.id ? 1 : 0.3,
          }}
        />
      ))}
    </View>
  );
}

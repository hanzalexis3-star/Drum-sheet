import { useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Switch, Text, useWindowDimensions, View } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { songs } from '../../src/generated/songIndex';
import { DrumGrid } from '../../src/components/DrumGrid';
import { SectionBar } from '../../src/components/SectionBar';
import { Timeline } from '../../src/components/Timeline';
import { barBlocks } from '../../src/lib/song';
import { colors, sectionColors } from '../../src/theme';

export default function SongView() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const song = songs.find((s) => s.id === id);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sticking, setSticking] = useState(true);
  const scroll = useRef<ScrollView>(null);
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (!song) return <Text style={styles.dim}>Song not found.</Text>;

  const select = (next: string | null) => {
    setActiveId(next);
    scroll.current?.scrollTo({ y: 0, animated: false });
  };
  const shown = activeId ? song.sections.filter((s) => s.id === activeId) : song.sections;
  const blockWidth = width >= 900 ? '49%' : '100%';

  return (
    <View style={{ flex: 1 }}>
      <Stack.Screen options={{ title: `${song.title} · ${song.bpm} BPM · ${song.timeSignature}` }} />
      <View style={styles.top}>
        <Timeline sections={song.sections} activeId={activeId} onPress={select} />
        <View style={styles.toolRow}>
          <Text style={styles.dim}>{song.status === 'draft' ? 'DRAFT: check by ear' : song.artist}</Text>
          <Pressable style={styles.toggle} onPress={() => setSticking(!sticking)}>
            <Text style={styles.dim}>Sticking</Text>
            <Switch value={sticking} onValueChange={setSticking} />
          </Pressable>
        </View>
      </View>

      <ScrollView ref={scroll} contentContainerStyle={{ padding: 16, gap: 24 }}>
        {shown.map((section) => (
          <View key={section.id} style={[styles.section, { borderLeftColor: sectionColors[section.type] }]}>
            <Text style={[styles.heading, { color: sectionColors[section.type] }]}>
              {section.label}
              {section.dynamic ? `   ${section.dynamic}` : ''}
              {section.bpm ? `   ${section.bpm} BPM` : ''}
            </Text>
            {section.note ? <Text style={styles.note}>{section.note}</Text> : null}
            <View style={styles.blocks}>
              {barBlocks(song, section).map((b, i) => {
                const meter = b.pattern.timeSignature ?? song.timeSignature;
                return (
                  <View key={i} style={[styles.block, { width: blockWidth }]}>
                    <Text style={styles.dim}>
                      {b.repeat > 1 ? `Bars ${b.from}–${b.to}  ×${b.repeat}` : `Bar ${b.from}`} · {meter}
                    </Text>
                    <DrumGrid pattern={b.pattern} meter={meter} subdivision={song.subdivision} showSticking={sticking} />
                  </View>
                );
              })}
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={[styles.bottom, { paddingBottom: insets.bottom + 10 }]}>
        <SectionBar sections={song.sections} activeId={activeId} onSelect={select} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  top: { paddingHorizontal: 16, paddingTop: 8 },
  toolRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  toggle: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48 },
  section: { borderLeftWidth: 5, paddingLeft: 12, gap: 8 },
  heading: { fontSize: 26, fontWeight: '800' },
  note: { color: colors.text, fontSize: 17 },
  blocks: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 12 },
  block: { backgroundColor: colors.card, borderRadius: 14, padding: 12, gap: 6 },
  dim: { color: colors.dim, fontSize: 14 },
  bottom: { borderTopWidth: 1, borderColor: colors.line, paddingTop: 10 },
});

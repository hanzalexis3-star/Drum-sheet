import { useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { songs } from '../src/generated/songIndex';
import { Timeline } from '../src/components/Timeline';
import { difficulty, meters } from '../src/lib/song';
import { colors } from '../src/theme';

const ALL_METERS = [...new Set(songs.flatMap(meters))];
const ALL_TAGS = [...new Set(songs.flatMap((s) => s.tags))];

export default function Library() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [meter, setMeter] = useState<string | null>(null);
  const [tag, setTag] = useState<string | null>(null);
  const [level, setLevel] = useState<number | null>(null);

  const q = query.trim().toLowerCase();
  const list = songs.filter(
    (s) =>
      `${s.title} ${s.artist}`.toLowerCase().includes(q) &&
      (!meter || meters(s).includes(meter)) &&
      (!tag || s.tags.includes(tag)) &&
      (!level || difficulty(s) === level)
  );

  const chip = <T,>(label: string, value: T, current: T | null, set: (v: T | null) => void) => (
    <Pressable key={label} onPress={() => set(current === value ? null : value)} style={[styles.chip, current === value && styles.chipOn]}>
      <Text style={{ color: current === value ? colors.bg : colors.text, fontSize: 15 }}>{label}</Text>
    </Pressable>
  );

  return (
    <View style={styles.screen}>
      <Stack.Screen options={{ title: 'Drum Library' }} />
      <TextInput value={query} onChangeText={setQuery} placeholder="Search title or artist" placeholderTextColor={colors.dim} style={styles.search} />
      <ScrollView horizontal style={{ flexGrow: 0 }} contentContainerStyle={{ gap: 8 }} showsHorizontalScrollIndicator={false}>
        {[1, 2, 3, 4, 5].map((n) => chip(`Level ${n}`, n, level, setLevel))}
        {ALL_METERS.map((m) => chip(m, m, meter, setMeter))}
        {ALL_TAGS.map((t) => chip(t, t, tag, setTag))}
      </ScrollView>
      <FlatList
        data={list}
        keyExtractor={(s) => s.id}
        contentContainerStyle={{ gap: 12, paddingVertical: 16 }}
        ListEmptyComponent={<Text style={styles.dim}>No songs match.</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => router.push({ pathname: '/song/[id]', params: { id: item.id } })}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.dim}>
              {item.artist} · {item.bpm} BPM · {meters(item).join(', ')} · Level {difficulty(item)}
              {item.status === 'draft' ? ' · DRAFT' : ''}
            </Text>
            <Timeline sections={item.sections} />
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 16, paddingTop: 12, gap: 12 },
  search: { backgroundColor: colors.card, color: colors.text, borderRadius: 14, paddingHorizontal: 16, minHeight: 56, fontSize: 18 },
  chip: { borderWidth: 1, borderColor: colors.line, borderRadius: 22, paddingHorizontal: 16, minHeight: 44, justifyContent: 'center' },
  chipOn: { backgroundColor: colors.accent, borderColor: colors.accent },
  card: { backgroundColor: colors.card, borderRadius: 18, padding: 18, gap: 10 },
  title: { color: colors.text, fontSize: 24, fontWeight: '800' },
  dim: { color: colors.dim, fontSize: 15 },
});

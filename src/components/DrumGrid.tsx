import { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, G, Line, Text as SvgText } from 'react-native-svg';
import { LANES, type Pattern } from '../schema/song';
import { stepsPerBeat } from '../lib/song';
import { colors } from '../theme';

const ROW = 30;
const LABEL = 38;
const TOP = 24;

function Note({ symbol, x, y, color }: { symbol: string; x: number; y: number; color: string }) {
  const accent = symbol === 'X' || symbol === 'O';
  const r = accent ? 8.5 : 6.5;
  const tint = accent ? colors.accent : color;
  const cross = (
    <G stroke={tint} strokeWidth={accent ? 3.5 : 2.5} strokeLinecap="round">
      <Line x1={x - r} y1={y - r} x2={x + r} y2={y + r} />
      <Line x1={x - r} y1={y + r} x2={x + r} y2={y - r} />
    </G>
  );
  switch (symbol) {
    case 'x': case 'X': return cross;
    case 'c': return <G>{cross}<Circle cx={x} cy={y} r={10} stroke={tint} fill="none" /></G>;
    case 'g': return <Circle cx={x} cy={y} r={4} stroke={colors.dim} strokeWidth={1.5} fill="none" />;
    case 'r': return (
      <G stroke={tint} strokeWidth={2}>
        <Circle cx={x} cy={y} r={7} fill="none" />
        <Line x1={x - 8} y1={y + 8} x2={x + 8} y2={y - 8} />
      </G>
    );
    default: return <Circle cx={x} cy={y} r={r} fill={tint} />;
  }
}

type Props = { pattern: Pattern; meter: string; subdivision: number; showSticking: boolean };

export function DrumGrid({ pattern, meter, subdivision, showSticking }: Props) {
  const [width, setWidth] = useState(0);
  const lanes = LANES.filter((l) => pattern.lanes[l]);
  const steps = pattern.lanes[lanes[0]]?.length ?? 0;
  const beat = stepsPerBeat(meter, subdivision);
  const cell = steps ? (width - LABEL) / steps : 0;
  const cx = (i: number) => LABEL + cell * (i + 0.5);
  const bottom = TOP + lanes.length * ROW;
  const sticking = showSticking ? pattern.sticking : undefined;
  const count = (i: number) =>
    i % beat === 0 ? String(i / beat + 1) : beat === 4 ? ['', 'e', '&', 'a'][i % 4] : '·';

  return (
    <View onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      {width > 0 && (
        <Svg width={width} height={bottom + (sticking ? 22 : 4)}>
          {lanes.map((lane, row) => (
            <G key={lane}>
              <SvgText x={0} y={TOP + row * ROW + 20} fill={colors.dim} fontSize={14} fontWeight="bold">{lane}</SvgText>
              <Line x1={LABEL} x2={width} y1={TOP + row * ROW + 15} y2={TOP + row * ROW + 15} stroke={colors.line} />
            </G>
          ))}
          {Array.from({ length: steps + 1 }, (_, i) =>
            i % beat === 0 ? (
              <Line key={i} x1={LABEL + i * cell} x2={LABEL + i * cell} y1={TOP} y2={bottom} stroke={colors.beat} strokeWidth={1.5} />
            ) : null
          )}
          {Array.from({ length: steps }, (_, i) => (
            <SvgText key={i} x={cx(i)} y={15} textAnchor="middle" fontSize={i % beat ? 11 : 15} fill={i % beat ? colors.dim : colors.text}>
              {count(i)}
            </SvgText>
          ))}
          {lanes.map((lane, row) =>
            [...pattern.lanes[lane]!].map((s, i) =>
              s === '-' ? null : <Note key={`${lane}${i}`} symbol={s} x={cx(i)} y={TOP + row * ROW + 15} color={colors.text} />
            )
          )}
          {sticking && [...sticking].map((s, i) =>
            s === '.' ? null : (
              <SvgText key={`s${i}`} x={cx(i)} y={bottom + 16} textAnchor="middle" fontSize={13} fontWeight="bold" fill={colors.accent}>{s}</SvgText>
            )
          )}
        </Svg>
      )}
    </View>
  );
}

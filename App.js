import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Circle, Line, Polygon, Text as SvgText, G } from 'react-native-svg';
import { StatusBar } from 'expo-status-bar';

const TICKS = Array.from({ length: 120 }, (_, i) => i);
const CARDINALS = [
  { label: 'N', angle: 0, color: '#F04438' },
  { label: 'E', angle: 90, color: '#F4F4F5' },
  { label: 'S', angle: 180, color: '#F4F4F5' },
  { label: 'W', angle: 270, color: '#F4F4F5' },
];

function Dial({ size }) {
  const center = size / 2;
  const outer = size * 0.475;
  const polar = (radius, degrees) => {
    const a = (degrees - 90) * Math.PI / 180;
    return [center + radius * Math.cos(a), center + radius * Math.sin(a)];
  };

  return (
    <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <Circle cx={center} cy={center} r={outer} fill="#101113" stroke="#34363A" strokeWidth="1.2" />
      <Circle cx={center} cy={center} r={outer * 0.82} fill="none" stroke="#24262A" strokeWidth="1" />
      {TICKS.map((tick) => {
        const major = tick % 10 === 0;
        const medium = tick % 5 === 0;
        const r1 = outer * (major ? 0.79 : medium ? 0.82 : 0.845);
        const r2 = outer * 0.89;
        const [x1, y1] = polar(r1, tick * 3);
        const [x2, y2] = polar(r2, tick * 3);
        return <Line key={tick} x1={x1} y1={y1} x2={x2} y2={y2} stroke={major ? '#F2F2F2' : '#A5A7AA'} strokeWidth={major ? 2 : medium ? 1.3 : 0.8} />;
      })}
      {CARDINALS.map(({ label, angle, color }) => {
        const [x, y] = polar(outer * 0.68, angle);
        return <SvgText key={label} x={x} y={y + 7} fill={color} fontSize={size * 0.075} fontWeight="600" textAnchor="middle">{label}</SvgText>;
      })}
      {Array.from({ length: 12 }, (_, i) => {
        const angle = i * 30;
        const [x, y] = polar(outer * 0.93, angle);
        return <SvgText key={angle} x={x} y={y + 4} fill="#B8BABD" fontSize={size * 0.027} textAnchor="middle">{angle}</SvgText>;
      })}
      <Polygon points={`${center},${center - outer * 0.56} ${center - outer * 0.055},${center + outer * 0.05} ${center + outer * 0.055},${center + outer * 0.05}`} fill="#E84141" />
      <Polygon points={`${center},${center + outer * 0.56} ${center - outer * 0.055},${center - outer * 0.05} ${center + outer * 0.055},${center - outer * 0.05}`} fill="#D8DADD" />
      <Circle cx={center} cy={center} r={size * 0.025} fill="#E6E6E7" stroke="#55585D" strokeWidth="1.5" />
    </Svg>
  );
}

export default function App() {
  const { width } = useWindowDimensions();
  const dialSize = Math.min(width - 34, 390);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="light" />
      <View style={styles.content}>
        <Text style={styles.heading}>Compass</Text>
        <View style={styles.dialWrap}>
          <Dial size={dialSize} />
        </View>
        <View style={styles.reading}>
          <Text style={styles.degrees}>000°</Text>
          <Text style={styles.direction}>N</Text>
        </View>
        <View style={styles.rule} />
        <View style={styles.info}>
          <Text style={styles.infoLabel}>ELEVATION</Text>
          <Text style={styles.infoValue}>—</Text>
        </View>
        <View style={styles.info}>
          <Text style={styles.infoLabel}>LOCATION</Text>
          <Text style={styles.infoValue}>Location unavailable</Text>
        </View>
        <Text style={styles.note}>Visual preview · Compass sensor not connected</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#000000' },
  content: { flex: 1, alignItems: 'center', paddingTop: 28, paddingHorizontal: 17 },
  heading: { color: '#F5F5F7', fontSize: 20, fontWeight: '600', letterSpacing: 0.2, marginBottom: 26 },
  dialWrap: { alignItems: 'center', justifyContent: 'center' },
  reading: { flexDirection: 'row', alignItems: 'baseline', marginTop: 18 },
  degrees: { color: '#F5F5F7', fontSize: 42, fontWeight: '300', letterSpacing: 1 },
  direction: { color: '#F04438', fontSize: 22, fontWeight: '600', marginLeft: 9 },
  rule: { height: StyleSheet.hairlineWidth, backgroundColor: '#333438', width: '100%', marginTop: 26, marginBottom: 17 },
  info: { width: '100%', alignItems: 'center', paddingVertical: 8 },
  infoLabel: { color: '#8E9095', fontSize: 11, letterSpacing: 1.5, fontWeight: '600' },
  infoValue: { color: '#F2F2F3', fontSize: 17, marginTop: 5 },
  note: { color: '#62646A', fontSize: 11, marginTop: 22 }
});

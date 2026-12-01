import { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Line, Rect } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withRepeat,
  withSequence,
  withTiming,
  Easing,
  cancelAnimation,
  type SharedValue,
} from 'react-native-reanimated';
import { colors } from '@/lib/theme';
import type { MovementType } from '@/lib/exerciseData';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedLine = Animated.createAnimatedComponent(Line);
const AnimatedRect = Animated.createAnimatedComponent(Rect);

type Props = {
  type: MovementType;
  size?: number;
};

export function ExerciseAnimation({ type, size = 140 }: Props) {
  const phase = useSharedValue(0);

  useEffect(() => {
    phase.value = withRepeat(
      withSequence(
        withTiming(1, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
        withTiming(0, { duration: 1200, easing: Easing.inOut(Easing.ease) }),
      ),
      -1,
      false,
    );
    return () => cancelAnimation(phase);
  }, [type]);

  const p = phase;

  switch (type) {
    case 'crunch':
      return <CrunchAnim phase={p} size={size} />;
    case 'twist':
      return <TwistAnim phase={p} size={size} />;
    case 'legRaise':
      return <LegRaiseAnim phase={p} size={size} />;
    case 'plankDip':
      return <PlankDipAnim phase={p} size={size} />;
    case 'sideBend':
      return <SideBendAnim phase={p} size={size} />;
    case 'hipThrust':
      return <HipThrustAnim phase={p} size={size} />;
    case 'squat':
      return <SquatAnim phase={p} size={size} />;
    case 'lunge':
      return <LungeAnim phase={p} size={size} />;
    case 'kickback':
      return <KickbackAnim phase={p} size={size} />;
    case 'bridge':
      return <BridgeAnim phase={p} size={size} />;
    case 'jumpingJack':
      return <JumpingJackAnim phase={p} size={size} />;
    case 'pushPress':
      return <PushPressAnim phase={p} size={size} />;
    case 'press':
      return <PressAnim phase={p} size={size} />;
    case 'row':
      return <RowAnim phase={p} size={size} />;
    case 'calfRaise':
      return <CalfRaiseAnim phase={p} size={size} />;
    default:
      return <SquatAnim phase={p} size={size} />;
  }
}

const STROKE = colors.pink[400];
const STROKE_DIM = colors.pink[600];
const FILL = colors.pink[500] + '33';
const BG = colors.dark[800];

function PersonBase({ size, children }: { size: number; children: React.ReactNode }) {
  const cx = size / 2;
  return (
    <View style={[styles.wrap, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Rect x={2} y={2} width={size - 4} height={size - 4} rx={16} fill={BG} stroke={colors.dark[700]} strokeWidth={1} />
        {children}
      </Svg>
    </View>
  );
}

// --- Crunch: torso leans forward from lying ---
function CrunchAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const headY = useAnimatedProps(() => ({
    cy: 36 + (52 - 36) * phase.value,
  }));
  const torsoY2 = useAnimatedProps(() => ({
    y2: 78 + (62 - 78) * phase.value,
  }));
  const armY2 = useAnimatedProps(() => ({
    y2: 76 + (60 - 76) * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <AnimatedCircle animatedProps={headY} cx={cx} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={46} x2={cx} y2={78} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={torsoY2} x1={cx} y1={46} x2={cx} y2={78} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armY2} x1={cx - 18} y1={58} x2={cx - 22} y2={76} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armY2} x1={cx + 18} y1={58} x2={cx + 22} y2={76} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx} y1={78} x2={cx - 16} y2={104} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx} y1={78} x2={cx + 16} y2={104} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Twist: torso rotates side to side ---
function TwistAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const armX = useAnimatedProps(() => ({
    x2: cx + 24 - 48 * phase.value,
  }));
  const armY = useAnimatedProps(() => ({
    y2: 70 + 8 * Math.sin(phase.value * Math.PI),
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx} cy={38} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={48} x2={cx} y2={82} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx} y1={58} x2={cx - 16} y2={64} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX} x1={cx + 16} y1={58} x2={cx + 24} y2={70} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx} y1={82} x2={cx - 14} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx} y1={82} x2={cx + 14} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={cx - 6} cy={100} r={5} fill={FILL} stroke={STROKE_DIM} strokeWidth={2} />
      <Circle cx={cx + 6} cy={100} r={5} fill={FILL} stroke={STROKE_DIM} strokeWidth={2} />
    </PersonBase>
  );
}

// --- Leg Raise: legs lift up from lying ---
function LegRaiseAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const legX = useAnimatedProps(() => ({
    x2: cx + (cx + 10) * phase.value * 0.6,
  }));
  const legY = useAnimatedProps(() => ({
    y2: 104 - 40 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx} cy={38} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={48} x2={cx} y2={80} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 16} y1={58} x2={cx - 22} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 16} y1={58} x2={cx + 22} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 2} y1={80} x2={cx - 2} y2={104} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={legX} x1={cx + 2} y1={80} x2={cx + 2} y2={104} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Plank Dip: hips dip down and up ---
function PlankDipAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const hipY = useAnimatedProps(() => ({
    cy: 70 + 14 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx - 36} cy={46} r={9} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx - 36} y1={55} x2={cx - 8} y2={62} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 28} y1={56} x2={cx - 36} y2={88} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedCircle animatedProps={hipY} cx={cx - 8} cy={70} r={6} fill={FILL} stroke={STROKE} strokeWidth={2} />
      <Line x1={cx - 8} y1={72} x2={cx + 22} y2={68} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 22} y1={68} x2={cx + 22} y2={104} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 8} y1={74} x2={cx - 6} y2={106} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Side Bend: torso bends sideways ---
function SideBendAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const headX = useAnimatedProps(() => ({
    cx: cx + 12 * phase.value,
  }));
  const shoulderX = useAnimatedProps(() => ({
    x2: cx + 10 * phase.value,
  }));
  const armX = useAnimatedProps(() => ({
    x2: cx + 18 + 10 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <AnimatedCircle animatedProps={headX} cx={cx} cy={36} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <AnimatedLine animatedProps={shoulderX} x1={cx} y1={46} x2={cx} y2={82} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 16} y1={56} x2={cx - 20} y2={82} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX} x1={cx + 16} y1={56} x2={cx + 18} y2={82} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 6} y1={82} x2={cx - 10} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 6} y1={82} x2={cx + 10} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Hip Thrust: hips push up ---
function HipThrustAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const hipY = useAnimatedProps(() => ({
    cy: 78 - 18 * phase.value,
  }));
  const legY2 = useAnimatedProps(() => ({
    y2: 108 - 4 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx - 30} cy={42} r={9} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx - 30} y1={51} x2={cx} y2={66} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 24} y1={54} x2={cx - 30} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedCircle animatedProps={hipY} cx={cx} cy={78} r={6} fill={FILL} stroke={STROKE} strokeWidth={2} />
      <Line x1={cx} y1={78} x2={cx + 24} y2={62} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={legY2} x1={cx} y1={82} x2={cx + 4} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 24} y1={62} x2={cx + 28} y2={96} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Squat: body lowers ---
function SquatAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const headY = useAnimatedProps(() => ({
    cy: 38 + 18 * phase.value,
  }));
  const hipY = useAnimatedProps(() => ({
    cy: 80 + 12 * phase.value,
  }));
  const kneeY = useAnimatedProps(() => ({
    y2: 100 + 4 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <AnimatedCircle animatedProps={headY} cx={cx} cy={38} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <AnimatedLine animatedProps={useAnimatedProps(() => ({
    y2: 58 + 18 * phase.value,
  }))} x1={cx} y1={48} x2={cx} y2={58} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedCircle animatedProps={hipY} cx={cx} cy={80} r={6} fill={FILL} stroke={STROKE} strokeWidth={2} />
      <Line x1={cx - 16} y1={58 + 9} x2={cx - 20} y2={80 + 6} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 16} y1={58 + 9} x2={cx + 20} y2={80 + 6} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={kneeY} x1={cx - 20} y1={92} x2={cx - 14} y2={100} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={kneeY} x1={cx + 20} y1={92} x2={cx + 14} y2={100} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Lunge: one leg forward ---
function LungeAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const headY = useAnimatedProps(() => ({
    cy: 40 + 8 * phase.value,
  }));
  const frontLegX = useAnimatedProps(() => ({
    x2: cx + 18 + 6 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <AnimatedCircle animatedProps={headY} cx={cx} cy={40} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={50} x2={cx} y2={82} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 16} y1={60} x2={cx - 22} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 16} y1={60} x2={cx + 22} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx} y1={82} x2={cx - 20} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={frontLegX} x1={cx} y1={82} x2={cx + 18} y2={104} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Kickback: leg kicks back ---
function KickbackAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const legX2 = useAnimatedProps(() => ({
    x2: cx + 20 + 16 * phase.value,
  }));
  const legY2 = useAnimatedProps(() => ({
    y2: 92 - 12 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx - 8} cy={38} r={9} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx - 8} y1={47} x2={cx} y2={72} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 14} y1={54} x2={cx - 20} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 2} y1={56} x2={cx + 8} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Circle cx={cx} cy={76} r={5} fill={FILL} stroke={STROKE} strokeWidth={2} />
      <Line x1={cx} y1={80} x2={cx - 4} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={legX2} x1={cx} y1={80} x2={cx + 20} y2={92} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Bridge: hips lift from floor ---
function BridgeAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const hipY = useAnimatedProps(() => ({
    cy: 82 - 14 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx - 32} cy={50} r={9} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx - 32} y1={59} x2={cx - 2} y2={78} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 26} y1={62} x2={cx - 34} y2={82} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedCircle animatedProps={hipY} cx={cx - 2} cy={82} r={6} fill={FILL} stroke={STROKE} strokeWidth={2} />
      <Line x1={cx - 2} y1={82} x2={cx + 24} y2={78} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 24} y1={78} x2={cx + 28} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 2} y1={86} x2={cx - 6} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Jumping Jack: arms and legs spread ---
function JumpingJackAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const armX = useAnimatedProps(() => ({
    x2: cx + 20 + 16 * phase.value,
  }));
  const armY = useAnimatedProps(() => ({
    y2: 58 - 16 * phase.value,
  }));
  const legX = useAnimatedProps(() => ({
    x2: cx + 14 + 12 * phase.value,
  }));
  const headY = useAnimatedProps(() => ({
    cy: 38 - 6 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <AnimatedCircle animatedProps={headY} cx={cx} cy={38} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={48} x2={cx} y2={82} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX} x1={cx} y1={56} x2={cx + 20} y2={58} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX} x1={cx} y1={56} x2={cx - 20 - 16 * 1} y2={58} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={legX} x1={cx} y1={82} x2={cx + 14} y2={106} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={legX} x1={cx} y1={82} x2={cx - 14 - 12 * 1} y2={106} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Push Press: arms push up overhead ---
function PushPressAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const armY2 = useAnimatedProps(() => ({
    y2: 70 - 28 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx} cy={40} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={50} x2={cx} y2={84} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armY2} x1={cx - 14} y1={56} x2={cx - 16} y2={70} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armY2} x1={cx + 14} y1={56} x2={cx + 16} y2={70} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 8} y1={84} x2={cx - 12} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 8} y1={84} x2={cx + 12} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Press: arms push outward (chest) ---
function PressAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const armX2 = useAnimatedProps(() => ({
    x2: cx + 26 - 10 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx} cy={40} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx} y1={50} x2={cx} y2={84} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX2} x1={cx - 14} y1={58} x2={cx + 26} y2={62} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX2} x1={cx + 14} y1={58} x2={cx - 26 + 10} y2={62} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 8} y1={84} x2={cx - 12} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 8} y1={84} x2={cx + 12} y2={108} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Row: arms pull back ---
function RowAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const armX2 = useAnimatedProps(() => ({
    x2: cx + 18 - 14 * phase.value,
  }));
  const armY2 = useAnimatedProps(() => ({
    y2: 64 - 8 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <Circle cx={cx - 20} cy={42} r={9} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <Line x1={cx - 20} y1={51} x2={cx + 8} y2={62} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX2} x1={cx - 14} y1={58} x2={cx + 18} y2={64} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={armX2} x1={cx - 14} y1={62} x2={cx + 18} y2={70} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 8} y1={62} x2={cx + 12} y2={92} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 8} y1={62} x2={cx + 24} y2={80} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

// --- Calf Raise: body rises on toes ---
function CalfRaiseAnim({ phase, size }: { phase: SharedValue<number>; size: number }) {
  const cx = size / 2;
  const headY = useAnimatedProps(() => ({
    cy: 38 - 10 * phase.value,
  }));
  const bodyY = useAnimatedProps(() => ({
    y2: 82 - 10 * phase.value,
  }));
  const footY = useAnimatedProps(() => ({
    y2: 106 - 4 * phase.value,
  }));

  return (
    <PersonBase size={size}>
      <AnimatedCircle animatedProps={headY} cx={cx} cy={38} r={10} fill={FILL} stroke={STROKE} strokeWidth={3} />
      <AnimatedLine animatedProps={bodyY} x1={cx} y1={48} x2={cx} y2={82} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx - 16} y1={58} x2={cx - 22} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <Line x1={cx + 16} y1={58} x2={cx + 22} y2={78} stroke={STROKE_DIM} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={footY} x1={cx - 8} y1={82} x2={cx - 12} y2={106} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
      <AnimatedLine animatedProps={footY} x1={cx + 8} y1={82} x2={cx + 12} y2={106} stroke={STROKE} strokeWidth={3} strokeLinecap="round" />
    </PersonBase>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

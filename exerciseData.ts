import type { TranslationKey } from '@/lib/i18n';

export type MovementType =
  | 'crunch'
  | 'twist'
  | 'legRaise'
  | 'plankDip'
  | 'sideBend'
  | 'hipThrust'
  | 'squat'
  | 'lunge'
  | 'kickback'
  | 'bridge'
  | 'jumpingJack'
  | 'pushPress'
  | 'press'
  | 'row'
  | 'calfRaise';

export type MuscleGroup = 'chest' | 'abs' | 'glutes' | 'legs' | 'calves';
export type GoalCategory = 'fatburn' | 'bulk' | 'fitness' | 'cardio';

export type Exercise = {
  id: string;
  nameKey: TranslationKey;
  descKey: TranslationKey;
  muscleGroup: MuscleGroup;
  goals: GoalCategory[];
  movement: MovementType;
  sets: number;
  repsKey: TranslationKey;
  rest: string;
};

export type MuscleGroupMeta = {
  id: MuscleGroup;
  labelKey: TranslationKey;
  icon: string;
};

export type GoalMeta = {
  id: GoalCategory;
  labelKey: TranslationKey;
  icon: string;
};

export const muscleGroups: MuscleGroupMeta[] = [
  { id: 'chest', labelKey: 'muscle.chest', icon: 'chest' },
  { id: 'abs', labelKey: 'muscle.abs', icon: 'abs' },
  { id: 'glutes', labelKey: 'muscle.glutes', icon: 'glutes' },
  { id: 'legs', labelKey: 'muscle.legs', icon: 'legs' },
  { id: 'calves', labelKey: 'muscle.calves', icon: 'calves' },
];

export const goalCategories: GoalMeta[] = [
  { id: 'fatburn', labelKey: 'goalcat.fatburn', icon: 'fatburn' },
  { id: 'bulk', labelKey: 'goalcat.bulk', icon: 'bulk' },
  { id: 'fitness', labelKey: 'goalcat.fitness', icon: 'fitness' },
  { id: 'cardio', labelKey: 'goalcat.cardio', icon: 'cardio' },
];

export const exercises: Exercise[] = [
  // === CHEST ===
  {
    id: 'pushup',
    nameKey: 'ex2.pushup',
    descKey: 'ex2.pushup.desc',
    muscleGroup: 'chest',
    goals: ['fatburn', 'fitness', 'bulk'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.10to12',
    rest: '45s',
  },
  {
    id: 'inclinePushup',
    nameKey: 'ex2.inclinePushup',
    descKey: 'ex2.inclinePushup.desc',
    muscleGroup: 'chest',
    goals: ['fitness'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.12to15',
    rest: '30s',
  },
  {
    id: 'dumbbellPress',
    nameKey: 'ex2.dumbbellPress',
    descKey: 'ex2.dumbbellPress.desc',
    muscleGroup: 'chest',
    goals: ['bulk'],
    movement: 'press',
    sets: 4,
    repsKey: 'reps2.8to10',
    rest: '60s',
  },
  {
    id: 'chestFly',
    nameKey: 'ex2.chestFly',
    descKey: 'ex2.chestFly.desc',
    muscleGroup: 'chest',
    goals: ['bulk', 'fitness'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.12to15',
    rest: '45s',
  },
  {
    id: 'tricepDip',
    nameKey: 'ex2.tricepDip',
    descKey: 'ex2.tricepDip.desc',
    muscleGroup: 'chest',
    goals: ['fatburn', 'fitness'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.10to12',
    rest: '45s',
  },
  {
    id: 'plankToPushup',
    nameKey: 'ex2.plankToPushup',
    descKey: 'ex2.plankToPushup.desc',
    muscleGroup: 'chest',
    goals: ['fatburn', 'cardio'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.8to10',
    rest: '45s',
  },
  {
    id: 'wallPushup',
    nameKey: 'ex2.wallPushup',
    descKey: 'ex2.wallPushup.desc',
    muscleGroup: 'chest',
    goals: ['fitness'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'isometricChest',
    nameKey: 'ex2.isometricChest',
    descKey: 'ex2.isometricChest.desc',
    muscleGroup: 'chest',
    goals: ['fitness', 'bulk'],
    movement: 'press',
    sets: 3,
    repsKey: 'reps2.20sHold',
    rest: '30s',
  },

  // === ABS ===
  {
    id: 'crunch',
    nameKey: 'ex2.crunch',
    descKey: 'ex2.crunch.desc',
    muscleGroup: 'abs',
    goals: ['fatburn', 'fitness'],
    movement: 'crunch',
    sets: 3,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'bicycleCrunch',
    nameKey: 'ex2.bicycleCrunch',
    descKey: 'ex2.bicycleCrunch.desc',
    muscleGroup: 'abs',
    goals: ['fatburn', 'cardio'],
    movement: 'twist',
    sets: 3,
    repsKey: 'reps2.20eachSide',
    rest: '30s',
  },
  {
    id: 'russianTwist',
    nameKey: 'ex2.russianTwist',
    descKey: 'ex2.russianTwist.desc',
    muscleGroup: 'abs',
    goals: ['fatburn', 'fitness'],
    movement: 'twist',
    sets: 3,
    repsKey: 'reps2.20reps',
    rest: '30s',
  },
  {
    id: 'legRaise',
    nameKey: 'ex2.legRaise',
    descKey: 'ex2.legRaise.desc',
    muscleGroup: 'abs',
    goals: ['fitness', 'bulk'],
    movement: 'legRaise',
    sets: 3,
    repsKey: 'reps2.12to15',
    rest: '30s',
  },
  {
    id: 'plank',
    nameKey: 'ex2.plank',
    descKey: 'ex2.plank.desc',
    muscleGroup: 'abs',
    goals: ['fitness', 'fatburn'],
    movement: 'plankDip',
    sets: 3,
    repsKey: 'reps2.30to60s',
    rest: '30s',
  },
  {
    id: 'sidePlank',
    nameKey: 'ex2.sidePlank',
    descKey: 'ex2.sidePlank.desc',
    muscleGroup: 'abs',
    goals: ['fitness'],
    movement: 'sideBend',
    sets: 3,
    repsKey: 'reps2.20eachSide',
    rest: '30s',
  },
  {
    id: 'vacuumHold',
    nameKey: 'ex2.vacuumHold',
    descKey: 'ex2.vacuumHold.desc',
    muscleGroup: 'abs',
    goals: ['fitness', 'fatburn'],
    movement: 'crunch',
    sets: 3,
    repsKey: 'reps2.20sHold',
    rest: '30s',
  },
  {
    id: 'mountainClimber',
    nameKey: 'ex2.mountainClimber',
    descKey: 'ex2.mountainClimber.desc',
    muscleGroup: 'abs',
    goals: ['fatburn', 'cardio'],
    movement: 'plankDip',
    sets: 4,
    repsKey: 'reps2.40sWork',
    rest: '20s',
  },

  // === GLUTES / HIPS ===
  {
    id: 'hipThrust',
    nameKey: 'ex2.hipThrust',
    descKey: 'ex2.hipThrust.desc',
    muscleGroup: 'glutes',
    goals: ['bulk', 'fitness'],
    movement: 'hipThrust',
    sets: 4,
    repsKey: 'reps2.12to15',
    rest: '60s',
  },
  {
    id: 'gluteBridge',
    nameKey: 'ex2.gluteBridge',
    descKey: 'ex2.gluteBridge.desc',
    muscleGroup: 'glutes',
    goals: ['fitness', 'fatburn'],
    movement: 'bridge',
    sets: 3,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'donkeyKick',
    nameKey: 'ex2.donkeyKick',
    descKey: 'ex2.donkeyKick.desc',
    muscleGroup: 'glutes',
    goals: ['fitness', 'bulk'],
    movement: 'kickback',
    sets: 3,
    repsKey: 'reps2.15eachSide',
    rest: '30s',
  },
  {
    id: 'cableKickback',
    nameKey: 'ex2.cableKickback',
    descKey: 'ex2.cableKickback.desc',
    muscleGroup: 'glutes',
    goals: ['bulk'],
    movement: 'kickback',
    sets: 3,
    repsKey: 'reps2.12eachSide',
    rest: '45s',
  },
  {
    id: 'fireHydrant',
    nameKey: 'ex2.fireHydrant',
    descKey: 'ex2.fireHydrant.desc',
    muscleGroup: 'glutes',
    goals: ['fitness', 'fatburn'],
    movement: 'kickback',
    sets: 3,
    repsKey: 'reps2.15eachSide',
    rest: '30s',
  },
  {
    id: 'bandedWalk',
    nameKey: 'ex2.bandedWalk',
    descKey: 'ex2.bandedWalk.desc',
    muscleGroup: 'glutes',
    goals: ['fitness', 'bulk'],
    movement: 'sideBend',
    sets: 3,
    repsKey: 'reps2.20steps',
    rest: '30s',
  },
  {
    id: 'stepUp',
    nameKey: 'ex2.stepUp',
    descKey: 'ex2.stepUp.desc',
    muscleGroup: 'glutes',
    goals: ['fatburn', 'cardio', 'fitness'],
    movement: 'lunge',
    sets: 3,
    repsKey: 'reps2.12eachSide',
    rest: '30s',
  },
  {
    id: 'romanianDeadlift',
    nameKey: 'ex2.romanianDeadlift',
    descKey: 'ex2.romanianDeadlift.desc',
    muscleGroup: 'glutes',
    goals: ['bulk', 'fitness'],
    movement: 'bridge',
    sets: 4,
    repsKey: 'reps2.10to12',
    rest: '60s',
  },

  // === LEGS ===
  {
    id: 'squat',
    nameKey: 'ex2.squat',
    descKey: 'ex2.squat.desc',
    muscleGroup: 'legs',
    goals: ['bulk', 'fitness', 'fatburn'],
    movement: 'squat',
    sets: 4,
    repsKey: 'reps2.12to15',
    rest: '45s',
  },
  {
    id: 'lunge',
    nameKey: 'ex2.lunge',
    descKey: 'ex2.lunge.desc',
    muscleGroup: 'legs',
    goals: ['fatburn', 'fitness', 'cardio'],
    movement: 'lunge',
    sets: 3,
    repsKey: 'reps2.12eachSide',
    rest: '30s',
  },
  {
    id: 'bulgarianSplitSquat',
    nameKey: 'ex2.bulgarianSplitSquat',
    descKey: 'ex2.bulgarianSplitSquat.desc',
    muscleGroup: 'legs',
    goals: ['bulk'],
    movement: 'lunge',
    sets: 3,
    repsKey: 'reps2.10eachSide',
    rest: '60s',
  },
  {
    id: 'gobletSquat',
    nameKey: 'ex2.gobletSquat',
    descKey: 'ex2.gobletSquat.desc',
    muscleGroup: 'legs',
    goals: ['bulk', 'fitness'],
    movement: 'squat',
    sets: 4,
    repsKey: 'reps2.12to15',
    rest: '45s',
  },
  {
    id: 'sumoSquat',
    nameKey: 'ex2.sumoSquat',
    descKey: 'ex2.sumoSquat.desc',
    muscleGroup: 'legs',
    goals: ['fitness', 'fatburn'],
    movement: 'squat',
    sets: 3,
    repsKey: 'reps2.15reps',
    rest: '30s',
  },
  {
    id: 'wallSit',
    nameKey: 'ex2.wallSit',
    descKey: 'ex2.wallSit.desc',
    muscleGroup: 'legs',
    goals: ['fitness', 'fatburn'],
    movement: 'squat',
    sets: 3,
    repsKey: 'reps2.30to60s',
    rest: '30s',
  },
  {
    id: 'squatJump',
    nameKey: 'ex2.squatJump',
    descKey: 'ex2.squatJump.desc',
    muscleGroup: 'legs',
    goals: ['fatburn', 'cardio'],
    movement: 'squat',
    sets: 3,
    repsKey: 'reps2.12reps',
    rest: '30s',
  },
  {
    id: 'sideLunge',
    nameKey: 'ex2.sideLunge',
    descKey: 'ex2.sideLunge.desc',
    muscleGroup: 'legs',
    goals: ['fitness', 'fatburn'],
    movement: 'lunge',
    sets: 3,
    repsKey: 'reps2.12eachSide',
    rest: '30s',
  },

  // === CALVES ===
  {
    id: 'calfRaise',
    nameKey: 'ex2.calfRaise',
    descKey: 'ex2.calfRaise.desc',
    muscleGroup: 'calves',
    goals: ['fitness', 'bulk'],
    movement: 'calfRaise',
    sets: 4,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'singleCalfRaise',
    nameKey: 'ex2.singleCalfRaise',
    descKey: 'ex2.singleCalfRaise.desc',
    muscleGroup: 'calves',
    goals: ['bulk', 'fitness'],
    movement: 'calfRaise',
    sets: 3,
    repsKey: 'reps2.12eachSide',
    rest: '30s',
  },
  {
    id: 'seatedCalfRaise',
    nameKey: 'ex2.seatedCalfRaise',
    descKey: 'ex2.seatedCalfRaise.desc',
    muscleGroup: 'calves',
    goals: ['bulk'],
    movement: 'calfRaise',
    sets: 4,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'jumpRope',
    nameKey: 'ex2.jumpRope',
    descKey: 'ex2.jumpRope.desc',
    muscleGroup: 'calves',
    goals: ['fatburn', 'cardio'],
    movement: 'calfRaise',
    sets: 4,
    repsKey: 'reps2.60sWork',
    rest: '30s',
  },
  {
    id: 'boxJump',
    nameKey: 'ex2.boxJump',
    descKey: 'ex2.boxJump.desc',
    muscleGroup: 'calves',
    goals: ['fatburn', 'cardio', 'bulk'],
    movement: 'calfRaise',
    sets: 3,
    repsKey: 'reps2.10to12',
    rest: '45s',
  },
  {
    id: 'tibialisRaise',
    nameKey: 'ex2.tibialisRaise',
    descKey: 'ex2.tibialisRaise.desc',
    muscleGroup: 'calves',
    goals: ['fitness'],
    movement: 'calfRaise',
    sets: 3,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'donkeyCalfRaise',
    nameKey: 'ex2.donkeyCalfRaise',
    descKey: 'ex2.donkeyCalfRaise.desc',
    muscleGroup: 'calves',
    goals: ['bulk', 'fitness'],
    movement: 'calfRaise',
    sets: 4,
    repsKey: 'reps2.15to20',
    rest: '30s',
  },
  {
    id: 'highKnees',
    nameKey: 'ex2.highKnees',
    descKey: 'ex2.highKnees.desc',
    muscleGroup: 'calves',
    goals: ['fatburn', 'cardio'],
    movement: 'calfRaise',
    sets: 4,
    repsKey: 'reps2.40sWork',
    rest: '20s',
  },

  // === CARDIO-FORWARD (cross-muscle) ===
  {
    id: 'burpee',
    nameKey: 'ex2.burpee',
    descKey: 'ex2.burpee.desc',
    muscleGroup: 'legs',
    goals: ['fatburn', 'cardio'],
    movement: 'squat',
    sets: 3,
    repsKey: 'reps2.10to12',
    rest: '45s',
  },
  {
    id: 'jumpingJacks',
    nameKey: 'ex2.jumpingJacks',
    descKey: 'ex2.jumpingJacks.desc',
    muscleGroup: 'legs',
    goals: ['fatburn', 'cardio'],
    movement: 'jumpingJack',
    sets: 4,
    repsKey: 'reps2.40sWork',
    rest: '20s',
  },
];

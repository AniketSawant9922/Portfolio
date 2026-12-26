export const sceneConfig = {
  colors: {
    background: '#0B0D12',
    surface: '#11151E',
    obsidianSoft: '#0F131B',
    amber: '#F59E0B',
    orangeBright: '#F97316',
    orange: '#EA580C',
  },

  scenes: [
    {
      id: 'hero',
      label: 'Hero',
      domIds: ['home'],
      defaultRange: [0.0, 0.15],
    },
    {
      id: 'about',
      label: 'About',
      domIds: ['about'],
      defaultRange: [0.15, 0.3],
    },
    {
      id: 'projects',
      label: 'Projects',
      domIds: ['projects'],
      defaultRange: [0.3, 0.48],
    },
    {
      id: 'skills',
      label: 'Skills',
      domIds: ['skills'],
      defaultRange: [0.48, 0.65],
    },
    {
      id: 'experience',
      label: 'Journey',
      domIds: ['experience', 'education', 'certifications'],
      defaultRange: [0.65, 0.85],
    },
    {
      id: 'contact',
      label: 'Contact',
      domIds: ['contact'],
      defaultRange: [0.85, 1.0],
    },
  ],

  qualityPresets: {
    high: {
      dpr: [1, 1.5],
      cubeClusterCount: 12,
      streakCount: 28,
      skillGridSide: 6,
      globeParticles: 650,
      ambientParticles: 45,
      emissiveIntensity: 0.75,
      canvasOpacity: 0.56,
      allowParallax: true,
    },
    medium: {
      dpr: [1, 1.25],
      cubeClusterCount: 10,
      streakCount: 20,
      skillGridSide: 5,
      globeParticles: 420,
      ambientParticles: 30,
      emissiveIntensity: 0.65,
      canvasOpacity: 0.48,
      allowParallax: true,
    },
    low: {
      dpr: 1,
      cubeClusterCount: 6,
      streakCount: 12,
      skillGridSide: 4,
      globeParticles: 220,
      ambientParticles: 16,
      emissiveIntensity: 0.55,
      canvasOpacity: 0.4,
      allowParallax: false,
    },
    off: {
      dpr: 1,
      enabled: false,
    },
  },
};

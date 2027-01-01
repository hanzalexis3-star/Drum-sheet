import type { SectionType } from '../schema/song';

export const colors = {
  bg: '#0B0C0F', card: '#15171C', line: '#2A2E37', beat: '#4A505C',
  text: '#F4F5F7', dim: '#9AA0AC', accent: '#FFB020',
};

export const sectionColors: Record<SectionType, string> = {
  intro: '#7DD3FC', verse: '#4ADE80', prechorus: '#FACC15', chorus: '#FB7185',
  bridge: '#C084FC', breakdown: '#FB923C', solo: '#F472B6', outro: '#94A3B8',
};

import { brandBaseColors } from './1-colors'

export const neutral = {
  '900': '#1A1A1A',
  '800': '#373737',
  '700': '#4F4F4F',
  '600': '#6A6A6A',
  '500': '#8C8C8C',
  '400': '#B0B0B0',
  '300': '#C8C8C8',
  '200': '#E0E0E0',
  '100': '#F5F5F5',
  '050': '#FCFCFC',
  '010': '#FFFEFC',
} as const

export const sand = {
  '900': '#4A3F37',
  '800': '#6B6055',
  '700': '#8A8075',
  '600': '#A79E94',
  '500': '#C4BFBC',
  '400': '#DED7D1',
  '300': '#EFE8E0',
  '200': brandBaseColors.primary.sand,
  '100': '#FBF7F1',
  '050': '#FEFBF7',
  '010': '#FFFCF8',
} as const

export const white = {
  white: '#FFFFFF',
  white10: '#FFFFFF1A',
  white30: '#FFFFFF4D',
} as const

export const black = {
  black: '#000000',
  black10: '#0000001A',
  black30: '#0000004D',
} as const


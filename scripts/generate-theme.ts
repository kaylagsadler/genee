/**
 * Theme generator: reads design tokens and writes theme-generated.css
 * Run: npm run generate-theme
 */
import * as fs from 'fs'
import * as path from 'path'
import { fileURLToPath } from 'url'
import { brandBaseColors } from '../app/design-system/tokens/1-colors'
import { neutral, sand, white, black } from '../app/design-system/tokens/2-schemes'
import { fontFamily, fontWeight, fontSize, lineHeight, typeStyles, responsiveFontSizeOverrides } from '../app/design-system/tokens/3-typography'
import { radius, responsiveRadiusOverrides } from '../app/design-system/tokens/4-radius'
import { breakpoints } from '../app/design-system/tokens/5-breakpoints'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outPath = path.resolve(__dirname, '../app/design-system/tokens/theme-generated.css')

function toCssVarName(prefix: string, key: string): string {
  const name = key
    .replace('.', '-') // ensure numeric keys like 3.5 become 3-5 for valid CSS vars
    .replace(/([A-Z])/g, '-$1')
    .toLowerCase()
    .replace(/^-/, '')
  return `--${prefix}-${name}`.replace(/--+/g, '--')
}

function emitVars(
  prefix: string,
  obj: Record<string, string>,
  aliases: Record<string, string> = {},
  order: string[] = []
): string {
  const entries = Object.entries(obj)
  const sortedEntries =
    order.length > 0
      ? [...entries].sort(
          ([leftKey], [rightKey]) =>
            order.indexOf(leftKey) - order.indexOf(rightKey) ||
            leftKey.localeCompare(rightKey)
        )
      : entries

  return sortedEntries
    .map(([key, value]) => {
      const cssValue = aliases[key] ?? value
      return `  ${toCssVarName(prefix, key)}: ${cssValue};`
    })
    .join('\n')
}

function emitSingleVar(name: string, value: string): string {
  return `  --${name}: ${value};`
}

const scaleOrder = ['900', '800', '700', '600', '500', '400', '300', '200', '100', '050', '010']

function emitTypeStyles(
  prefix: string,
  styles: Record<
    string,
    {
      fontFamily: string
      fontSize: string
      fontWeight: number
      lineHeight: number
      letterSpacing?: string
    }
  >
): string {
  return Object.entries(styles)
    .map(([name, style]) => {
      const base = toCssVarName(prefix, name) // e.g. --type-display-d1
      const lines = [
        `  ${base}-font-family: ${style.fontFamily};`,
        `  ${base}-font-size: ${style.fontSize};`,
        `  ${base}-font-weight: ${style.fontWeight};`,
        `  ${base}-line-height: ${style.lineHeight};`,
      ]
      if (style.letterSpacing) {
        lines.push(`  ${base}-letter-spacing: ${style.letterSpacing};`)
      }
      return lines.join('\n')
    })
    .join('\n')
}

const themeVars = [
  `  /* Brand base – primary */`,
  emitVars('color-brand-primary', brandBaseColors.primary as unknown as Record<string, string>),
  '',
  `  /* Brand base – secondary */`,
  emitVars('color-brand-secondary', brandBaseColors.secondary as unknown as Record<string, string>),
  '',
  `  /* Brand base – alpha */`,
  emitVars('color-brand-alpha', brandBaseColors.alpha as unknown as Record<string, string>),
  '',
  `  /* Neutral scale */`,
  emitVars('color-neutral', neutral as Record<string, string>, {}, scaleOrder),
  '',
  `  /* Sand scale */`,
  emitVars('color-sand', sand as Record<string, string>, {}, scaleOrder),
  '',
  `  /* White */`,
  emitVars('color', white as unknown as Record<string, string>),
  '',
  `  /* Black */`,
  emitVars('color', black as unknown as Record<string, string>),
  '',
  `  /* Typography base tokens */`,
  emitVars('font-family', fontFamily as Record<string, string>),
  emitVars(
    'font-weight',
    Object.fromEntries(
      Object.entries(fontWeight).map(([key, value]) => [key, String(value)])
    ) as Record<string, string>
  ),
  emitVars('font-size', fontSize as Record<string, string>),
  emitVars(
    'line-height',
    Object.fromEntries(
      Object.entries(lineHeight).map(([key, value]) => [key, String(value)])
    ) as Record<string, string>
  ),
  '',
  `  /* Radius scale */`,
  emitVars('radius', radius as Record<string, string>),
  '',
  `  /* Typography styles */`,
  emitTypeStyles('type', typeStyles),
]
  .filter(Boolean)
  .join('\n')

function emitTypeUtilityClasses(
  styles: Record<
    string,
    {
      fontFamily: string
      fontSize: string
      fontWeight: number
      lineHeight: number
      letterSpacing?: string
    }
  >
): string {
  return Object.keys(styles)
    .map((name) => {
      const className = `.font-${name}` // e.g. .font-display-d1
      const baseVar = `--type-${name}`
      const lines = [
        `${className} {`,
        `  font-family: var(${baseVar}-font-family);`,
        `  font-size: var(${baseVar}-font-size);`,
        `  font-weight: var(${baseVar}-font-weight);`,
        `  line-height: var(${baseVar}-line-height);`,
      ]
      if (styles[name].letterSpacing) {
        lines.push(`  letter-spacing: var(${baseVar}-letter-spacing);`)
      }
      lines.push(`}`)
      return lines.join('\n')
    })
    .join('\n\n')
}

function emitResponsiveOverrides(bp: 'tablet' | 'mobile'): string {
  const lines: string[] = []

  for (const [name, overrides] of Object.entries(responsiveFontSizeOverrides)) {
    const value = overrides[bp]
    if (!value) continue
    lines.push(`    ${toCssVarName('font-size', name)}: ${value};`)
  }

  for (const [name, overrides] of Object.entries(responsiveRadiusOverrides)) {
    const value = overrides[bp]
    if (!value) continue
    lines.push(`    ${toCssVarName('radius', name)}: ${value};`)
  }

  return lines.join('\n')
}

const tabletOverrides = emitResponsiveOverrides('tablet')
const mobileOverrides = emitResponsiveOverrides('mobile')

const css = `/* Generated from design tokens - DO NOT EDIT BY HAND; run npm run generate-theme */

@theme inline {
${themeVars}
}

:root {
${themeVars}
}

/* Tablet overrides (max-width: ${breakpoints.tablet}) */
@media (max-width: ${breakpoints.tablet}) {
  :root {
${tabletOverrides}
  }
}

/* Mobile overrides (max-width: ${breakpoints.mobile}) */
@media (max-width: ${breakpoints.mobile}) {
  :root {
${mobileOverrides}
  }
}

/* Typography utility classes */
${emitTypeUtilityClasses(typeStyles)}
`

fs.writeFileSync(outPath, css, 'utf8')
console.log('Wrote', outPath)

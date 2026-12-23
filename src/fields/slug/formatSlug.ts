import type { FieldHook } from 'payload'
import { transliterate } from '@/utilities/transliterate'

// Transliterate first: the ASCII-only cleanup below would otherwise drop every Cyrillic letter.
export const formatSlug = (val: string): string =>
  transliterate(val)
    .replace(/ /g, '-')
    .replace(/[^\w-]+/g, '')
    .toLowerCase()

export const formatSlugHook =
  (fallback: string): FieldHook =>
  ({ data, operation, value }) => {
    if (typeof value === 'string') {
      return formatSlug(value)
    }

    if (operation === 'create' || !data?.slug) {
      const fallbackData = data?.[fallback] || data?.[fallback]

      if (fallbackData && typeof fallbackData === 'string') {
        return formatSlug(fallbackData)
      }
    }

    return value
  }

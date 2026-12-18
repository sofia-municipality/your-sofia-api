import { transliterate } from '../transliterate'

describe('transliterate', () => {
  it('maps the Bulgarian alphabet using the official streamlined system', () => {
    expect(transliterate('АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЬЮЯ')).toBe(
      'ABVGDEZhZIYKLMNOPRSTUFHTsChShShtAYYuYa'
    )
    expect(transliterate('абвгдежзийклмнопрстуфхцчшщъьюя')).toBe(
      'abvgdezhziyklmnoprstufhtschshshtayyuya'
    )
  })

  it('transliterates street names', () => {
    expect(transliterate('Цар Симеон')).toBe('Tsar Simeon')
    expect(transliterate('Опълченска')).toBe('Opalchenska')
    expect(transliterate('Жолио-Кюри')).toBe('Zholio-Kyuri')
  })

  it('leaves digits, punctuation and Latin characters unchanged', () => {
    expect(transliterate('бл. 12-А, Sofia №3')).toBe('bl. 12-A, Sofia №3')
    expect(transliterate('')).toBe('')
  })
})

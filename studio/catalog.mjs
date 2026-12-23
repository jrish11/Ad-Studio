const study = [
  [0, 'Hook'],
  [2.5, 'Reel'],
  [5.47, 'Notes'],
  [7.67, 'Tools'],
  [11.27, 'Lesson'],
]
const lesson = (script, subject) => ({
  script,
  subject,
  poster: 17,
  scenes: [...study, [22.72, 'Logo']],
})
const draw = (script) => ({ script, poster: 13.8, scenes: [...study, [15.28, 'Logo']] })
export const projects = {
  'After-Hours': {
    script: 'midnight',
    poster: 2.22,
    scenes: [
      [0, 'Night ride'],
      [3.13, 'Problem'],
      [5.25, 'Ask'],
      [7.42, 'Speed'],
      [12.52, 'Energy'],
      [16.37, 'Replay'],
      [19.1, 'Logo'],
      [21.8, 'Credit'],
    ],
  },
  Legacy: {
    script: 'legacy',
    poster: 7.3,
    scenes: [
      [0, 'Hook'],
      [1.425, 'Upload'],
      [3.542, 'Explain'],
      [8.484, 'Quiz'],
      [11.307, 'Logo'],
    ],
  },
  'Draws-With-You': draw('bounce'),
  'Draws-With-You-Vertical': draw('drawsV'),
  'Calculus-BC': lesson('bc'),
  'AP-Physics': lesson('ap', 0),
  'AP-Chemistry': lesson('ap', 1),
  'AP-Statistics': lesson('ap', 2),
}
export function fields(name) {
  if (name === 'After-Hours')
    return [
      ['Headline', 'Test tomorrow.', 2.22],
      ['Second line', 'Still stuck?', 2.22],
      ['Tagline', 'Your AI tutor, after hours.', 20.6],
    ]
  const end = projects[name].scenes.at(-1)[0] + 1.65
  const cta = ['End card', 'Coming soon', end]
  if (name === 'Legacy')
    return [['Opening word', 'Test', 1.02], ['Second line', 'tomorrow?', 1.02], cta]
  if (name.endsWith('Vertical'))
    return [['Notes, line 1', 'Drop in', 7.4], ['Notes, line 2', 'your notes.', 7.4], cta]
  return [['Notes prompt', 'Drop in your notes.', 7.4], cta]
}
export function options(cuts, { name, copy = [], jr = true, sound = name }) {
  if (typeof name !== 'string' || !Object.hasOwn(projects, name) || !Object.hasOwn(cuts, name))
    throw Error('Unknown template')
  if (
    !Array.isArray(copy) ||
    typeof jr !== 'boolean' ||
    typeof sound !== 'string' ||
    (sound !== 'silent' && !Object.hasOwn(cuts, sound))
  )
    throw Error('Invalid settings')
  const text = fields(name).map(([, value], i) => {
    const str = copy[i] ?? value
    if (typeof str !== 'string' || str.length > value.length + 3 || /[\x00-\x1f]/.test(str))
      throw Error('Check copy length')
    return str
  })
  const [duration, width, height] = cuts[name],
    project = projects[name]
  const trim = name === 'After-Hours' && !jr
  return {
    ...project,
    name,
    width,
    height,
    jr,
    copy: text,
    sound,
    track: sound === 'silent' ? 'audio/' + name + '.mp3' : 'mixes/' + sound + '.mp3',
    frames: Math.round(60 * (trim ? 21.8 : duration)),
    scenes: trim ? project.scenes.slice(0, -1) : project.scenes,
  }
}

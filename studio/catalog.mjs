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
  'Stuart-Overload': {
    script: 'stuart',
    poster: 3.22,
    credit: 17.45,
    scenes: [
      [0, 'Pileup'],
      [5.57, 'Reveal'],
      [6.76, 'Dispatch'],
      [8.83, 'Calls'],
      [10.96, 'Billing'],
      [13.08, 'Approve'],
      [15.15, 'Logo'],
      [17.45, 'Credit'],
    ],
  },
  'Stuart-After-Hours': {
    script: 'stuart',
    poster: 2.58,
    credit: 21.8,
    scenes: [
      [0, 'Ring'],
      [4.44, 'Answer'],
      [6.46, 'Schedule'],
      [8.99, 'Confirm'],
      [12.52, 'Slack'],
      [16.39, 'Morning'],
      [19.12, 'Logo'],
      [21.8, 'Credit'],
    ],
  },
  'Stuart-Double-Booked': {
    script: 'dispatch',
    poster: 2.1,
    scenes: [
      [0, 'Conflict'],
      [2.684, 'Hook'],
      [4.026, 'Meet'],
      [6.71, 'Slack'],
      [9.394, 'Plan'],
      [13.42, 'Approve'],
      [16.104, 'Rental'],
      [18.788, 'Roles'],
      [21.472, 'Logo'],
    ],
  },

  'After-Hours': {
    script: 'midnight',
    credit: 21.8,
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
  if (name === 'Stuart-Overload')
    return [
      ['Headline', 'You run the business.', 1.26],
      ['Question', 'Or does it run you?', 1.26],
      ['Tagline', 'AI operations for home services', 16.47],
    ]
  if (name === 'Stuart-After-Hours')
    return [
      ['Headline', 'Your crew', 2.56],
      ['Second line', 'is off.', 2.56],
      ['Tagline', 'AI operations for home services', 20.6],
    ]
  if (name === 'Stuart-Double-Booked')
    return [
      ['Headline', 'Two jobs.', 1.85],
      ['Second line', 'One lift.', 1.85],
      ['Problem', 'Double-booked.', 3.46],
    ]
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
  const text = fields(name).map(([, value, , limit], i) => {
    const str = copy[i] ?? value
    if (
      typeof str !== 'string' ||
      str.length > (limit ?? value.length + 3) ||
      /[\x00-\x1f]/.test(str)
    )
      throw Error('Check copy length')
    return str
  })
  const [duration, width, height] = cuts[name],
    project = projects[name]
  const trim = project.credit && !jr
  return {
    ...project,
    name,
    width,
    height,
    jr,
    copy: text,
    sound,
    track: sound === 'silent' ? 'audio/' + name + '.mp3' : 'mixes/' + sound + '.mp3',
    frames: Math.round(60 * (trim ? project.credit : duration)),
    scenes: trim ? project.scenes.slice(0, -1) : project.scenes,
  }
}

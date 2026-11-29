import type { Messages } from '../messages'

const en: Messages = {
  pageTitle: 'Arcturus · Your Life in Weeks with CharaChorder',
  pageDescription:
    "A Your-Life-in-Weeks style chart that highlights how many weeks of your life you've spent typing with a CharaChorder.",
  subtitle: "Your life in weeks — with the weeks you've spent chording on a CharaChorder highlighted.",
  print: 'Print',
  startOver: 'Start over',
  sourceOnGitHub: 'Source on GitHub',
  language: 'Language',
  form: {
    birthday: 'Your birthday',
    charaStart: 'Date you started using CharaChorder',
    charaFull: 'Date you fully switched to CharaChorder',
    optional: '(optional)',
    submit: 'Draw my weeks',
  },
  stats: {
    weeksLived: 'Weeks lived',
    lifeElapsed: 'Life elapsed (of 90 years)',
    weeksWithChara: 'Weeks with CharaChorder',
    shareWithChara: 'Share of life so far with CharaChorder',
    weeksFullySwitched: 'Weeks fully switched',
    shareFullySwitched: 'Share of life so far fully switched',
    shareOfUseFullySwitched: "Share of CharaChorder use that's full-switch",
  },
  legend: {
    preChara: 'Before CharaChorder',
    charaPartial: 'Using CharaChorder',
    charaFull: 'Fully switched to CharaChorder',
    future: 'Future',
  },
  errors: {
    birthdayRequired: 'Enter your birthday.',
    birthdayFuture: 'Birthday cannot be in the future.',
    startRequired: 'Enter the date you started using CharaChorder.',
    dateFuture: 'This date cannot be in the future.',
    startBeforeBirthday: 'Cannot be before your birthday.',
    fullInvalid: 'Invalid date.',
    fullBeforeStart: 'Cannot be before the CharaChorder start date.',
  },
}

export default en

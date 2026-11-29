import type { Messages } from '../messages'

const ja: Messages = {
  pageTitle: 'Arcturus · CharaChorder と過ごした人生の週',
  pageDescription: '人生を週ごとのマスで表し、そのうち何週を CharaChorder でのタイピングに費やしたかを示します。',
  subtitle: 'あなたの人生を週で表し、CharaChorder でコード入力をしてきた週を強調表示します。',
  print: '印刷',
  startOver: '最初からやり直す',
  sourceOnGitHub: 'GitHub のソースコード',
  language: '言語',
  form: {
    birthday: 'あなたの誕生日',
    charaStart: 'CharaChorder を使い始めた日',
    charaFull: 'CharaChorder に完全に移行した日',
    optional: '（任意）',
    submit: '私の週を描く',
  },
  stats: {
    weeksLived: '過ごした週数',
    lifeElapsed: '人生の経過割合（90 年のうち）',
    weeksWithChara: 'CharaChorder を使っている週数',
    shareWithChara: 'これまでの人生のうち CharaChorder を使っている割合',
    weeksFullySwitched: '完全に移行した週数',
    shareFullySwitched: 'これまでの人生のうち完全に移行した割合',
    shareOfUseFullySwitched: 'CharaChorder の使用期間のうち、完全に移行した割合',
  },
  legend: {
    preChara: 'CharaChorder を使う前',
    charaPartial: 'CharaChorder を使用中',
    charaFull: 'CharaChorder に完全移行',
    future: '未来',
  },
  errors: {
    birthdayRequired: '誕生日を入力してください。',
    birthdayFuture: '誕生日に未来の日付は指定できません。',
    startRequired: 'CharaChorder を使い始めた日を入力してください。',
    dateFuture: 'この日付に未来の日付は指定できません。',
    startBeforeBirthday: '誕生日より前の日付は指定できません。',
    fullInvalid: '無効な日付です。',
    fullBeforeStart: 'CharaChorder を使い始めた日より前の日付は指定できません。',
  },
}

export default ja

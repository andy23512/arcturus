import type { Messages } from '../messages'

const zhTW: Messages = {
  pageTitle: 'Arcturus · 與 CharaChorder 一起走過的人生週數',
  pageDescription: '用「人生週數圖」的方式，標出你的人生中有多少週是和 CharaChorder 一起打字度過的。',
  subtitle: '你的人生週數圖，並標出使用 CharaChorder 和弦輸入的那些週。',
  print: '列印',
  startOver: '重新開始',
  sourceOnGitHub: 'GitHub 原始碼',
  language: '語言',
  form: {
    birthday: '你的生日',
    charaStart: '開始使用 CharaChorder 的日期',
    charaFull: '完全切換到 CharaChorder 的日期',
    optional: '（選填）',
    submit: '畫出我的週數',
  },
  stats: {
    weeksLived: '已度過的週數',
    lifeElapsed: '已走過的人生比例（以 90 年計）',
    weeksWithChara: '使用 CharaChorder 的週數',
    shareWithChara: '到目前為止，使用 CharaChorder 的人生比例',
    weeksFullySwitched: '完全切換的週數',
    shareFullySwitched: '到目前為止，完全切換的人生比例',
    shareOfUseFullySwitched: '使用 CharaChorder 的期間中，完全切換所占的比例',
  },
  legend: {
    preChara: '使用 CharaChorder 之前',
    charaPartial: '使用 CharaChorder 中',
    charaFull: '完全切換到 CharaChorder',
    future: '未來',
  },
  errors: {
    birthdayRequired: '請輸入你的生日。',
    birthdayFuture: '生日不能是未來的日期。',
    startRequired: '請輸入你開始使用 CharaChorder 的日期。',
    dateFuture: '這個日期不能是未來的日期。',
    startBeforeBirthday: '不能早於你的生日。',
    fullInvalid: '日期無效。',
    fullBeforeStart: '不能早於開始使用 CharaChorder 的日期。',
  },
}

export default zhTW

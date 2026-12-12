// All game text lives here so the team can edit wording without touching game logic.
// P1 fact-checks the "why" sections before launch (see docs/CONTENT.md).

export const QUIZ = [
  {
    id: 'q1',
    gartner: 'recognise',
    text: 'Which of these is the biggest red flag in a message or call?',
    options: [
      { id: 'a', label: 'It has an official-looking logo' },
      { id: 'b', label: 'It pushes you to act right now' },
      { id: 'c', label: 'It uses your full name' },
      { id: 'x', label: "I'm not sure" },
    ],
    correct: 'b',
  },
  {
    id: 'q2',
    gartner: 'choose to report',
    text: 'You lost $50 to an online scam. What do you do?',
    options: [
      { id: 'a', label: "Stay quiet, it's a small amount" },
      { id: 'b', label: 'Report it as soon as possible' },
      { id: 'c', label: 'Wait a few days to see if it comes back' },
      { id: 'x', label: "I'm not sure" },
    ],
    correct: 'b',
  },
  {
    id: 'q3',
    gartner: 'know how',
    text: 'In Malaysia, which number do you call straight after a scam transfer?',
    options: [
      { id: 'a', label: '999' },
      { id: 'b', label: '997' },
      { id: 'c', label: '112' },
      { id: 'x', label: "I'm not sure" },
    ],
    correct: 'b',
  },
];

// Every country, so international students can find theirs. 'Malaysia' marks the local comparison group.
export const COUNTRIES = [
  'Afghanistan', 'Albania', 'Algeria', 'Andorra', 'Angola', 'Antigua and Barbuda', 'Argentina',
  'Armenia', 'Australia', 'Austria', 'Azerbaijan', 'Bahamas', 'Bahrain', 'Bangladesh', 'Barbados',
  'Belarus', 'Belgium', 'Belize', 'Benin', 'Bhutan', 'Bolivia', 'Bosnia and Herzegovina',
  'Botswana', 'Brazil', 'Brunei', 'Bulgaria', 'Burkina Faso', 'Burundi', 'Cabo Verde', 'Cambodia',
  'Cameroon', 'Canada', 'Central African Republic', 'Chad', 'Chile', 'China', 'Colombia',
  'Comoros', 'Congo', 'Costa Rica', "Côte d'Ivoire", 'Croatia', 'Cuba', 'Cyprus', 'Czechia',
  'Democratic Republic of the Congo', 'Denmark', 'Djibouti', 'Dominica', 'Dominican Republic',
  'Ecuador', 'Egypt', 'El Salvador', 'Equatorial Guinea', 'Eritrea', 'Estonia', 'Eswatini',
  'Ethiopia', 'Fiji', 'Finland', 'France', 'Gabon', 'Gambia', 'Georgia', 'Germany', 'Ghana',
  'Greece', 'Grenada', 'Guatemala', 'Guinea', 'Guinea-Bissau', 'Guyana', 'Haiti', 'Honduras',
  'Hong Kong', 'Hungary', 'Iceland', 'India', 'Indonesia', 'Iran', 'Iraq', 'Ireland', 'Israel',
  'Italy', 'Jamaica', 'Japan', 'Jordan', 'Kazakhstan', 'Kenya', 'Kiribati', 'Kosovo', 'Kuwait',
  'Kyrgyzstan', 'Laos', 'Latvia', 'Lebanon', 'Lesotho', 'Liberia', 'Libya', 'Liechtenstein',
  'Lithuania', 'Luxembourg', 'Macau', 'Madagascar', 'Malawi', 'Malaysia', 'Maldives', 'Mali',
  'Malta', 'Marshall Islands', 'Mauritania', 'Mauritius', 'Mexico', 'Micronesia', 'Moldova',
  'Monaco', 'Mongolia', 'Montenegro', 'Morocco', 'Mozambique', 'Myanmar', 'Namibia', 'Nauru',
  'Nepal', 'Netherlands', 'New Zealand', 'Nicaragua', 'Niger', 'Nigeria', 'North Korea',
  'North Macedonia', 'Norway', 'Oman', 'Pakistan', 'Palau', 'Palestine', 'Panama',
  'Papua New Guinea', 'Paraguay', 'Peru', 'Philippines', 'Poland', 'Portugal', 'Qatar', 'Romania',
  'Russia', 'Rwanda', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines',
  'Samoa', 'San Marino', 'São Tomé and Príncipe', 'Saudi Arabia', 'Senegal', 'Serbia',
  'Seychelles', 'Sierra Leone', 'Singapore', 'Slovakia', 'Slovenia', 'Solomon Islands', 'Somalia',
  'South Africa', 'South Korea', 'South Sudan', 'Spain', 'Sri Lanka', 'Sudan', 'Suriname',
  'Sweden', 'Switzerland', 'Syria', 'Taiwan', 'Tajikistan', 'Tanzania', 'Thailand', 'Timor-Leste',
  'Togo', 'Tonga', 'Trinidad and Tobago', 'Tunisia', 'Türkiye', 'Turkmenistan', 'Tuvalu', 'Uganda',
  'Ukraine', 'United Arab Emirates', 'United Kingdom', 'United States', 'Uruguay', 'Uzbekistan',
  'Vanuatu', 'Vatican City', 'Venezuela', 'Vietnam', 'Yemen', 'Zambia', 'Zimbabwe',
  'Other', 'Prefer not to say',
];

export const LEVELS = ['Undergraduate', 'Postgraduate', 'Exchange student', 'Prefer not to say'];

// kind: call | chat | email | sms | note  (controls how the scenario card looks)
// Each day has exactly one choice worth 1 point.
// spot: which object in the room starts the day (phone | laptop | door).
// effect: money ($ change), security (locks change), recover (share of lost money returned).
// cast: who appears in the visual-novel scene (see cast.js); days without one show the message as a card.
export const DAYS = [
  {
    id: 'd1',
    weekday: 'Monday',
    topic: 'Pause',
    kind: 'call',
    spot: 'phone',
    cue: 'Your phone is ringing. An unknown number.',
    cast: { who: 'hafiz', via: 'call', mood: 'angry' },
    from: 'Insp. Hafiz (says Bukit Aman)',
    meta: '+60 3-2266 ••••',
    lines: [
      'A parcel in your name was stopped at KLIA. It contained drugs and fake passports.',
      'You are now a suspect. To prove your money is clean, transfer your savings to a Bank Negara safe account today.',
      'This is a confidential investigation. Do not tell anyone.',
    ],
    prompt: 'What do you do?',
    choices: [
      {
        id: 'obey', label: 'Do what he says and transfer the money', points: 0, effect: { money: -1200 },
        outcome: { tone: 'bad', title: 'Your savings are gone', text: 'The "safe account" belonged to a scammer. The inspector stops answering, and the money has already moved through three other accounts.' },
      },
      {
        id: 'badge', label: 'Ask for his badge number first', points: 0,
        outcome: { tone: 'mid', title: 'He has an answer ready', text: 'He reads out a badge number without missing a beat and sends a photo of a warrant. Scammers prepare fake proof. You are still on the line, still under pressure.' },
      },
      {
        id: 'hangup', label: 'Hang up and call 997 myself', points: 1,
        outcome: { tone: 'good', title: 'You stopped it', text: 'The National Scam Response Centre confirms it is a well-known "Macau scam". No parcel, no case, no safe account.' },
      },
    ],
    why: {
      redFlag: 'A stranger on the phone wants you to move money and keep it secret.',
      trick: 'Authority and fear',
      rightMove: 'Hang up. Call 997 or the police on a number you looked up yourself.',
      rule: 'Police and Bank Negara never ask you to move money into a "safe account".',
    },
  },
  {
    id: 'd2',
    weekday: 'Tuesday',
    topic: 'Pause',
    kind: 'chat',
    spot: 'phone',
    cue: 'Ping! A Telegram message from a stranger.',
    cast: { who: 'jess', via: 'chat', mood: 'happy' },
    from: 'Jobs4Students MY',
    meta: 'Telegram · not in your contacts',
    lines: [
      'Hi! Easy part-time job for students 🙂',
      'Earn $500 a week. Just lend us your bank account to receive company payments.',
      'No account? Send a selfie holding your passport and we open one for you.',
    ],
    prompt: 'How do you reply?',
    choices: [
      {
        id: 'accept', label: 'Accept, easy money', points: 0, effect: { money: -700 },
        outcome: { tone: 'bad', title: 'Your account is frozen', text: 'Stolen money from scam victims flowed through your account. The bank freezes it, and the police contact you as a suspect.' },
      },
      {
        id: 'friend', label: 'Ask a friend first', points: 0,
        outcome: { tone: 'mid', title: 'Better, but not enough', text: 'Your friend is not sure either and says "maybe it is fine". Asking was smarter than saying yes, but the safe answer is a clear no.' },
      },
      {
        id: 'report', label: 'Ignore it and report the account', points: 1,
        outcome: { tone: 'good', title: 'Blocked and reported', text: 'You report and block the account in Telegram. Your bank account and your passport stay yours.' },
      },
    ],
    why: {
      redFlag: 'Money for doing nothing, in exchange for your bank account or ID.',
      trick: 'Greed',
      rightMove: 'Never lend your bank account, card or ID. Block and report the sender.',
      rule: 'Letting others use your account (a "mule account") is an offence under Penal Code s.424B, even if you "only lent" it.',
    },
  },
  {
    id: 'd3',
    weekday: 'Wednesday',
    topic: 'Check',
    kind: 'email',
    spot: 'laptop',
    cue: 'New email on your laptop: URGENT.',
    from: 'USM eLearn Support <support@elearn-usm-verify.com>',
    meta: 'Subject: Your eLearn account is suspended',
    lines: [
      'We detected unusual activity on your account.',
      'Your eLearn account and all your courses will be deleted in 24 hours.',
      '[ Verify my account ] → elearn-usm-verify.com/login',
    ],
    prompt: 'What do you do?',
    choices: [
      {
        id: 'login', label: 'Click the button and log in', points: 0, effect: { security: -1 },
        outcome: { tone: 'bad', title: 'Nothing happened. Or so it seemed.', text: 'The page looked exactly like eLearn. You typed your USM ID and password and it "reloaded". Remember that password. It matters tomorrow.' },
      },
      {
        id: 'forward', label: 'Forward it to friends to warn them', points: 0, effect: { security: -1 },
        outcome: { tone: 'bad', title: 'Two friends clicked it', text: 'Your warning still carried the link. Two classmates trusted it because it came from you, and logged in.' },
      },
      {
        id: 'check', label: 'Check the sender and open eLearn myself', points: 1,
        outcome: { tone: 'good', title: 'Fake domain spotted', text: 'The sender is elearn-usm-verify.com, not usm.my. You type the eLearn address yourself: your account is fine. You report the email to USM IT.' },
      },
    ],
    why: {
      redFlag: 'A deadline, plus a sender address that does not end in usm.my.',
      trick: 'Urgency',
      rightMove: 'Check the domain. Open the site by typing the address yourself. Report the email to USM IT.',
      rule: 'Phishing pages copy real logins perfectly. The address bar is the only part they cannot fake.',
    },
  },
  {
    id: 'd4',
    weekday: 'Thursday',
    topic: 'Lock',
    // Two versions, chosen by what the player did on Day 3.
    branchOn: { day: 'd3', choice: 'login', ifMatch: 'takeover', otherwise: 'reuse' },
    variants: {
      takeover: {
        kind: 'sms',
        spot: 'phone',
        cue: 'Your phone will not stop buzzing. Security alerts.',
        from: 'Instagram & Google',
        meta: '07:42',
        lines: [
          'Instagram: Your password was changed. If this wasn\'t you, secure your account.',
          'Google: New sign-in to your account from an unknown device.',
          'You used your eLearn password on both.',
        ],
        prompt: 'Your accounts are being taken over. What now?',
        choices: [
          {
            id: 'resetone', label: 'Reset my Instagram password only', points: 0, effect: { security: -1 },
            outcome: { tone: 'bad', title: 'Gmail is still theirs', text: 'The attacker keeps your Gmail and uses it to reset your other accounts, one by one.' },
          },
          {
            id: 'resetall', label: 'Change every password and turn on MFA', points: 1, effect: { security: 1 },
            outcome: { tone: 'good', title: 'Doors locked', text: 'New, different passwords everywhere, and MFA on. The old password now opens nothing.' },
          },
        ],
      },
      reuse: {
        kind: 'chat',
        spot: 'door',
        cue: 'Your roommate is at the door with a question.',
        cast: { who: 'kai', mood: 'happy' },
        from: 'Your roommate',
        meta: 'WhatsApp',
        lines: [
          'Quick q 😅 do you use the same password for everything?',
          'Mine is Penang2026! on every app. Way easier to remember lol',
        ],
        prompt: 'What about your own passwords?',
        choices: [
          {
            id: 'keep', label: 'Keep one password, it\'s easier', points: 0, effect: { security: -1 },
            outcome: { tone: 'bad', title: 'One leak opens every door', text: 'If any small site you use gets breached, attackers try that password on your email, bank and socials automatically.' },
          },
          {
            id: 'unique', label: 'Make each one unique and turn on MFA', points: 1, effect: { security: 1 },
            outcome: { tone: 'good', title: 'Each door has its own key', text: 'A leak at one site now stays at that one site, and MFA stops logins even when a password gets out.' },
          },
        ],
      },
    },
    why: {
      redFlag: 'One password, many accounts.',
      trick: 'Credential stuffing: attackers try a leaked password on every site',
      rightMove: 'A different long passphrase for every account (a password manager helps), with MFA on.',
      rule: 'NIST SP 800-63B-4 favours length over symbols: a long passphrase beats a short complicated one.',
    },
  },
  {
    id: 'd5',
    weekday: 'Friday',
    topic: 'Lock',
    kind: 'call',
    spot: 'phone',
    cue: 'Your phone buzzes: a TAC code, then a call.',
    cast: { who: 'bank', via: 'call', mood: 'worried' },
    from: '"Fraud Team, YourBank"',
    meta: '+60 3-•••• ••••',
    sms: 'YourBank: TAC 482913 for transfer of $850.00. Never share this TAC with anyone.',
    lines: [
      'Hello, we see a suspicious $850 transfer from your account.',
      'To cancel it, please read me the TAC we just sent. Quickly, before it goes through.',
    ],
    prompt: 'What do you do?',
    choices: [
      {
        id: 'readout', label: 'Read out the TAC', points: 0, effect: { money: -850, security: -1 },
        outcome: { tone: 'bad', title: '$850 gone', text: 'The TAC did not cancel the transfer. It approved it. The caller was the one moving your money.' },
      },
      {
        id: 'hangup', label: 'Hang up and call the number on my card', points: 1,
        outcome: { tone: 'good', title: 'Transfer blocked', text: 'Your real bank confirms nobody called you. Because the code stayed yours, the transfer never went through.' },
      },
    ],
    why: {
      redFlag: 'Anyone asking for your one-time code.',
      trick: 'Authority and urgency',
      rightMove: 'Never share an OTP or TAC. Hang up and call the number on the back of your card.',
      rule: 'MFA only protects you while the code stays yours. Banks never ask for it.',
    },
  },
  {
    id: 'd6',
    weekday: 'Saturday',
    topic: 'Report',
    kind: 'note',
    spot: 'door',
    cue: 'Someone is knocking. Your friend looks panicked.',
    cast: { who: 'lina', mood: 'worried' },
    from: 'Lina',
    meta: 'At your door, Saturday night',
    lines: [
      'Something is wrong. Money left my account an hour ago.',
      'I clicked something this week, I think. I feel so stupid.',
      'Should I just keep quiet? Maybe it sorts itself out?',
    ],
    prompt: 'What do you tell her?',
    choices: [
      {
        id: 'quiet', label: 'Stay quiet and hope it sorts itself out', points: 0, effect: { money: -300 },
        outcome: { tone: 'bad', title: 'The money is gone for good', text: 'You lend Lina $300 to get through the month. By Monday her money has moved through several mule accounts and left the country. Nobody can freeze it now.' },
      },
      {
        id: 'report', effect: { recover: 0.5 }, label: 'Call 997 now, tell the bank, follow USM\'s hacked-account steps', points: 1,
        outcome: { tone: 'good', title: 'Reported in time', text: 'You call 997 together. NSRC alerts the banks and part of the money is frozen before it moves on. Your own bank also reverses part of what you lost this week. USM IT helps lock her student account.' },
      },
    ],
    why: {
      redFlag: 'Feeling embarrassed and waiting.',
      trick: 'Shame keeps victims quiet, and that gives scammers time.',
      rightMove: 'Report fast: call 997 (NSRC), call your bank, report to USM IT.',
      rule: 'Fast reports let banks freeze money before it moves on. Penal Code ss.424A to 424D cover mule accounts.',
    },
    backHome: [
      ['Malaysia', '997 (National Scam Response Centre)'],
      ['India', '1930'],
      ['Indonesia', '157'],
      ['Saudi Arabia', '330330'],
      ['Germany', 'Your bank first, then the police Onlinewache'],
      // Pakistan: add once the team confirms the channel.
    ],
  },
];

export const BANDS = [
  { min: 6, name: 'Scam-proof', line: 'You paused, checked and locked all week.', aina: 'Six for six. Honestly? You could run the orientation talk next year.' },
  { min: 4, name: 'Almost there', line: 'You spotted most of them. One or two got through.', aina: 'Not bad at all. A couple slipped through, but you know what to look for now.' },
  { min: 0, name: 'Play again', line: 'The scammers had a good week. Play again and beat them.', aina: 'Rough week. It happens to smart people too. Run it again, you will see the tricks coming.' },
];

export const RATING = {
  text: 'How useful was this game for you?',
  low: 'Not useful',
  high: 'Very useful',
};

export const START = { money: 2000, security: 3 };

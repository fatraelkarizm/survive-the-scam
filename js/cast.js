// Visual-novel cast. Every portrait is drawn as SVG from a few parameters,
// so there are no image files to load or license.

export const CAST = {
  aina: {
    name: 'Aina', role: 'Your senior buddy', color: '#22a06b',
    look: { skin: '#c98d62', hair: 'hijab', hairColor: '#1f8a7a', outfit: '#f6f2ea', extras: ['lanyard'] },
  },
  hafiz: {
    name: 'Insp. Hafiz?', role: 'Unknown caller', color: '#3b74f0',
    look: { skin: '#b97a50', hair: 'cap', hairColor: '#1c1a1a', outfit: '#23345e', extras: ['mustache', 'badge', 'collar'] },
  },
  jess: {
    name: 'Jess', role: 'Jobs4Students MY', color: '#f0a43a',
    look: { skin: '#e8b98f', hair: 'long', hairColor: '#6b3b22', outfit: '#d94f7c', extras: ['sunglasses', 'collar'] },
  },
  kai: {
    name: 'Kai', role: 'Your roommate', color: '#3b74f0',
    look: { skin: '#d9a47a', hair: 'curly', hairColor: '#2a1d17', outfit: '#f0a43a', extras: [] },
  },
  bank: {
    name: '"Fraud Team"', role: 'Says: YourBank', color: '#c8423b',
    look: { skin: '#e0ac84', hair: 'short', hairColor: '#3a2a20', outfit: '#2c3445', extras: ['headset', 'tie', 'glasses'] },
  },
  lina: {
    name: 'Lina', role: 'Your coursemate', color: '#d94f7c',
    look: { skin: '#f0c7a0', hair: 'bun', hairColor: '#1c1a1a', outfit: '#3b74f0', extras: [] },
  },
};

const INK = '#16151b';
const O = `stroke="${INK}" stroke-width="4" stroke-linejoin="round"`;

function hairBack(style, c) {
  if (style === 'long') return `<path d="M76 150 Q72 66 150 64 Q228 66 224 150 L234 330 Q150 350 66 330 Z" fill="${c}" ${O}/>`;
  if (style === 'hijab') return `
    <path d="M64 190 Q48 330 96 360 L204 360 Q252 330 236 190 Z" fill="${c}" ${O}/>
    <ellipse cx="150" cy="150" rx="84" ry="94" fill="${c}" ${O}/>`;
  if (style === 'bun') return `<circle cx="150" cy="70" r="30" fill="${c}" ${O}/>`;
  return '';
}

function hairFront(style, c) {
  switch (style) {
    case 'short':
      return `<path d="M86 150 Q80 70 150 70 Q220 70 214 150 Q204 108 160 104 Q118 102 98 126 Q90 136 86 150 Z" fill="${c}" ${O}/>`;
    case 'long':
      return `<path d="M86 156 Q86 74 150 74 Q214 74 214 156 Q196 104 150 110 Q114 114 86 156 Z" fill="${c}" ${O}/>`;
    case 'bun':
      return `<path d="M86 150 Q84 78 150 78 Q216 78 214 150 Q200 112 150 112 Q100 112 86 150 Z" fill="${c}" ${O}/>`;
    case 'curly': {
      const pts = [[92, 130], [100, 100], [122, 82], [150, 74], [178, 82], [200, 100], [208, 130], [136, 96], [166, 96]];
      return pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="${c}" ${O}/>`).join('') +
        `<path d="M80 128 Q150 70 220 128 L220 116 Q150 60 80 116 Z" fill="${c}"/>`;
    }
    case 'hijab':
      return `<path d="M84 146 Q86 86 150 84 Q214 86 216 146 Q200 108 150 106 Q100 108 84 146 Z" fill="${c}" ${O}/>
        <path d="M84 146 Q86 86 150 84" fill="none" stroke="#ffffff" stroke-opacity=".25" stroke-width="5"/>`;
    case 'cap':
      return `<path d="M88 150 Q86 110 120 104 L180 104 Q214 110 212 150 Q200 124 150 122 Q100 124 88 150 Z" fill="${c}" ${O}/>
        <path d="M82 116 Q86 52 150 50 Q214 52 218 116 Z" fill="#23345e" ${O}/>
        <rect x="82" y="104" width="136" height="20" rx="4" fill="#111827" ${O}/>
        <path d="M78 122 Q150 150 222 122 L218 116 L82 116 Z" fill="#0b0b10" ${O}/>
        <circle cx="150" cy="84" r="10" fill="#f0c24a" ${O}/>`;
    default:
      return '';
  }
}

const BROWS = {
  neutral: ['M112 134 L138 131', 'M162 131 L188 134'],
  happy: ['M112 130 Q125 122 138 128', 'M162 128 Q175 122 188 130'],
  angry: ['M112 126 L138 138', 'M162 138 L188 126'],
  worried: ['M112 138 L138 126', 'M162 126 L188 138'],
  smug: ['M112 132 L138 132', 'M162 128 Q175 122 188 128'],
};

function eyes(mood) {
  if (mood === 'happy') {
    return ['M114 158 Q125 146 136 158', 'M164 158 Q175 146 186 158']
      .map((d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`).join('');
  }
  const ry = mood === 'smug' ? 6 : 10;
  return [125, 175].map((x) => `
    <ellipse cx="${x}" cy="156" rx="8" ry="${ry}" fill="${INK}"/>
    <circle cx="${x + 2.5}" cy="${156 - ry / 3}" r="2.6" fill="#fff"/>`).join('');
}

const MOUTH = {
  neutral: 'M138 196 Q150 200 162 196',
  happy: 'M132 190 Q150 210 168 190',
  angry: 'M136 202 Q150 192 164 202',
  worried: 'M138 200 Q150 194 162 200',
  smug: 'M134 194 Q154 204 168 188',
};

function extras(list, look) {
  return list.map((x) => {
    switch (x) {
      case 'mustache': return `<path d="M130 184 Q150 172 170 184 Q150 190 130 184 Z" fill="${look.hairColor}" ${O}/>`;
      case 'glasses': return `<g fill="none" stroke="${INK}" stroke-width="4"><circle cx="125" cy="156" r="17"/><circle cx="175" cy="156" r="17"/><path d="M142 154 Q150 148 158 154"/></g>`;
      case 'sunglasses': return `<g fill="#1a1a22" ${O}><rect x="102" y="86" width="40" height="22" rx="10"/><rect x="158" y="86" width="40" height="22" rx="10"/></g><path d="M142 96 L158 96" stroke="${INK}" stroke-width="4"/>`;
      case 'headset': return `<path d="M82 156 Q80 64 150 62 Q220 64 218 156" fill="none" stroke="#2a2a33" stroke-width="10"/>
        <rect x="70" y="140" width="22" height="40" rx="8" fill="#2a2a33" ${O}/><rect x="208" y="140" width="22" height="40" rx="8" fill="#2a2a33" ${O}/>
        <path d="M84 178 Q96 210 128 204" fill="none" stroke="#2a2a33" stroke-width="5"/><circle cx="130" cy="204" r="6" fill="#2a2a33"/>`;
      default: return '';
    }
  }).join('');
}

function bodyExtras(list) {
  return list.map((x) => {
    switch (x) {
      case 'collar': return `<path d="M120 280 L150 310 L136 330 L108 292 Z M180 280 L150 310 L164 330 L192 292 Z" fill="#fff" ${O}/>`;
      case 'tie': return `<path d="M142 300 L158 300 L166 352 L150 384 L134 352 Z" fill="#c8423b" ${O}/>`;
      case 'badge': return `<path d="M206 338 L226 330 L246 338 L244 362 Q226 378 208 362 Z" fill="#f0c24a" ${O}/>`;
      case 'lanyard': return `<path d="M120 280 L140 380 M180 280 L160 380" stroke="#3b74f0" stroke-width="7" fill="none"/>
        <rect x="128" y="376" width="44" height="56" rx="6" fill="#fff" ${O}/><rect x="136" y="386" width="28" height="8" fill="#3b74f0"/>`;
      default: return '';
    }
  }).join('');
}

// Returns the SVG markup for one character in one mood.
// The open mouth is shown while the character is talking (see .talking in CSS).
export function portrait(id, mood = 'neutral') {
  const { look } = CAST[id];
  const ears = look.hair === 'hijab' ? '' :
    `<ellipse cx="86" cy="162" rx="13" ry="19" fill="${look.skin}" ${O}/><ellipse cx="214" cy="162" rx="13" ry="19" fill="${look.skin}" ${O}/>`;
  const [bl, br] = BROWS[mood] || BROWS.neutral;
  return `<svg viewBox="0 0 300 460" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${CAST[id].name}">
    <path d="M24 460 L26 370 Q30 292 112 276 L188 276 Q270 292 274 370 L276 460 Z" fill="${look.outfit}" ${O}/>
    <rect x="128" y="206" width="44" height="80" rx="10" fill="${look.skin}" ${O}/>
    ${bodyExtras(look.extras)}
    ${hairBack(look.hair, look.hairColor)}
    ${ears}
    <ellipse cx="150" cy="156" rx="64" ry="74" fill="${look.skin}" ${O}/>
    <ellipse cx="110" cy="182" rx="11" ry="6" fill="#ff8a7a" opacity=".35"/>
    <ellipse cx="190" cy="182" rx="11" ry="6" fill="#ff8a7a" opacity=".35"/>
    <path d="${bl}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="${br}" stroke="${INK}" stroke-width="5" stroke-linecap="round" fill="none"/>
    ${eyes(mood)}
    <path d="M150 164 Q144 178 154 180" fill="none" stroke="${INK}" stroke-opacity=".45" stroke-width="3" stroke-linecap="round"/>
    <g class="mouth-closed"><path d="${MOUTH[mood] || MOUTH.neutral}" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>
    <g class="mouth-open"><ellipse cx="150" cy="196" rx="10" ry="8" fill="#6b2a2a" ${O}/></g>
    ${hairFront(look.hair, look.hairColor)}
    ${extras(look.extras, look)}
  </svg>`;
}

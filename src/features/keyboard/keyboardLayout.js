// US QWERTY as data. `finger` is the RECOMMENDED finger; browsers cannot detect the real one.
export const FINGERS = {
  lp: 'left little finger', lr: 'left ring finger', lm: 'left middle finger', li: 'left index finger',
  ri: 'right index finger', rm: 'right middle finger', rr: 'right ring finger', rp: 'right little finger',
  th: 'thumb',
};

const key = (code, finger, normal, shifted = '', label = normal.toUpperCase(), width = 1) =>
  ({ code, finger, normal, shifted, label, width });
const letters = (chars, fingers) => [...chars].map((c, i) =>
  key(`Key${c.toUpperCase()}`, fingers.split(' ')[i], c, c.toUpperCase()));
// spec: "code finger normal shifted"
const symbol = (spec) => {
  const [code, finger, normal, shifted] = spec.split(' ');
  return key(code, finger, normal, shifted, `${shifted} ${normal}`);
};
const digits = 'lp lr lm li li ri ri rm rr rp'.split(' ').map((finger, i) =>
  symbol(`Digit${'1234567890'[i]} ${finger} ${'1234567890'[i]} ${'!@#$%^&*()'[i]}`));

export const ROWS = [
  [symbol('Backquote lp ` ~'), ...digits, symbol('Minus rp - _'), symbol('Equal rp = +'),
    key('Backspace', 'rp', '', '', 'Backspace', 2)],
  [key('Tab', 'lp', '', '', 'Tab', 1.5), ...letters('qwertyuiop', 'lp lr lm li li ri ri rm rr rp'),
    symbol('BracketLeft rp [ {'), symbol('BracketRight rp ] }'), { ...symbol('Backslash rp \\ |'), width: 1.5 }],
  [key('CapsLock', 'lp', '', '', 'Caps', 1.8), ...letters('asdfghjkl', 'lp lr lm li li ri ri rm rr'),
    symbol('Semicolon rp ; :'), symbol('Quote rp \' "'), key('Enter', 'rp', '', '', 'Enter', 2.2)],
  [key('ShiftLeft', 'lp', '', '', 'Shift', 2.4), ...letters('zxcvbnm', 'lp lr lm li li ri ri'),
    symbol('Comma rm , <'), symbol('Period rr . >'), symbol('Slash rp / ?'), key('ShiftRight', 'rp', '', '', 'Shift', 2.6)],
  [key('Space', 'th', ' ', '', 'Space', 7)],
];

// Which key (and which Shift) types this character?
export function keyForChar(char) {
  const found = ROWS.flat().find((k) => char && (k.normal === char || k.shifted === char));
  if (!found) return null;
  let shift = null;
  // Use the Shift on the opposite hand
  if (found.shifted === char) shift = found.finger.startsWith('l') ? 'ShiftRight' : 'ShiftLeft';
  return { code: found.code, finger: found.finger, shift };
}

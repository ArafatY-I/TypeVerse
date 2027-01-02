export const categories = ['Home Row', 'Individual Fingers', 'Top Row', 'Bottom Row', 'Key Combinations', 'Words', 'Sentences'];

const make = (category, id, title, description, text) => ({ category, id, title, description, text });
const finger = (id, name, keys, text) =>
  make('Individual Fingers', id, name, `Practise the keys for this finger: ${keys}.`, text);

export const exercises = [
  make('Home Row', 'home-basics', 'Resting keys', 'Rest your fingers on A S D F and J K L ; with thumbs on Space.', 'asdf jkl; asdf jkl; fj dk sl a; fdsa ;lkj'),
  make('Home Row', 'home-words', 'Home row words', 'Short words that use only the middle row.', 'ask dad; a sad lass; all fall; flask salad'),
  finger('left-little', 'Left little finger', 'Q A Z', 'aqa aza qaz zaq aaa qqa zza'),
  finger('left-ring', 'Left ring finger', 'W S X', 'sws sxs wsx xsw sss wws xxs'),
  finger('left-middle', 'Left middle finger', 'E D C', 'ded dcd edc cde ddd eed ccd'),
  finger('left-index', 'Left index finger', 'R F V T G B', 'frf fvf ftf fgf fbf rtg vbg'),
  finger('right-index', 'Right index finger', 'Y H N U J M', 'juj jmj jyj jhj jnj uyh mnh'),
  finger('right-middle', 'Right middle finger', 'I K and comma', 'kik k,k ik, ,ki kkk iik ,,k'),
  finger('right-ring', 'Right ring finger', 'O L and full stop', 'lol l.l ol. .lo lll ool ..l'),
  finger('right-little', 'Right little finger', 'P ; and /', ';p; ;/; p;/ /;p ;;; pp; //;'),
  make('Top Row', 'top-reach', 'Reach up', 'Reach up from home row, then return.', 'qwer uiop frf juj ded kik sws lol'),
  make('Top Row', 'top-words', 'Top row words', 'Words typed entirely on the top row.', 'quiet power; write your report; pretty tree'),
  make('Bottom Row', 'bottom-reach', 'Reach down', 'Curl down from home row, then return.', 'zxcv m,./ fvf jmj dcd k,k sxs l.l'),
  make('Bottom Row', 'bottom-mix', 'Bottom row mix', 'Bottom keys with a few home keys.', 'cab van max, zinc lamb; calm cave.'),
  make('Key Combinations', 'pairs', 'Common pairs', 'Letter groups that appear often in English.', 'th he in er an re on at ing ion the and'),
  make('Key Combinations', 'capitals', 'Shift and capitals', 'Hold Shift with the opposite hand.', 'Ann Ben Cal Dee Eli Fay Gus Hal Ivy Jo'),
  make('Key Combinations', 'symbols', 'Numbers and punctuation', 'The number row and common symbols.', 'Call 420 at 5:30! (Room 17) costs $9.86?'),
  make('Words', 'common', 'Common words', 'Everyday words to build rhythm.', 'time people water about because little world house'),
  make('Words', 'longer', 'Longer words', 'Keep a steady pace through longer words.', 'remember different important together language practice'),
  make('Sentences', 'simple', 'Simple sentences', 'Put letters, capitals and full stops together.', 'The cat sat by the door. We can go home now.'),
  make('Sentences', 'varied', 'Varied punctuation', 'Commas, questions and apostrophes.', 'Is it ready? Yes, it\'s done; let\'s send it today.'),
];

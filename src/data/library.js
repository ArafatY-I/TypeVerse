// 50 original passages. b = beginner, i = intermediate, a = advanced.
const levels = { b: 'beginner', i: 'intermediate', a: 'advanced' };
const group = (category, lines) => lines.trim().split('\n').map((line) => ({
  category, level: levels[line[0]], text: line.slice(2),
}));

export const library = [
  ...group('Everyday English', `
b I like to drink tea in the morning before the day begins.
b The shop on our street opens early and sells fresh bread.
b My sister has a red bike and rides it to school.
b Please close the door when you leave the room.
b We had rice and fish for lunch, then took a short walk.
b The rain stopped, so the children went outside to play.
b Can you call me when you get home tonight?
i I usually check the weather before deciding what to wear to work.
i Our neighbour offered to water the plants while we were away.
i The meeting was moved to Thursday because two people were sick.
i She keeps a small notebook for shopping lists and sudden ideas.
i If the bus is late, we can share a ride to the station.
a Although the instructions seemed clear, everyone interpreted them somewhat differently.
a He apologised sincerely, explaining that the delay had been completely unavoidable.
a Planning ahead saves time, yet flexibility matters when circumstances change.`),
  ...group('Vocabulary', `
b A huge, gentle giant lived beside the quiet valley.
b The curious child asked many clever questions.
b Bright, narrow lanterns lined the crooked path.
i The diligent student made a remarkable and steady improvement.
i Her generous gesture left a lasting impression on the committee.
i The fragile artefact required careful and deliberate handling.
i We reached a reasonable compromise after a lengthy discussion.
a The conscientious entrepreneur acknowledged an embarrassing discrepancy in the questionnaire.
a Ubiquitous bureaucracy can exacerbate an already precarious situation.
a His meticulous, idiosyncratic pronunciation bewildered the unsuspecting liaison.`),
  ...group('Technology and knowledge', `
b A keyboard sends a signal each time you press a key.
b The Earth goes around the Sun once every year.
b A web browser lets you open pages on the internet.
i Computers store information as long sequences of ones and zeros.
i Plants use sunlight, water and carbon dioxide to make their food.
i A strong password is long, unique and hard to guess.
i Light from the Sun takes about eight minutes to reach us.
a Encryption protects sensitive data by making it unreadable without the correct key.
a A compiler translates human-readable source code into instructions a machine can execute.
a Distributed systems must tolerate unreliable networks and partial failures.`),
  ...group('Stories', `
b Tom found a small box under the old tree. Inside was a map, a brass button and a note that said to follow the river. He packed some bread, waved to his mother and set off before noon.
i The lighthouse had been dark for years, but on Friday night a light appeared. Nadia rowed across the bay with her brother, and together they climbed the spiral stairs, counting every step until they reached the door.
i Every autumn the village held a lantern walk. This year the wind was fierce, so people cupped their hands around the flames and walked slowly, sharing jokes to keep warm along the way.
a The archivist noticed that one letter, dated 1887, described an invention nobody had recorded. Intrigued, she traced the signature through ledgers and parish registers, uncovering a forgotten engineer whose ideas had arrived decades too early.
a When the expedition reached the plateau, their instruments disagreed. Rather than argue, the leader suggested something unfashionable: they would wait, observe the sky for three nights, and let patient evidence settle the question.`),
  ...group('Programming', `
b print("Hello, world!")
b for i in range(5): print(i * 2)
b <p class="note">Save your work often.</p>
b let total = 0; total += 5; console.log(total);
i const evens = numbers.filter((n) => n % 2 === 0);
i def greet(name): return f"Hello, {name}!"
i for (int i = 0; i < n; i++) { sum += values[i]; }
i .card { display: flex; gap: 1rem; border-radius: 8px; }
a std::vector<int> v{3, 1, 2}; std::sort(v.begin(), v.end());
a async function load(url) { const res = await fetch(url); return res.json(); }`),
];

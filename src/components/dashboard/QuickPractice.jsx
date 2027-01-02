const homeRow = ['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'];

export default function QuickPractice() {
  return (
    <section className="quick">
      <h1>Quick Practice</h1>
      <p>A short session in one click. Pick a passage and start typing.</p>
      <div className="keys" aria-hidden="true">
        {homeRow.map((key) => <kbd key={key}>{key}</kbd>)}
      </div>
      <a className="start" href="#free">Start practice</a>
    </section>
  );
}

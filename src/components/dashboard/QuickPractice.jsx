const homeRow = ['A', 'S', 'D', 'F', 'J', 'K', 'L', ';'];

export default function QuickPractice() {
  return (
    <section className="quick">
      <h1>Quick Practice</h1>
      <p>A short session in one click. The typing engine is not built yet.</p>
      <div className="keys" aria-hidden="true">
        {homeRow.map((key) => <kbd key={key}>{key}</kbd>)}
      </div>
      <button type="button" disabled>Start practice (coming soon)</button>
    </section>
  );
}

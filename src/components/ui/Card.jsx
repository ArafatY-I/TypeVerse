export default function Card({ title, color = 'cyan', children }) {
  return (
    <section className={`card ${color}`}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

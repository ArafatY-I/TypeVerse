import Card from '../components/ui/Card.jsx';

export default function PlaceholderPage({ page }) {
  return (
    <Card title={page.label} color={page.color}>
      <p>{page.about}</p>
      <p><strong>Not implemented yet.</strong></p>
      <a href="#dashboard">Back to Dashboard</a>
    </Card>
  );
}

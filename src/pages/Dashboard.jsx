import Card from '../components/ui/Card.jsx';
import QuickPractice from '../components/dashboard/QuickPractice.jsx';

export default function Dashboard() {
  return (
    <>
      <QuickPractice />
      <div className="grid">
        <Card title="Progress overview" color="cyan">
          <p>No progress yet. Saving results is not built yet.</p>
        </Card>
        <Card title="Daily goal" color="green">
          <p>No goal set. Daily goals are planned.</p>
        </Card>
        <Card title="Games" color="pink">
          <p>Games and Computer Racing are planned. Online multiplayer is Coming Soon.</p>
          <a href="#games">View games</a>
        </Card>
        <Card title="Recent activity" color="orange">
          <p>Nothing here yet. Session history is not built yet.</p>
        </Card>
      </div>
    </>
  );
}

import Card from '../components/ui/Card.jsx';
import QuickPractice from '../components/dashboard/QuickPractice.jsx';

export default function Dashboard() {
  return (
    <>
      <QuickPractice />
      <div className="grid">
        <Card title="Progress overview" color="cyan">
          <p>No progress yet. Results will appear here once typing practice is built.</p>
        </Card>
        <Card title="Daily goal" color="green">
          <p>No goal set. Daily goals are planned.</p>
        </Card>
        <Card title="Games" color="pink">
          <p>Games and Computer Racing are planned. Online multiplayer is Coming Soon.</p>
          <a href="#games">View games</a>
        </Card>
        <Card title="Recent activity" color="orange">
          <p>Nothing here yet. Your sessions will be listed after you can practise.</p>
        </Card>
      </div>
    </>
  );
}

import Card from '../components/ui/Card.jsx';
import HistorySummary from '../components/dashboard/HistorySummary.jsx';
import QuickPractice from '../components/dashboard/QuickPractice.jsx';

export default function Dashboard() {
  return (
    <>
      <QuickPractice />
      <div className="grid">
        <Card title="Daily goal" color="green">
          <p>No goal set. Daily goals are planned.</p>
        </Card>
        <Card title="Games" color="pink">
          <p>Games are planned. Online multiplayer is Coming Soon.</p>
          <a href="#racing">Race the computer</a>
        </Card>
        <HistorySummary />
      </div>
    </>
  );
}

import { HomeScreen } from '../HomeScreen';

export default function HomeScreenExample() {
  return (
    <div className="p-6">
      <HomeScreen
        username="Alex Johnson"
        onStartTraining={() => console.log('Start training triggered')}
        onViewLeaderboard={() => console.log('View leaderboard triggered')}
        onViewProgress={() => console.log('View progress triggered')}
      />
    </div>
  );
}
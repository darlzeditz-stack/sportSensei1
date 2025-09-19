import { Leaderboard } from '../Leaderboard';

export default function LeaderboardExample() {
  return (
    <div className="p-6">
      <Leaderboard
        category="normal"
        gameId="basketball-shooting"
        currentUser="Alex Johnson"
      />
    </div>
  );
}
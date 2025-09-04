import { HeaderBar } from "../../components/leaderboard/header-bar"
import { TopTeams } from "../../components/leaderboard/top-teams"
import { RankCards } from "../../components/leaderboard/rank-cards"
import { TeamList } from "../../components/leaderboard/team-list"
import { BottomTabNav } from "../../components/leaderboard/bottom-tab-nav"

export default function LeaderboardPage() {
  return (
    <main className="font-sans bg-[#fcfcf7] min-h-[100dvh] text-[#1c1c0d]">
      <div className="max-w-xl mx-auto px-5 pb-28">
        <div className="pt-3" />
        <HeaderBar />
        <section className="mt-8">
          <TopTeams />
        </section>
        <section className="mt-4">
          <RankCards />
        </section>
        <section className="mt-10">
          <TeamList />
        </section>
      </div>
      <BottomTabNav />
    </main>
  )
}

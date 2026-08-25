import Sidebar from "../components/Sidebar";
import {
  Flame,
  Trophy,
  Target,
  Brain,
  Zap,
  ArrowUpRight
} from "lucide-react";

const Dashboard = () => {
  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <div className="dashboard-header">

          <div>
            <p className="welcome-text">
              MONDAY, AUGUST 24
            </p>

            <h1>
              Ready for your next
              <span className="gradient-text"> quest?</span>
            </h1>

            <p>
              Keep learning, keep growing, and level up your skills!
            </p>
          </div>

          <div className="player-level">
            <div className="avatar">D</div>

            <div>
              <strong>Dhara</strong>
              <p>Level 12 Explorer</p>
            </div>
          </div>

        </div>

        <section className="stats-grid">

          <div className="stat-card glass-card">
            <div className="stat-icon purple">
              <Zap />
            </div>

            <div>
              <p>Total XP</p>
              <h2>12,450</h2>
              <span>+850 this week</span>
            </div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon orange">
              <Flame />
            </div>

            <div>
              <p>Day Streak</p>
              <h2>14 Days</h2>
              <span>Keep it going!</span>
            </div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon blue">
              <Target />
            </div>

            <div>
              <p>Quests Done</p>
              <h2>28</h2>
              <span>+4 this week</span>
            </div>
          </div>

          <div className="stat-card glass-card">
            <div className="stat-icon yellow">
              <Trophy />
            </div>

            <div>
              <p>Achievements</p>
              <h2>16</h2>
              <span>4 New!</span>
            </div>
          </div>

        </section>

        <section className="dashboard-grid">

          <div className="daily-quest glass-card">

            <div className="card-heading">
              <div>
                <p className="section-label">DAILY CHALLENGE</p>
                <h2>Memory Master Quest</h2>
              </div>

              <Brain size={35} />
            </div>

            <p>
              Train your memory and concentration through
              an exciting AI-powered challenge.
            </p>

            <div className="quest-progress">
              <div className="progress-info">
                <span>Quest Progress</span>
                <span>70%</span>
              </div>

              <div className="progress-track">
                <div className="progress-fill"></div>
              </div>
            </div>

            <button className="primary-btn">
              Continue Quest
              <ArrowUpRight size={18} />
            </button>

          </div>

          <div className="ai-card glass-card">

            <div className="ai-icon">
              ✨
            </div>

            <p className="section-label">
              SKILLQUEST AI
            </p>

            <h2>Your AI Recommendation</h2>

            <p>
              Your concentration performance has improved by
              <strong> 18%</strong> this week.
            </p>

            <div className="recommendation">
              🎯 Try the Focus Sprint challenge next!
            </div>

          </div>

        </section>

      </main>

    </div>
  );
};

export default Dashboard;
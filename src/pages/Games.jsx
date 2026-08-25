import Sidebar from "../components/Sidebar";
import { Play, Lock, Star, Brain, Target, Puzzle } from "lucide-react";
import { Link } from "react-router-dom";

const games = [
  {
    title: "Memory Master",
    description: "Challenge your memory and recall abilities.",
    icon: <Brain size={32} />,
    level: "Level 5",
    xp: "500 XP",
    status: "available",
    progress: 75
  },
  {
    title: "Logic Quest",
    description: "Solve puzzles and improve logical reasoning.",
    icon: <Puzzle size={32} />,
    level: "Level 8",
    xp: "750 XP",
    status: "available",
    progress: 45
  },
  {
    title: "Focus Sprint",
    description: "Test your concentration under pressure.",
    icon: <Target size={32} />,
    level: "Level 10",
    xp: "1000 XP",
    status: "available",
    progress: 20
  },
  {
    title: "Problem Solver",
    description: "Unlock at Level 15 to start this quest.",
    icon: <Lock size={32} />,
    level: "Level 15",
    xp: "1500 XP",
    status: "locked",
    progress: 0
  }
];

const Games = () => {
  return (
    <div className="app-layout">

      <Sidebar />

      <main className="main-content">

        <div className="games-header">
          <p className="section-label">CHOOSE YOUR CHALLENGE</p>

          <h1>
            Explore the
            <span className="gradient-text"> Quest World</span>
          </h1>

          <p>
            Each game is designed to improve a specific cognitive skill.
          </p>
        </div>

        <div className="games-grid">

          {games.map((game, index) => (

            <div
              className={`game-card glass-card ${
                game.status === "locked" ? "locked-game" : ""
              }`}
              key={index}
            >

              <div className="game-icon">
                {game.icon}
              </div>

              <div className="game-stars">
                <Star fill="currentColor" size={15} />
                <Star fill="currentColor" size={15} />
                <Star fill="currentColor" size={15} />
              </div>

              <h2>{game.title}</h2>

              <p>{game.description}</p>

              <div className="game-details">
                <span>{game.level}</span>
                <span>{game.xp}</span>
              </div>

              {game.status === "available" ? (

                <Link to="/game-dashboard">
                  <button className="play-game-btn">
                    <Play size={18} fill="currentColor" />
                    Play Now
                  </button>
                </Link>

              ) : (

                <button className="locked-btn">
                  <Lock size={18} />
                  Locked
                </button>

              )}

            </div>

          ))}

        </div>

      </main>

    </div>
  );
};

export default Games;
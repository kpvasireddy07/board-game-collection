import { useState } from 'react';
import './App.css';

//creates each of the boxes for each game
function App() { 
  const [games] = useState([
    { id: 1,
      name: "Catan", 
      image: " https://upload.wikimedia.org/wikipedia/en/a/a3/Catan-2015-boxart.jpg",
      min: 3,
      max: 4,
      time: "60-120",
      rating: 4.6,
      timesPlayed: 51,
      category: "Strategy",
      description: "A multiplayer strategy game where player compete to establish the best colony on the island. Players gain resources based on dice roll and then use those resources to build roads, settlements, and cities in order to reach 10 victory points"
    },

    { id: 2,
      name: "One Night Ultimate Werewolf", 
      image: " https://cf.geekdo-images.com/rqLju4uaZq-G9z4g91aPPQ__opengraph/img/f-FkmKLCyw3NCTNrJUwT6BpC-b0=/0x261:1136x857/fit-in/1200x630/filters:strip_icc()/pic8783294.png",
      min: 3,
      max: 10,
      time: "10-30",
      rating: 4.8,
      timesPlayed: 63,
      category: "Deduction",
      description:"The game takes place over a single night through which the player must decide who among them is a werewolf. Each player is assigned secret roles with special abilities. Villagers win if one werewolf is killed, Werewolves win if no werewolf is killed, and Tanner wins if they are killed"
    },

    { id: 3,
      name: "Codenames", 
      image: " https://www.kroger.com/product/images/xlarge/front/0859415631031",
      min: 2,
      max: 8,
      time: "15-30",
      rating: 4.2,
      timesPlayed: 35,
      category: "Party",
      description: "A word association game where two spy teams are competing to find the most answers. Using single-word clues, the spymaster must link multiple words while avoid the opposing team's words and the death word. The team that finds all of the words first wins"
    },
    { id: 4,
      name: "Uno", 
      image: " https://assets.nintendo.com/image/upload/ar_16:9,c_lpad,w_1240/b_white/f_auto/q_auto/store/software/switch/70010000034088/ac97854c142c719f8ae843106d43511db61822eb9bdb78e2c1a98ea0ae3b6c08",
      min: 2,
      max: 10,
      time: "15-45",
      rating: 4.0,
      timesPlayed: 29,
      category: "Cards",
      description: "A fast paced card game where players are trying to be the first to get rid of their cards by matching to the previous cards color or symbol. Once a player has only one card they must yell Uno "
    },
    { id: 5,
      name: "Exploding Kittens", 
      image: " https://assets.nintendo.com/image/upload/c_fill,w_1200/q_auto:best/f_auto/dpr_2.0/store/software/switch/70010000029283/8a97e3725f288c7d3a58710ed371ee9188ce9724e24da3f5134c7b727c03a36f",
      min: 2,
      max: 5,
      time: "10-20",
      rating: 4.7,
      timesPlayed: 22,
      category: "Cards",
      description: "A strategic game where participants draw cards until comeone pulls an Exploding Kitten which will eliminate them unless they have a Defuse card. Each card they pull has special abilities written on them that can be played on their turns"
    },
    { id: 6,
      name: "Monopoly", 
      image: " https://m.media-amazon.com/images/I/81oC5pYhh2L._AC_UF894,1000_QL80_.jpg",
      min: 2,
      max: 8,
      time: "60-120",
      rating: 3.5,
      timesPlayed: 15,
      category: "Roll and Move",
      description: "A economic themed board game where players buy, trade, and develop property in order to bankrupt opponents while maintaining their money and properties"
    },
    { id: 7,
      name: "Ticket to Ride", 
      image: " https://upload.wikimedia.org/wikipedia/en/thumb/9/92/Ticket_to_Ride_Board_Game_Box_EN.jpg/316px-Ticket_to_Ride_Board_Game_Box_EN.jpg",
      min: 2,
      max: 5,
      time: "30-60",
      rating: 4.1,
      timesPlayed: 11,
      category: "Strategy",
      description: "A game focusing on claiming railways in order to connect cities and build the longest continuous railway"
    },
    { id: 8,
      name: "Cards Against Humanity", 
      image: "https://target.scene7.com/is/image/Target/GUEST_e48a7fee-314a-495f-bbf0-4ff2fac5e07a ",
      min: 4,
      max: 20,
      time: "30-90",
      rating: 4.0,
      timesPlayed: 10,
      category: "Fill in the Blank",
      description: "A card game where players finish the sentences from the question cards aiming to make the funniest combination"
    },
  ]);
  const [selectedGame, setSelectedGame] = useState(null);
  const gameClick = (game)=>{ setSelectedGame(game);

  };
  const backClick = (game)=>{ setSelectedGame(null);

  };


  return (
    <div className="app">
      <h1>🎲 Board Game Collection 🎲</h1> 
     

  
    {selectedGame ? (
        <div className= "game-detail">
          <button className="back-button" onClick={backClick}>
            ← Back to Collection
          </button>
        <div className="detail-content">
          <img src={selectedGame.image} alt={selectedGame.name} className="detail-image" />
          
          <div className="detail-info">
            <h2>{selectedGame.name}</h2>
            <span className="category">{selectedGame.category}</span>
            
            <div className="detail-stats">
              <div className="detail-stat">
                <span className="label">Players:</span>
                <span className="value">👥 {selectedGame.min}-{selectedGame.max}</span>
              </div>
              <div className="detail-stat">
                <span className="label">time:</span>
                <span className="value">⏱️ {selectedGame.time} min</span>
              </div>
              <div className="detail-stat">
                <span className="label">My Rating:</span>
                <span className="value">⭐ {selectedGame.rating}/5</span>
              </div>
              <div className="detail-stat">
                <span className="label">Times Played:</span>
                <span className="value">🎲 {selectedGame.timesPlayed}</span>
              </div>
            </div>
            
            <div className="description">
              <h3>About this game</h3>
              <p>{selectedGame.description}</p>
            </div>
          </div>
        </div>
      </div>
    ) : (
    <>
      <div className="stats">
        <div className="stat">
          <div className="stat-value">{games.length}</div>
          <div className="stat-label">Games</div>
        </div>
        <div className="stat">
          <div className="stat-value">
            {games.reduce((sum, game) => sum + game.timesPlayed, 0)}
          </div>
          <div className="stat-label">Total Plays</div>
        </div>
        <div className="stat">
          <div className="stat-value">
            {(games.reduce((sum, game) => sum + game.rating, 0) / games.length).toFixed(3)}
          </div>
          <div className="stat-label">Avg Rating</div>
        </div>
      </div>

      <div className="game-grid">
        {games.map(game => (
          <div key={game.id} className="game-card"
            onClick={()=> gameClick(game)}
          >
            <img src={game.image} alt={game.name} />
            <div className="game-info">
              <h2>{game.name}</h2>
              <p>👥 {game.min}-{game.max} players</p>
              <p>⏱️ {game.time} min</p>
              <p className="rating">⭐ {game.rating}/5</p>
              <span className="category">{game.category}</span>
              <p className="plays">Played {game.timesPlayed} times</p>
                </div>
              </div>
            ))}
        </div>
        </>
      )}
    </div>
  );
}

export default App;

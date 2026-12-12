import { useEffect, useState } from "react";
import "./App.css";
import Login from "./Login";

const songs = {
  Sad: {
    Hindi: [
      ["Agar Tum Saath Ho", "Alka Yagnik & Arijit Singh"],
      ["Channa Mereya", "Arijit Singh"],
      ["Hamari Adhuri Kahani", "Arijit Singh"],
      ["Phir Le Aya Dil", "Arijit Singh"],
      ["Tune Jo Na Kaha", "Mohit Chauhan"],
      ["Tujhe Bhula Diya", "Mohit Chauhan"],
    ],
    English: [
      ["Someone Like You", "Adele"],
      ["Another Love", "Tom Odell"],
      ["Let Her Go", "Passenger"],
      ["Fix You", "Coldplay"],
      ["The Night We Met", "Lord Huron"],
      ["Lovely", "Billie Eilish & Khalid"],
    ],
    Punjabi: [
      ["Khaab", "Akhil"],
      ["Qismat", "Ammy Virk"],
      ["Mann Bharrya", "B Praak"],
      ["Sakhiyaan", "Maninder Buttar"],
      ["Soch", "Hardy Sandhu"],
      ["Joker", "Hardy Sandhu"],
    ],
  },
  Chill: {
    Hindi: [
      ["Iktara", "Kavita Seth"],
      ["Kho Gaye Hum Kahan", "Jasleen Royal & Prateek Kuhad"],
      ["Shaam", "Amit Trivedi & Neuman Pinto"],
      ["Kyun", "Papon & Sunidhi Chauhan"],
      ["Aaj Jaane Ki Zid Na Karo", "Farida Khanum"],
      ["Kasoor", "Prateek Kuhad"],
    ],
    English: [
      ["Sunflower", "Post Malone & Swae Lee"],
      ["Golden Hour", "JVKE"],
      ["Ocean Eyes", "Billie Eilish"],
      ["Until I Found You", "Stephen Sanchez"],
      ["Yellow", "Coldplay"],
      ["As It Was", "Harry Styles"],
    ],
    Punjabi: [
      ["With You", "AP Dhillon"],
      ["Excuses", "AP Dhillon"],
      ["Softly", "Karan Aujla"],
      ["Insane", "AP Dhillon"],
      ["Admirin' You", "Karan Aujla"],
      ["Hass Hass", "Diljit Dosanjh & Sia"],
    ],
  },
  Entertainment: {
    Hindi: [
      ["Kala Chashma", "Amar Arshi, Badshah & Neha Kakkar"],
      ["Abhi Toh Party Shuru Hui Hai", "Badshah"],
      ["Kar Gayi Chull", "Badshah, Fazilpuria, Sukriti Kakar & Neha Kakkar"],
      ["The Breakup Song", "Arijit Singh & Jonita Gandhi"],
      ["Gallan Goodiyaan", "Yashita Sharma, Manish Kumar Tipu & Farhan Akhtar"],
      ["What Jhumka?", "Arijit Singh & Jonita Gandhi"],
    ],
    English: [
      ["Uptown Funk", "Mark Ronson ft. Bruno Mars"],
      ["Levitating", "Dua Lipa"],
      ["Dance Monkey", "Tones and I"],
      ["Shape of You", "Ed Sheeran"],
      ["Blinding Lights", "The Weeknd"],
      ["Don't Start Now", "Dua Lipa"],
    ],
    Punjabi: [
      ["Born To Shine", "Diljit Dosanjh"],
      ["GOAT", "Diljit Dosanjh"],
      ["Jackpot", "Cheema Y"],
      ["Tution", "Cheema Y"],
      ["Komagata Maru", "Cheema Y"],
      ["Young GOAT", "Cheema Y"],
    ],
  },
  Romantic: {
    Hindi: [
      ["Tum Se Hi", "Mohit Chauhan"],
      ["Apna Bana Le", "Arijit Singh"],
      ["Tera Hone Laga Hoon", "Atif Aslam"],
      ["Pehli Dafa", "Atif Aslam"],
      ["Hawayein", "Arijit Singh"],
      ["Tum Kya Mile", "Arijit Singh & Shreya Ghoshal"],
    ],
    English: [
      ["Perfect", "Ed Sheeran"],
      ["Until I Found You", "Stephen Sanchez"],
      ["Love Story", "Taylor Swift"],
      ["All of Me", "John Legend"],
      ["Die With A Smile", "Lady Gaga & Bruno Mars"],
      ["A Thousand Years", "Christina Perri"],
    ],
    Punjabi: [
      ["Heeriye", "Jasleen Royal & Arijit Singh"],
      ["Meri Jaan", "Nimrat Khaira"],
      ["Kina Chir", "The PropheC"],
      ["Waalian", "Harnoor"],
      ["Jaani Ve Jaani", "Ninja"],
      ["Main Tera Rasta Dekhunga", "Varun Grover"],
    ],
  },
  Focus: {
    Hindi: [
      ["Ilahi", "Arijit Singh"],
      ["Zinda", "Siddharth Mahadevan"],
      ["Kar Har Maidaan Fateh", "Sukhwinder Singh & Shreya Ghoshal"],
      ["Lakshya", "Shankar Mahadevan"],
      ["Aashayein", "KK"],
      ["Besabriyaan", "Armaan Malik"],
    ],
    English: [
      ["Hall of Fame", "The Script"],
      ["Believer", "Imagine Dragons"],
      ["Whatever It Takes", "Imagine Dragons"],
      ["Unstoppable", "Sia"],
      ["On Top of the World", "Imagine Dragons"],
      ["Eye of the Tiger", "Survivor"],
    ],
    Punjabi: [
      ["Winning Speech", "Karan Aujla"],
      ["Winning Speech - Karan Aujla", "Karan Aujla"],
      ["Levels", "Sidhu Moose Wala"],
      ["So High", "Sidhu Moose Wala"],
      ["410", "Sidhu Moose Wala"],
      ["Born To Shine", "Diljit Dosanjh"],
    ],
  },
};

const moods = [
  {
    key: "Sad",
    number: "1",
    className: "sad",
    description: "When the lyrics understand you better than people do.",
  },
  {
    key: "Chill",
    number: "2",
    className: "chill",
    description: "Slow beats, calm nights and absolutely no stress.",
  },
  {
    key: "Entertainment",
    number: "3",
    className: "party",
    title: "Party",
    description: "Good mood, loud speakers and zero boring songs.",
  },
  {
    key: "Romantic",
    number: "4",
    className: "romantic",
    description: "Love songs for the moments you don't want to forget.",
  },
  {
    key: "Focus",
    number: "5",
    className: "focus",
    description: "Lock in. Tune everything else out. Get things done.",
  },
];

const emptyStats = {
  totalPlays: 0,
  songCounts: {},
  artistCounts: {},
  moodSelections: {},
  sessions: 0,
};

function readLocalJSON(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function getTopEntry(counts) {
  const entries = Object.entries(counts || {});
  if (entries.length === 0) return null;

  return entries.sort((a, b) => b[1] - a[1])[0];
}

function App() {
  const [currentMood, setCurrentMood] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("");
  const [selectedSongs, setSelectedSongs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [savedPlaylist, setSavedPlaylist] = useState(() =>
    readLocalJSON("moodifySavedPlaylist", [])
  );

  const [recentlyPlayed, setRecentlyPlayed] = useState(() =>
    readLocalJSON("moodifyRecentlyPlayed", [])
  );

  const [listeningStats, setListeningStats] = useState(() =>
    readLocalJSON("moodifyListeningStats", emptyStats)
  );

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("moodifyLoggedIn") === "true"
  );
  const [playlistLoading, setPlaylistLoading] = useState(false);

  // Load the registered user's playlist from MySQL.
  // Guest users continue using their browser's LocalStorage playlist.
  useEffect(() => {
    if (!isLoggedIn) return;

    const user = readLocalJSON("moodifyUser", null);
    if (!user?.user_id) return;

    let cancelled = false;

    async function loadDatabasePlaylist() {
      setPlaylistLoading(true);
      try {
        const response = await fetch(
          `http://localhost:5000/api/playlist/${user.user_id}`
        );
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to load your playlist.");
        }

        const playlist = (data.playlist || []).map((item) => {
          const track = [item.title, item.artist];
          track.song_id = item.song_id;
          track.mood = item.mood;
          track.language = item.language;
          return track;
        });

        if (!cancelled) setSavedPlaylist(playlist);
      } catch (error) {
        console.error("Playlist loading error:", error);
        if (!cancelled) alert("Could not load your MySQL playlist. Please check that the backend is running.");
      } finally {
        if (!cancelled) setPlaylistLoading(false);
      }
    }

    loadDatabasePlaylist();

    return () => {
      cancelled = true;
    };
  }, [isLoggedIn]);

  // Count one listening session per browser tab/session.
  useEffect(() => {
    if (!isLoggedIn) return;

    if (sessionStorage.getItem("moodifySessionCounted") === "true") {
      return;
    }

    setListeningStats((previous) => {
      const updated = {
        ...previous,
        sessions: (previous.sessions || 0) + 1,
      };

      localStorage.setItem(
        "moodifyListeningStats",
        JSON.stringify(updated)
      );

      return updated;
    });

    sessionStorage.setItem("moodifySessionCounted", "true");
  }, [isLoggedIn]);

  function selectMood(mood) {
    setCurrentMood(mood);
    setSelectedLanguage("");
    setSelectedSongs([]);

    setListeningStats((previous) => {
      const updated = {
        ...previous,
        moodSelections: {
          ...previous.moodSelections,
          [mood]: (previous.moodSelections?.[mood] || 0) + 1,
        },
      };

      localStorage.setItem(
        "moodifyListeningStats",
        JSON.stringify(updated)
      );

      return updated;
    });

    setTimeout(() => {
      document.getElementById("languageBox")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 200);
  }

  function recordPlay(song, mood, language) {
    const title = Array.isArray(song) ? song[0] : song.title;
    const artist = Array.isArray(song) ? song[1] : song.artist;

    const matchingSong = Object.entries(songs).flatMap(
      ([songMood, languages]) =>
        Object.entries(languages).flatMap(([songLanguage, tracks]) =>
          tracks
            .filter(
              ([trackTitle, trackArtist]) =>
                trackTitle === title && trackArtist === artist
            )
            .map(() => ({
              mood: songMood,
              language: songLanguage,
            }))
        )
    )[0];

    const finalMood = mood || matchingSong?.mood || "Unknown";
    const finalLanguage = language || matchingSong?.language || "Unknown";

    const playEntry = {
      title,
      artist,
      mood: finalMood,
      language: finalLanguage,
      playedAt: new Date().toISOString(),
    };

    const updatedHistory = [playEntry, ...recentlyPlayed].slice(0, 10);
    setRecentlyPlayed(updatedHistory);

    localStorage.setItem(
      "moodifyRecentlyPlayed",
      JSON.stringify(updatedHistory)
    );

    setListeningStats((previous) => {
      const songKey = `${title}|||${artist}`;

      const updated = {
        ...previous,
        totalPlays: (previous.totalPlays || 0) + 1,
        songCounts: {
          ...previous.songCounts,
          [songKey]: (previous.songCounts?.[songKey] || 0) + 1,
        },
        artistCounts: {
          ...previous.artistCounts,
          [artist]: (previous.artistCounts?.[artist] || 0) + 1,
        },
      };

      localStorage.setItem(
        "moodifyListeningStats",
        JSON.stringify(updated)
      );

      return updated;
    });
  }

  async function saveSong(song, mood, language) {
    const title = Array.isArray(song) ? song[0] : song.title;
    const artist = Array.isArray(song) ? song[1] : song.artist;

    const alreadySaved = savedPlaylist.some(
      (saved) => saved[0] === title && saved[1] === artist
    );

    if (alreadySaved) {
      alert("This song is already in your playlist.");
      return;
    }

    // Find mood/language when the song came from the selected mood list.
    const matchingSong = Object.entries(songs).flatMap(
      ([songMood, languages]) =>
        Object.entries(languages).flatMap(([songLanguage, tracks]) =>
          tracks
            .filter(([trackTitle, trackArtist]) =>
              trackTitle === title && trackArtist === artist
            )
            .map(() => ({ mood: songMood, language: songLanguage }))
        )
    )[0];

    const songMood = mood || (!Array.isArray(song) ? song.mood : null) || matchingSong?.mood;
    const songLanguage = language || (!Array.isArray(song) ? song.language : null) || matchingSong?.language;
    const user = readLocalJSON("moodifyUser", null);

    // Registered users save directly to MySQL.
    if (user?.user_id) {
      try {
        const response = await fetch("http://localhost:5000/api/playlist/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: Number(user.user_id),
            title,
            artist,
            mood: songMood || "Unknown",
            language: songLanguage || "Unknown",
            cover_url: (!Array.isArray(song) && song.cover_url) || null,
            audio_url: (!Array.isArray(song) && song.audio_url) || null,
          }),
        });

        const data = await response.json();
        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to save song.");
        }

        const savedTrack = [title, artist];
        savedTrack.song_id = data.song_id;
        savedTrack.mood = songMood;
        savedTrack.language = songLanguage;
        setSavedPlaylist((previous) => [...previous, savedTrack]);
        alert(data.message || "Song saved successfully!");
      } catch (error) {
        console.error("Save song error:", error);
        alert(error.message || "Could not save song. Please check your backend.");
      }
      return;
    }

    // Guest users retain the original LocalStorage behaviour.
    const guestTrack = [title, artist];
    const updatedPlaylist = [...savedPlaylist, guestTrack];
    setSavedPlaylist(updatedPlaylist);
    localStorage.setItem("moodifySavedPlaylist", JSON.stringify(updatedPlaylist));
  }

  async function removeSavedSong(song) {
    const user = readLocalJSON("moodifyUser", null);

    // Registered users remove the song from MySQL first.
    if (user?.user_id && song.song_id) {
      try {
        const response = await fetch(
          `http://localhost:5000/api/playlist/${user.user_id}/${song.song_id}`,
          { method: "DELETE" }
        );
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to remove song.");
        }
      } catch (error) {
        console.error("Remove song error:", error);
        alert(error.message || "Could not remove song. Please check your backend.");
        return;
      }
    }

    const updatedPlaylist = savedPlaylist.filter(
      (saved) => !(saved[0] === song[0] && saved[1] === song[1])
    );
    setSavedPlaylist(updatedPlaylist);

    // Only guest playlists are stored locally. Registered playlists live in MySQL.
    if (!user?.user_id) {
      localStorage.setItem("moodifySavedPlaylist", JSON.stringify(updatedPlaylist));
    }
  }

  function showSongs(language) {
    if (!currentMood) {
      alert("Choose your mood first!");
      return;
    }

    const playlist = songs[currentMood]?.[language] || [];

    setSelectedLanguage(language);
    setSelectedSongs(playlist);

    setTimeout(() => {
      document.getElementById("songs")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  }

  const hasSongs = selectedSongs.length > 0;

  const allSongs = Object.entries(songs).flatMap(([mood, languages]) =>
    Object.entries(languages).flatMap(([language, tracks]) =>
      tracks.map(([title, artist]) => ({ title, artist, mood, language }))
    )
  );

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const searchResults = normalizedSearch
    ? allSongs
        .filter((song) =>
          `${song.title} ${song.artist} ${song.mood} ${song.language}`
            .toLowerCase()
            .includes(normalizedSearch)
        )
        .filter(
          (song, index, results) =>
            results.findIndex(
              (item) =>
                item.title === song.title && item.artist === song.artist
            ) === index
        )
    : [];

  const mostPlayedSong = getTopEntry(listeningStats.songCounts);
  const favouriteArtist = getTopEntry(listeningStats.artistCounts);
  const mostSelectedMood = getTopEntry(listeningStats.moodSelections);

  const moodStats = Object.entries(listeningStats.moodSelections || {}).sort(
    (a, b) => b[1] - a[1]
  );

  const maxMoodCount = Math.max(
    1,
    ...moodStats.map(([, count]) => count)
  );

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon">M</div>
          <span>MOODIFY</span>
        </div>

        <div className="nav-links">
          <a href="#home" className="active-link">Home</a>
          <a href="#moods">Moods</a>
          <a href="#searchSongs">Search Songs</a>
          <a href="#songs">Discover</a>
          <a href="#myPlaylist">My Playlist</a>
          <a href="#myActivity">My Activity</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <a href="#moods" className="nav-button">Find My Music</a>
          <button
            type="button"
            className="logout-button"
            onClick={() => {
              localStorage.removeItem("moodifyLoggedIn");
              localStorage.removeItem("moodifyUser");
              setSavedPlaylist(readLocalJSON("moodifySavedPlaylist", []));
              setIsLoggedIn(false);
            }}
          >
            Log out
          </button>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="hero-small">♪ MUSIC FOR EVERY FEELING</p>

          <h1>
            Find the <span>Sound</span>
            <br />
            that fits you.
          </h1>

          <div className="hero-buttons">
            <a href="#moods" className="primary-btn">
              Choose your mood <span>→</span>
            </a>

            <a href="#songs" className="secondary-btn">
              Explore music
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>5</strong>
              <span>Moods</span>
            </div>
            <div>
              <strong>3</strong>
              <span>Languages</span>
            </div>
            <div>
              <strong>90+</strong>
              <span>Songs</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MOODS ================= */}
      <section className="moods-section" id="moods">
        <div className="section-heading">
          <div>
            <p className="mini-title">PICK YOUR VIBE</p>
            <h2>
              How are you <span>feeling?</span>
            </h2>
          </div>

          <p className="heading-description">
            Your mood changes. Your playlist should too.
          </p>
        </div>

        <div className="mood-grid">
          {moods.map((mood) => (
            <div
              key={mood.key}
              className={`mood-card ${mood.className} ${
                currentMood === mood.key ? "active" : ""
              }`}
              onClick={() => selectMood(mood.key)}
            >
              <div className="mood-content">
                <span>{mood.number}</span>
                <h3>{mood.title || mood.key}</h3>
                <p>{mood.description}</p>
              </div>

              <div className="arrow">→</div>
            </div>
          ))}
        </div>

        {/* ================= LANGUAGE SELECTION ================= */}
        <div
          className="language-area"
          id="languageBox"
          style={{ display: currentMood ? "block" : "none" }}
        >
          <h2>What do you want to hear?</h2>

          <p className="selected-text">
            Mood selected:{" "}
            <span id="selectedMood">{currentMood || "None"}</span>
          </p>

          <div className="language-buttons">
            {["Hindi", "English", "Punjabi"].map((language) => (
              <button
                key={language}
                onClick={() => showSongs(language)}
                className={
                  selectedLanguage === language ? "selected-language" : ""
                }
              >
                <span>
                  <small>LISTEN IN</small>
                  {language}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SEARCH SONGS ================= */}
      <section className="search-section" id="searchSongs">
        <div className="songs-top">
          <div>
            <p className="mini-title">FIND YOUR FAVOURITE</p>
            <h2>
              Search <span>Songs.</span>
            </h2>
          </div>

          <p>Search by song title, artist, mood, or language.</p>
        </div>

        <label className="song-search-box">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Try ‘Channa Mereya’ or ‘Arijit Singh’..."
            aria-label="Search songs by title, artist, mood, or language"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </label>

        {normalizedSearch && (
          <>
            <p className="search-result-count">
              {searchResults.length}{" "}
              {searchResults.length === 1 ? "result" : "results"} found
            </p>

            {searchResults.length === 0 ? (
              <div className="empty-music search-empty">
                <div className="empty-circle">♪</div>
                <h3>No songs found.</h3>
                <p>Try another song title, artist, mood, or language.</p>
              </div>
            ) : (
              <div className="song-list">
                {searchResults.map((song, index) => {
                  const saved = savedPlaylist.some(
                    (item) =>
                      item[0] === song.title && item[1] === song.artist
                  );

                  return (
                    <div
                      className="song-card"
                      key={`${song.title}-${song.artist}`}
                    >
                      <div className="song-info">
                        <span className="song-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3>{song.title}</h3>
                          <p>
                            {song.artist} · {song.mood} · {song.language}
                          </p>
                        </div>
                      </div>

                      <div className="song-actions">
                        <button
                          type="button"
                          className="demo-play-button"
                          onClick={() => recordPlay(song)}
                        >
                          ▶ Play
                        </button>

                        <button
                          type="button"
                          className="save-song-button"
                          onClick={() => saveSong(song)}
                        >
                          {saved ? "✓ Saved" : "+ Save"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
        )}
      </section>

      {/* ================= SONG RESULTS ================= */}
      <section className="songs-section" id="songs">
        <div className="songs-top">
          <div>
            <p className="mini-title">MADE FOR YOUR MOMENT</p>

            <h2 id="songHeading">
              {hasSongs ? (
                <>
                  {currentMood} <span>{selectedLanguage} Mix.</span>
                </>
              ) : (
                <>
                  Your <span>soundtrack.</span>
                </>
              )}
            </h2>
          </div>

          <p id="songMessage">
            {hasSongs
              ? `A playlist selected for your ${currentMood.toLowerCase()} mood. Turn it up and enjoy.`
              : "Choose your mood and language and your recommendations will appear here."}
          </p>
        </div>

        <div id="songList" className="song-list">
          {!hasSongs ? (
            <div className="empty-music">
              <div className="empty-circle">♪</div>
              <h3>Your music is waiting.</h3>
              <p>Pick a mood above to discover your playlist.</p>
            </div>
          ) : (
            selectedSongs.map((song, index) => (
              <div className="song-card" key={`${song[0]}-${index}`}>
                <div className="song-info">
                  <span className="song-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{song[0]}</h3>
                    <p>{song[1]}</p>
                  </div>
                </div>

                <div className="song-actions">
                  <button
                    type="button"
                    className="demo-play-button"
                    onClick={() => recordPlay(song, currentMood, selectedLanguage)}
                  >
                    ▶ Play
                  </button>

                  <button
                    type="button"
                    className="save-song-button"
                    aria-label={`Save ${song[0]} to your playlist`}
                    onClick={() => saveSong(song, currentMood, selectedLanguage)}
                  >
                    {savedPlaylist.some(
                      (saved) =>
                        saved[0] === song[0] && saved[1] === song[1]
                    )
                      ? "✓ Saved"
                      : "+ Save"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ================= SAVED PLAYLIST ================= */}
      <section className="saved-playlist-section" id="myPlaylist">
        <div className="songs-top">
          <div>
            <p className="mini-title">YOUR PERSONAL COLLECTION</p>
            <h2>
              My <span>Playlist.</span>
            </h2>
          </div>

          <p id="savedPlaylistCount">
            {playlistLoading
              ? "Loading your playlist..."
              : `${savedPlaylist.length} saved ${savedPlaylist.length === 1 ? "song" : "songs"}`}
          </p>
        </div>

        {playlistLoading ? (
          <div className="empty-music">
            <div className="empty-circle">♫</div>
            <h3>Loading your playlist...</h3>
          </div>
        ) : savedPlaylist.length === 0 ? (
          <div className="empty-music">
            <div className="empty-circle">♫</div>
            <h3>Your playlist is empty.</h3>
            <p>
              Choose a mood, then press “+ Save” beside any song to keep it
              here.
            </p>
          </div>
        ) : (
          <div className="song-list">
            {savedPlaylist.map((song, index) => (
              <div className="song-card" key={`${song[0]}-${index}`}>
                <div className="song-info">
                  <span className="song-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{song[0]}</h3>
                    <p>{song[1]}</p>
                  </div>
                </div>

                <div className="song-actions">
                  <button
                    type="button"
                    className="demo-play-button"
                    onClick={() => recordPlay(song)}
                  >
                    ▶ Play
                  </button>

                  <button
                    type="button"
                    className="remove-song-button"
                    onClick={() => removeSavedSong(song)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ================= MY ACTIVITY ================= */}
      <section className="activity-section" id="myActivity">
        <div className="activity-heading">
          <div>
            <p className="mini-title">YOUR MUSIC JOURNEY</p>
            <h2>
              My <span>Activity.</span>
            </h2>
          </div>
          <p>Your listening history and music preferences, all in one place.</p>
        </div>

        {/* LISTENING STATISTICS */}
        <div className="activity-subheading">
          <div>
            <p className="mini-title">YOUR NUMBERS</p>
            <h3>Listening Statistics</h3>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon">♫</span>
            <p>Total Songs Played</p>
            <strong>{listeningStats.totalPlays || 0}</strong>
            <small>Demo play actions recorded</small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">★</span>
            <p>Most Played Song</p>
            <strong className="stat-feature">
              {mostPlayedSong
                ? mostPlayedSong[0].split("|||")[0]
                : "Not available yet"}
            </strong>
            <small>
              {mostPlayedSong
                ? `${mostPlayedSong[1]} plays`
                : "Play a song to see your favourite"}
            </small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">♫</span>
            <p>Favourite Artist</p>
            <strong className="stat-feature">
              {favouriteArtist ? favouriteArtist[0] : "Not available yet"}
            </strong>
            <small>
              {favouriteArtist
                ? `${favouriteArtist[1]} plays`
                : "Your top artist will appear here"}
            </small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">♥</span>
            <p>Most Selected Mood</p>
            <strong className="stat-feature">
              {mostSelectedMood ? mostSelectedMood[0] : "Not selected yet"}
            </strong>
            <small>
              {mostSelectedMood
                ? `${mostSelectedMood[1]} selections`
                : "Choose a mood to start tracking"}
            </small>
          </div>

          <div className="stat-card">
            <span className="stat-icon">◷</span>
            <p>Listening Sessions</p>
            <strong>{listeningStats.sessions || 0}</strong>
            <small>Browser sessions counted</small>
          </div>
        </div>

        {/* MOOD BREAKDOWN */}
        <div className="mood-stats-panel">
          <div className="activity-subheading">
            <div>
              <p className="mini-title">YOUR VIBE HISTORY</p>
              <h3>Most Selected Moods</h3>
            </div>
          </div>

          {moodStats.length === 0 ? (
            <p className="activity-empty-text">
              Your mood preferences will appear here after you select a mood.
            </p>
          ) : (
            <div className="mood-stats-list">
              {moodStats.map(([mood, count]) => (
                <div className="mood-stat-row" key={mood}>
                  <div className="mood-stat-label">
                    <span>{mood}</span>
                    <span>{count} selections</span>
                  </div>
                  <div className="mood-stat-track">
                    <div
                      className="mood-stat-fill"
                      style={{
                        width: `${(count / maxMoodCount) * 100}%`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RECENTLY PLAYED */}
        <div className="recently-played-panel">
          <div className="activity-subheading">
            <div>
              <p className="mini-title">PLAY IT AGAIN</p>
              <h3>Recently Played</h3>
            </div>
            <span className="recent-count">
              {recentlyPlayed.length}/10 songs
            </span>
          </div>

          {recentlyPlayed.length === 0 ? (
            <div className="empty-music activity-empty">
              <div className="empty-circle">♫</div>
              <h3>No recently played songs.</h3>
              <p>
                Press the Play button on any song and it will appear here.
              </p>
            </div>
          ) : (
            <div className="song-list">
              {recentlyPlayed.map((song, index) => (
                <div
                  className="song-card"
                  key={`${song.title}-${song.playedAt}-${index}`}
                >
                  <div className="song-info">
                    <span className="song-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{song.title}</h3>
                      <p>
                        {song.artist} · {song.mood} · {song.language}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="demo-play-button"
                    onClick={() =>
                      recordPlay(song, song.mood, song.language)
                    }
                  >
                    ▶ Play Again
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="activity-note">
          Note: MOODIFY currently records demo play actions for project
          evaluation. Actual audio streaming is not enabled.
        </p>
      </section>

      {/* ================= FOOTER ================= */}
      <footer id="about">
        <div className="footer-logo">
          <div className="logo-icon">M</div>
          MOODIFY
        </div>

        <p>Music for every version of you.</p>

        <div className="footer-bottom">
          <span>© 2026 MOODIFY</span>
          <span>Made with ♪ for music lovers</span>
        </div>
      </footer>
    </>
  );
}
export default App;
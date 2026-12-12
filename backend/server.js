const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("MOODIFY Backend is Running!");
});

// TEST MYSQL CONNECTION
app.get("/api/test-db", (req, res) => {
    db.query("SELECT DATABASE() AS database_name", (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "MySQL connected successfully!",
            database: result[0].database_name
        });
    });
});


// ========================================
// USER REGISTRATION
// ========================================

app.post("/api/auth/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const normalizedName = name.trim();
        const normalizedEmail = email.trim().toLowerCase();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email."
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 6 characters."
            });
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [normalizedName, normalizedEmail, hashedPassword],
            (err, result) => {
                if (err) {
                    if (err.code === "ER_DUP_ENTRY") {
                        return res.status(409).json({
                            success: false,
                            message: "This email is already registered."
                        });
                    }

                    console.error("Registration error:", err.message);

                    return res.status(500).json({
                        success: false,
                        message: "Registration failed."
                    });
                }

                res.status(201).json({
                    success: true,
                    message: "Registration successful!",
                    user: {
                        user_id: result.insertId,
                        name: normalizedName,
                        email: normalizedEmail
                    }
                });
            }
        );

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: "Something went wrong."
        });
    }
});


// ========================================
// USER LOGIN
// ========================================

app.post("/api/auth/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Email and password are required."
        });
    }

    const normalizedEmail = email.trim().toLowerCase();

    db.query(
        "SELECT user_id, name, email, password FROM users WHERE email = ?",
        [normalizedEmail],
        async (err, result) => {
            if (err) {
                console.error("Login error:", err.message);

                return res.status(500).json({
                    success: false,
                    message: "Login failed."
                });
            }

            if (result.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });
            }

            const user = result[0];

            const passwordMatch = await bcrypt.compare(
                password,
                user.password
            );

            if (!passwordMatch) {
                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });
            }

            res.json({
                success: true,
                message: "Login successful!",
                user: {
                    user_id: user.user_id,
                    name: user.name,
                    email: user.email
                }
            });
        }
    );
});


// ========================================
// LOAD USER'S SAVED PLAYLIST
// ========================================

app.get("/api/playlist/:userId", (req, res) => {

    const userId = Number(req.params.userId);

    if (!Number.isInteger(userId) || userId <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID."
        });
    }

    const sql = `
        SELECT
            s.song_id,
            s.title,
            s.artist,
            s.language,
            s.mood,
            s.cover_url,
            s.audio_url,
            ss.saved_at
        FROM saved_songs ss
        JOIN songs s ON ss.song_id = s.song_id
        WHERE ss.user_id = ?
        ORDER BY ss.saved_at DESC
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {
            console.error("Load playlist error:", err.message);

            return res.status(500).json({
                success: false,
                message: "Unable to load playlist."
            });
        }

        res.json({
            success: true,
            playlist: result
        });
    });
});


// ========================================
// SAVE SONG TO USER'S PLAYLIST
// ========================================

app.post("/api/playlist/save", (req, res) => {

    const {
        userId,
        title,
        artist,
        language,
        mood,
        cover_url,
        audio_url
    } = req.body;

    if (
        !Number.isInteger(Number(userId)) ||
        Number(userId) <= 0 ||
        !title ||
        !artist ||
        !language ||
        !mood
    ) {
        return res.status(400).json({
            success: false,
            message: "User ID, title, artist, language and mood are required."
        });
    }

    // First check whether the song already exists.
    db.query(
        "SELECT song_id FROM songs WHERE title = ? AND artist = ? LIMIT 1",
        [title.trim(), artist.trim()],
        (err, result) => {

            if (err) {
                console.error("Song search error:", err.message);

                return res.status(500).json({
                    success: false,
                    message: "Unable to find song."
                });
            }

            const saveToPlaylist = (songId) => {

                // INSERT IGNORE prevents duplicate saved songs
                // when the unique user_id + song_id constraint exists.

                db.query(
                    `INSERT IGNORE INTO saved_songs (user_id, song_id)
                     VALUES (?, ?)`,
                    [Number(userId), songId],
                    (saveError, saveResult) => {

                        if (saveError) {
                            console.error("Save song error:", saveError.message);

                            return res.status(500).json({
                                success: false,
                                message: "Unable to save song."
                            });
                        }

                        res.json({
                            success: true,
                            message: saveResult.affectedRows === 0
                                ? "Song is already in your playlist."
                                : "Song saved successfully!",
                            song_id: songId
                        });
                    }
                );
            };

            // Song already exists in songs table.
            if (result.length > 0) {
                return saveToPlaylist(result[0].song_id);
            }

            // Song does not exist, so insert it first.
            db.query(
                `INSERT INTO songs
                (title, artist, language, mood, cover_url, audio_url)
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    title.trim(),
                    artist.trim(),
                    language,
                    mood,
                    cover_url || null,
                    audio_url || null
                ],
                (insertError, insertResult) => {

                    if (insertError) {
                        console.error("Song insertion error:", insertError.message);

                        return res.status(500).json({
                            success: false,
                            message: "Unable to add song to database."
                        });
                    }

                    saveToPlaylist(insertResult.insertId);
                }
            );
        }
    );
});


// ========================================
// REMOVE SONG FROM USER'S PLAYLIST
// ========================================

app.delete("/api/playlist/:userId/:songId", (req, res) => {

    const userId = Number(req.params.userId);
    const songId = Number(req.params.songId);

    if (
        !Number.isInteger(userId) ||
        userId <= 0 ||
        !Number.isInteger(songId) ||
        songId <= 0
    ) {
        return res.status(400).json({
            success: false,
            message: "Invalid user ID or song ID."
        });
    }

    db.query(
        "DELETE FROM saved_songs WHERE user_id = ? AND song_id = ?",
        [userId, songId],
        (err, result) => {

            if (err) {
                console.error("Remove song error:", err.message);

                return res.status(500).json({
                    success: false,
                    message: "Unable to remove song."
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Song was not found in your playlist."
                });
            }

            res.json({
                success: true,
                message: "Song removed successfully!"
            });
        }
    );
});


// ========================================
// START SERVER
// ========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`MOODIFY server running on port ${PORT}`);
});
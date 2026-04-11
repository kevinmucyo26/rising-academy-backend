-- Add session_players table for tracking player registration and attendance

-- Create session_players table
CREATE TABLE IF NOT EXISTS session_players (
    session_id UUID REFERENCES training_sessions(id) ON DELETE CASCADE,
    player_id UUID REFERENCES players(id) ON DELETE CASCADE,
    status VARCHAR(20) DEFAULT 'registered' CHECK (status IN ('registered', 'present', 'absent', 'excused')),
    registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    marked_at TIMESTAMP WITH TIME ZONE,
    PRIMARY KEY (session_id, player_id)
);

-- Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_session_players_session_id ON session_players(session_id);
CREATE INDEX IF NOT EXISTS idx_session_players_player_id ON session_players(player_id);
CREATE INDEX IF NOT EXISTS idx_session_players_status ON session_players(status);

-- Success message
DO $$
BEGIN
    RAISE NOTICE 'Session players table created successfully!';
    RAISE NOTICE 'This table tracks player registration and attendance for training sessions.';
END $$;

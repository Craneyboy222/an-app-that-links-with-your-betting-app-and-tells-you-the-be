/* Indexes migration */

CREATE INDEX idx_users_username ON Users(username);
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_bets_user_id ON Bets(user_id);
CREATE INDEX idx_recommendations_bet_id ON Recommendations(bet_id);
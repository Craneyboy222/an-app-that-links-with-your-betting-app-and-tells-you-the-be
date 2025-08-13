/* Constraints migration */

ALTER TABLE Bets
ADD CONSTRAINT chk_bet_status CHECK (status IN ('pending', 'won', 'lost', 'cash-out'));

ALTER TABLE Recommendations
ADD CONSTRAINT chk_confidence_score CHECK (confidence_score >= 0 AND confidence_score <= 100);
class Game:
    def __init__(self, team1, team2, score):
        self.team1 = team1
        self.team2 = team2
        self.score = score  # score should be a tuple like (10, 8)

    def winner(self):
        if self.score[0] > self.score[1]:
            return self.team1
        elif self.score[1] > self.score[0]:
            return self.team2
        else:
            return "Draw"

    def get_score_summary(self):
        return f"{self.team1}: {self.score[0]} - {self.team2}: {self.score[1]}"

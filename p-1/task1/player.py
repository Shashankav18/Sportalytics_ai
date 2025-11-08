class Player:
    def __init__(self, name, position):
        self.name = name
        self.position = position
        self.stats = {}

    def add_stat(self, stat_name, value):
        if stat_name in self.stats:
            self.stats[stat_name] += value
        else:
            self.stats[stat_name] = value

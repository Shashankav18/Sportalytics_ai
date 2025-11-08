import numpy as np

# Create a 2D array: [ [goals, assists], ... for 5 games ]
team_performance = np.array([
    [2, 1],   # Game 1
    [3, 0],   # Game 2
    [1, 2],   # Game 3
    [4, 3],   # Game 4
    [2, 1]    # Game 5
])

# Calculate totals
total_goals = np.sum(team_performance[:, 0])
total_assists = np.sum(team_performance[:, 1])

print("Team Performance (Goals, Assists):\n", team_performance)
print(f"Total Goals: {total_goals}")
print(f"Total Assists: {total_assists}")

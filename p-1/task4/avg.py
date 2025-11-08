# Example: group by Sport and compute average Age, Height, Weight
grouped = df.groupby("Sport")[["Age", "Height", "Weight"]].mean().reset_index()
print(grouped.sort_values("Age", ascending=False).head())

# Example: group by Medal type and count occurrences
medal_counts = df.groupby("Medal")["Athlete"].count().reset_index(name="Count")
print(medal_counts)

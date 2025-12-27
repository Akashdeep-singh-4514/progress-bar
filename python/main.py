import time
import sys

for i in range(11):
    # Print the progress on the same line
    print(f"\rProgress: {"-"*i}", end="", flush=True)
    time.sleep(0.5)

# Print a final newline character to move the prompt to the next line
print()
print("Done!")

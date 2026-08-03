count = 10

def sum():
    global count
    count += 5
    return count

print(count)
print(sum())
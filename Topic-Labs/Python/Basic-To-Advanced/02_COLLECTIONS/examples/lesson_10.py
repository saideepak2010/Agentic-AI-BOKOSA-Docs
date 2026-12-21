def squares(n):
    for x in range(n):yield x*x
print(list(squares(5)))

import sqlite3
with sqlite3.connect(":memory:") as db:
    db.execute("CREATE TABLE tasks(name TEXT)")
    db.execute("INSERT INTO tasks VALUES (?)",("learn",))
    print(db.execute("SELECT * FROM tasks").fetchall())

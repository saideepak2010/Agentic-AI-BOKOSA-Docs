from pathlib import Path
from tempfile import TemporaryDirectory
with TemporaryDirectory() as d:
    p=Path(d)/"note.txt"
    p.write_text("hello",encoding="utf-8")
    print(p.read_text(encoding="utf-8"))

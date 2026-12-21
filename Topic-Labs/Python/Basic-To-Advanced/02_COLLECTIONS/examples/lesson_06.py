import json
record={"name":"Sai","score":90}
print(json.loads(json.dumps(record)).get("name"))

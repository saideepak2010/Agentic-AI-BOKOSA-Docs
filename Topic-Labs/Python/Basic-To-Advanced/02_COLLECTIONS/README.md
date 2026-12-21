# 02 Collections

## Big picture in simple English

Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

## Lesson 1: Lists and indexing

**What is it?** Lists and indexing is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
items=[1,2,3,4]
print(items[1:3],items[::-1],[x*x for x in items])
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to lists and indexing.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 2: Tuples and unpacking

**What is it?** Tuples and unpacking is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to tuples and unpacking.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 3: Sets and uniqueness

**What is it?** Sets and uniqueness is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to sets and uniqueness.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 4: Dictionaries and get

**What is it?** Dictionaries and get is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
import json
record={"name":"Sai","score":90}
print(json.loads(json.dumps(record)).get("name"))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to dictionaries and get.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 5: List comprehensions

**What is it?** List comprehensions is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
items=[1,2,3,4]
print(items[1:3],items[::-1],[x*x for x in items])
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to list comprehensions.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 6: Dictionary comprehensions

**What is it?** Dictionary comprehensions is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
import json
record={"name":"Sai","score":90}
print(json.loads(json.dumps(record)).get("name"))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to dictionary comprehensions.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 7: Slicing

**What is it?** Slicing is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
items=[1,2,3,4]
print(items[1:3],items[::-1],[x*x for x in items])
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to slicing.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 8: Functions args kwargs

**What is it?** Functions args kwargs is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to functions args kwargs.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 9: Closures and scope

**What is it?** Closures and scope is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to closures and scope.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 10: Generators and iterators

**What is it?** Generators and iterators is part of this module. Collections store many values. Lists preserve order and can change. Tuples are immutable. Sets remove duplicates. Dictionaries map keys to values. Choose based on lookup, ordering and mutation needs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def squares(n):
    for x in range(n):yield x*x
print(list(squares(5)))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to generators and iterators.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Official documentation and recent guidance

- Python: https://docs.python.org/3/tutorial/
- FastAPI modular apps: https://fastapi.tiangolo.com/tutorial/bigger-applications/
- FastAPI dependencies: https://fastapi.tiangolo.com/tutorial/dependencies/
- Agno AgentOS: https://docs.agno.com/agent-os/overview
- Agno teams: https://docs.agno.com/agent-os/studio/teams.md
- LangGraph Graph API: https://docs.langchain.com/oss/python/langgraph/graph-api
- LangGraph persistence: https://docs.langchain.com/oss/python/langgraph/persistence
- LangGraph interrupts: https://docs.langchain.com/oss/python/langgraph/interrupts
- LangGraph streaming: https://docs.langchain.com/oss/python/langgraph/streaming

Framework APIs can change. The examples target current documented patterns, but framework-specific examples require matching installed versions. In-memory examples are learning demos, not production deployments.

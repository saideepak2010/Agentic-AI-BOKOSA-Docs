from typing_extensions import TypedDict
from langgraph.graph import StateGraph, START, END
class S(TypedDict): value:int
def step(s:S):return {"value":s["value"]+1}
b=StateGraph(S);b.add_node("step",step);b.add_edge(START,"step");b.add_edge("step",END)
print(b.compile().invoke({"value":1}))

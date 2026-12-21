from agno.agent import Agent
from agno.workflow import Workflow
w=Workflow(name="Draft review",steps=[Agent(name="Draft"),Agent(name="Review")])
print(w.name)

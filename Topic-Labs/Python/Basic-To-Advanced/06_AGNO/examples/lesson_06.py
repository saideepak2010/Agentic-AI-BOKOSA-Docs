from agno.agent import Agent
from agno.os import AgentOS
os=AgentOS(agents=[Agent(name="Helper")])
app=os.get_app()
print(type(app).__name__)

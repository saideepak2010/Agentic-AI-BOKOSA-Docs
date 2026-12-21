from agno.agent import Agent
from agno.db.sqlite import SqliteDb
from agno.models.openai import OpenAIResponses
from agno.os import AgentOS

agent = Agent(
    id="support-agent",
    name="Support Agent",
    model=OpenAIResponses(id="gpt-5.4"),
    instructions="Answer support questions clearly and do not invent account details.",
)
agent_os = AgentOS(agents=[agent], db=SqliteDb(db_file="agents.db"))
app = agent_os.get_app()

if __name__ == "__main__":
    agent_os.serve(app="agno_app:app", reload=True)

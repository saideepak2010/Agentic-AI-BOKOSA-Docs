from agno.agent import Agent
from agno.models.openai import OpenAIResponses
a=Agent(model=OpenAIResponses(id="gpt-5.4"),instructions="Explain simply")
# Set OPENAI_API_KEY before calling a.run("Hello")
print(a.name)

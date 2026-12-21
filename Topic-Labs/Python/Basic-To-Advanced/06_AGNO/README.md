# 06 Agno

## Big picture in simple English

Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

## Lesson 1: Agent and model

**What is it?** Agent and model is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from agno.agent import Agent
from agno.models.openai import OpenAIResponses
a=Agent(model=OpenAIResponses(id="gpt-5.4"),instructions="Explain simply")
# Set OPENAI_API_KEY before calling a.run("Hello")
print(a.name)
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to agent and model.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 2: Python functions as tools

**What is it?** Python functions as tools is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def search_knowledge(question,documents):
    words=set(question.lower().split())
    return sorted(documents,key=lambda d:len(words & set(d.lower().split())),reverse=True)
print(search_knowledge("agent tools",["agent tools","python loops"]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to python functions as tools.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 3: Agent instructions

**What is it?** Agent instructions is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from agno.agent import Agent
from agno.models.openai import OpenAIResponses
a=Agent(model=OpenAIResponses(id="gpt-5.4"),instructions="Explain simply")
# Set OPENAI_API_KEY before calling a.run("Hello")
print(a.name)
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to agent instructions.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 4: Teams and coordination

**What is it?** Teams and coordination is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from agno.agent import Agent
from agno.team import Team
team=Team(name="Review",members=[Agent(name="Writer"),Agent(name="Editor")])
print(team.name)
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to teams and coordination.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 5: Workflow steps

**What is it?** Workflow steps is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from agno.agent import Agent
from agno.workflow import Workflow
w=Workflow(name="Draft review",steps=[Agent(name="Draft"),Agent(name="Review")])
print(w.name)
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to workflow steps.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 6: AgentOS FastAPI runtime

**What is it?** AgentOS FastAPI runtime is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
from agno.agent import Agent
from agno.os import AgentOS
os=AgentOS(agents=[Agent(name="Helper")])
app=os.get_app()
print(type(app).__name__)
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to agentos fastapi runtime.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 7: Sessions and persistence

**What is it?** Sessions and persistence is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def search_knowledge(question,documents):
    words=set(question.lower().split())
    return sorted(documents,key=lambda d:len(words & set(d.lower().split())),reverse=True)
print(search_knowledge("agent tools",["agent tools","python loops"]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to sessions and persistence.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 8: Knowledge and RAG

**What is it?** Knowledge and RAG is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def search_knowledge(question,documents):
    words=set(question.lower().split())
    return sorted(documents,key=lambda d:len(words & set(d.lower().split())),reverse=True)
print(search_knowledge("agent tools",["agent tools","python loops"]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to knowledge and rag.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 9: Tracing and safety

**What is it?** Tracing and safety is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def search_knowledge(question,documents):
    words=set(question.lower().split())
    return sorted(documents,key=lambda d:len(words & set(d.lower().split())),reverse=True)
print(search_knowledge("agent tools",["agent tools","python loops"]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to tracing and safety.

**Think deeper:** When is this approach useful? What happens under heavy load? What should happen if a dependency fails?

## Lesson 10: Production deployment

**What is it?** Production deployment is part of this module. Agno organizes agents, tools, teams and workflows. AgentOS is a FastAPI-based runtime for serving these components. Models may require API keys and incur costs. Tools must have narrow permissions and validated inputs.

**Why learn it?** It helps you understand, build, or maintain a real Python application. In interviews, explain the input, the output, the trade-off and the failure cases.

**Example to copy:**

```python
def search_knowledge(question,documents):
    words=set(question.lower().split())
    return sorted(documents,key=lambda d:len(words & set(d.lower().split())),reverse=True)
print(search_knowledge("agent tools",["agent tools","python loops"]))
```

**Read the code:** Identify the input, follow the execution from top to bottom, and explain the output in your own words.

**Practice:** Change the input and predict the result. Add an empty-input test, an invalid-input test and a realistic use case related to production deployment.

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

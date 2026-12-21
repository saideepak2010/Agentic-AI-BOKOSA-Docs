docs=["Python language","LangGraph state graph","Agno agent tools"]
q=set("agent tools".split())
print(max(docs,key=lambda d:len(q & set(d.lower().split()))))

def search_knowledge(question,documents):
    words=set(question.lower().split())
    return sorted(documents,key=lambda d:len(words & set(d.lower().split())),reverse=True)
print(search_knowledge("agent tools",["agent tools","python loops"]))

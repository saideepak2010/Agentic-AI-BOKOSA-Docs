def summarize(values):
    return {"count":len(values),"total":sum(values),"average":sum(values)/len(values) if values else 0}
print(summarize([2,4,6]))

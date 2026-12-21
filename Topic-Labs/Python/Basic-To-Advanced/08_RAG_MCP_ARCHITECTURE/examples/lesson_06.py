records=[{"tenant":"A","value":1},{"tenant":"B","value":2}]
def filter_tenant(tenant):return [r for r in records if r["tenant"]==tenant]
print(filter_tenant("A"))

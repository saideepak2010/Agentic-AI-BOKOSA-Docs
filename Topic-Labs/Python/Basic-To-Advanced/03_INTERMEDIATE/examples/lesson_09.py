from functools import wraps
def traced(fn):
    @wraps(fn)
    def run(*a,**kw):
        print("call",fn.__name__)
        return fn(*a,**kw)
    return run
@traced
def add(a,b):return a+b
print(add(2,3))

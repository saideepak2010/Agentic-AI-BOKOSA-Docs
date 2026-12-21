from langgraph.types import interrupt
def approve(state):
    decision=interrupt("Approve?")
    return {"approved":decision}
print("Use inside compiled graph with checkpointer and thread_id")

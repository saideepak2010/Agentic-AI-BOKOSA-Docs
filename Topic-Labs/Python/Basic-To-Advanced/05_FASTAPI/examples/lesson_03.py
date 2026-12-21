from pydantic import BaseModel, Field
class Item(BaseModel):
    name: str = Field(min_length=1)
    price: float = Field(ge=0)
print(Item(name="Book",price=12).model_dump())

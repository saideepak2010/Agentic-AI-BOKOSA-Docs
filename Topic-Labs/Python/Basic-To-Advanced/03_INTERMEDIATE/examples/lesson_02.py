from dataclasses import dataclass
@dataclass
class Product:
    name:str
    price:float
print(Product("Book",12.5))

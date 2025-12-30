
num = -5
# abs("ashajsh") # 5
int.__abs__(num) # 5
num.__abs__() # 5
numbers = [1, 2, 3]
num_iter = numbers.__iter__()
print(num_iter)
print(next(num_iter))
print(num_iter.__next__())
print(next(num_iter))

# 1. use case of for
# 2. iter class and its dunder method call for next
# 3. how to stop iteration/check if next available or not

r = range(10)
val = r.__iter__().__next__()

for value in r:
    print(value)

e = enumerate([1, 2, 3])
val = e.__iter__().__next__()
print(val)

for (index, val) in e:
    print(index)

for val in [1, 2, 3]:
    print(val)

# iterable comprehension
people = [
    { "name": "A", "age": 10 },
    { "name": "B", "age": 11 },
    { "name": "C", "age": 12 },
    { "name": "D", "age": 13 },
]

names = [person["name"] for person in people]
namesElevenPlus = [person["name"] for person in people if person["age"] > 11]
print(namesElevenPlus)

person = {
    "name": "a",
    "age": 20
}

convert = lambda value: str(value) if isinstance(value, int) else bool(value)

print({ 
    key: convert(value) 
    for (key, value) in person.items() 
})

cobol_data = [
    { "name": "description", "description": "color", "color": "price", "price": "name" },
    { "name": "description", "description": "color", "color": "price", "price": "name" },
    { "name": "description", "description": "color", "color": "price", "price": "name" },
    { "name": "description", "description": "color", "color": "price", "price": "name" },
    { "name": "description", "description": "color", "color": "price", "price": "name" },
]

def correct_product_mapping(product):
    return { 
        "name": product["price"], 
        "description": product["name"], 
        "color": product["description"], 
        "price": product["color"] 
    },

print([correct_product_mapping(product) for product in cobol_data])

if __name__ == "__main__":
    print("alpha")
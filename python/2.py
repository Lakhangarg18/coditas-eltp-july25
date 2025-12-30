integer: int = 10
print(type(integer)) # <class 'int'>

decimal: float = 10.5
print(type(decimal))

single_quoted_string: str = 'this is a string'
print(type(single_quoted_string))

double_quoted_string: str = "this is also a string"
print(type(double_quoted_string))

doc_string: str = """line 1
line 2"""
print(type(doc_string))

# bool
is_hungry = True
is_bored = False
print(type(is_hungry))

# None
# NEVER DO THIS EXPLICITLY
brains = None
print(type(brains))

# list
# collection of elements of any datatypes
# separated by , and enclosed in []
numbers = [1, 2, 3 ,4 ,5]
person = [
    "Aniruddha",
    27,
    None,
    False,
    [1, 2, 3, 4, 5],
    (1, 2, 3, 4, 5)
]

# tuples 
# collection of elements of any datatypes
# separated by , and enclosed in ()
person_tuple = (
    "Aniruddha",
    27,
    None,
    False,
    [1, 2, 3, 4, 5],
    (1, 2, 3, 4, 5)
)

# dicts
# collection of key: value pairs, separated by ,
# enclosed in {}
person_dict = {
    "name": "Aniruddha",
    "age": 27,
    "is_hungry": True,
    "brains": None,
    "friends": ["A", "B", "C"],
    "hobbies": ("Chess", "Badminton", "Reading"),
    "address": {
        "city": "Pune",
        "country": "India"
    }
}

def greet():
    print('heloooooo')

print(type(greet))


# datatypes
# conditional
# operators
# fns
# exception handling
# strings - numbers - tuples - list - dict
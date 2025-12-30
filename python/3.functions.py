# def custom_map(input_list, modifier_fn):
#     modified_list = []
#     for index in range(len(input_list)):
#         element = input_list[index]
#         modified_elem = modifier_fn(element, index)
#         modified_list.append(modified_elem)
    
#     return modified_list

# def to_string(elem, index):
#     if(index % 2 == 0):
#         return elem
#     return str(elem)

# custom_map([1, 2, 3, 4, 5], to_string)
# custom_map([[], [], [], []], to_string)

# def custom_filter(input_list, predicate):
#     filtered_list = []
#     for index in range(len(input_list)):
#         element = input_list[index]
#         if(predicate(element, index)):
#             filtered_list.append(element)
    
#     return filtered_list


# def custom_reduce(input_list, reducer, initial_value = None):
#     if(len(input_list) == 0):
#         return
#     result = input_list[0] if initial_value == None else initial_value
#     starting_index = 1 if initial_value == None else 0

#     for index in range(starting_index, len(input_list)):
#         element = input_list[index]
#         result = reducer(result, element)

#     return result

# def sum(acc, elem):
#     return acc + elem

# custom_reduce([1, 2, 3], sum, 10)
# custom_reduce([1, 2, 3], sum)

# products = [
#     { "name": "TV", "price": 4000, "color": "BLACK" },
#     { "name": "Remote", "price": 40, "color": "BLACK" },
#     { "name": "Chair", "price": 400, "color": "MAROON" },
#     { "name": "Charger", "price": 300, "color": "WHITE" },
# ]

# # using custom_reduce get the result as following:
# # { "BLACK": 2, "MAROON": 1, "WHITE": 1 }

# def color_count(acc, product):
#     key = product["color"]
#     # BLACK | MAROON | WHITE
#     # acc = { "BLACK": 2, "MAROON": 1 }
#     # product = { "name": "Charger", "price": 300, "color": "WHITE" }
#     if(key in acc):
#         acc[key] += 1
#     else:
#         acc[key] = 1
#     # { "BLACK": 2, "MAROON": 1, "WHITE": 1 }
#     return acc

# custom_reduce(products, color_count, {})


# def add(n1, n2):
#     return n1 + n2

# add(6, 5) # positional
# add(n2=6, n1=7) # keyword
# add(7, n2=8) # combination

# def add_all(n1, n2, n3, n4):
#     return n1 + n2 + n3 + n4

# add_all(7, n2=3, n4=1, n3=2)

# def custom_print(value, /, value2, *, pad=None):
#     print(f"{pad}{value}{pad}")

# custom_print # REFERENCE

# cp = custom_print
# cp()

# def greet(callback):
#     message = callback()
#     print(message)


# args, kwargs

person = [
    {"name": "Aniruddha"},
    {"age": 27},
    { "address": "1235680" }
]

name, *age = person
print(name, age)

def add_all(*args, **kwargs):
    pass
    # print(args, n1, n2, n3, kwargs)

add_all(1,2,34,4,5,6,7,7,8, n3=5, chair="asbasb", config={ "url": 'ajskhdkjsa' })

def something():
    x = 5



print((lambda:print("abcd"))())

add = lambda *args, **kwargs: (args, kwargs)
jod = add
addition = add(5, 6)

lambda p1, /, m1, *, kw1: print("all combinations")
lambda:print("abcd")
import json

class Building:
    def __init__(self, stories):
        # self = this
        self.stories = stories

    def sell_flat(self):
        print("selling a flat")

    @classmethod
    def from_json(cls, json_str):
        building_dict = json.loads(json_str)
        return cls(**building_dict)
        
b = { "stories": 5 }
building = Building(**b)
building.stories # 5
building.sell_flat()
Building.sell_flat(10)

def sell_flat(obj):
    obj.sell_flat()

sell_flat(building)
        


b = Building.from_json("")


class Array:
    def __init__(self):
        self.arr = []

    @classmethod
    def from_string(cls, str):
        # cls => reference to Array class
        arr = []
        # calls the Arrays constructor
        return cls()
    
Array.from_string("abcd, pqrs")

name = "Aniruddha"
age = 27

student = {
    "name": name,
    "age": age
}

class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

    @classmethod
    def from_dict(cls, student):
        # {
        #     "name": "aniruddha",
        #     "age": 27
        # }
        # cls(name="aniruddha", age=27)
        # cls = Student
        # Student(name="aniruddha", age=27)
        # this gives back an object of class Student
        # return will 'return' this object
        return cls(**student)
    
aniruddha = Student.from_dict(student)




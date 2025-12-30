class Base:
    def __init__(self, arg1):
        self.arg1 = arg1

    def base_method(self):
        print("base method")

class Parent:
    def __init__(self, arg3):
        self.arg3 = arg3

    def parent_method(self):
        print("parent method")

    
class Child(Base, Parent):
    def __init__(self, arg1, arg2):
        # Base.__init__(self, arg1)
        # self.arg1 = Base(arg1).arg1
        super().__init__(arg1)
        # super().__init__(5) DOES NOT WORK
        Parent.__init__(self, 5)
        self.arg2 = arg2

    def cry(self):
        print("waah waahh")
    
child = Child(1, 2)
print(child.arg2)
print(child.arg1)
print(child.arg3)
print(child.base_method())
print(child.parent_method())

child.cry()
Child.cry(child)

Child.cry(5)
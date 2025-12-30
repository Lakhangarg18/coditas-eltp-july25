from one.Mixins.JsonMixin import JsonMixin
from pydantic import BaseModel

class Student(JsonMixin, BaseModel):
    name: str
    roll_number: int
    marks: dict[str, int]

    @property
    def marks(self):
        return self.__marks
    
    @marks.setter
    def marks(self, marks: dict[str, int]):
        for key, value in marks.items():
            if(0 >= value >= 100):
                raise f"{self.name}'s marks for {key} need to be in range 0 to 100"
        self.__marks = marks
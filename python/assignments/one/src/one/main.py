from one.Student.student import Student

def main():
    print("ran using poetry")
    student = Student("Aniruddha", 100, { "math": 99, "english": 87 })
    print(student)
def loan_factory(r):
    def calc(p, n):
        return p * n * r / 100
    
    def update_r(new_r):
        nonlocal r
        r = new_r
    
    return [calc, update_r]

car_loan_calc, update_car_rate = loan_factory(8)
home_loan_calc, update_home_rate = loan_factory(9)
personal_loan_calc, update_personal_rate = loan_factory(10)

print(car_loan_calc(10000, 12)) # 9600
update_car_rate(10)
print(car_loan_calc(10000, 12)) # ???

name = "akshata"
print(name)
def something():
    name = "aniruddha"
    def a():
        nonlocal name

        def b():
            global name
            name = "lkjsadl"
        name = 1
    print(name)

something()
print(name)

def add(n1, n2):
    return n1 + n2

def custom_print(cb):
    def deco(*args, **kwargs):
        print(f"executing {cb.__name__}")
        result = cb(*args, **kwargs)
        print(result)
        print(f"done with {cb.__name__}")
        return result
    return deco

plus = custom_print(add)

add(1, 2)



@custom_print
def subtract(n1, n2):
    return n1 - n2

# subtract = custom_print(subtract)
subtract(1, 2)


# @permit(['HR'])
def delete_user():
    print('user deleted')

def permit(who):
    def deco(cb):
        def handler(*args, user, **kwargs):
            if(user["role"] in who):
                return cb(*args, **kwargs)
            else:
                print("Insufficent Permissions")
        return handler
    return deco

delete_user = permit(['HR'])(delete_user)


# HR

# www.example.com?user=aniruddha&age=20
{ "user": "aniruddha", "age": 20 }
# www.example.com?age=20
{ "age": 20 }
# HR, Admin
@permit(['HR', 'ADMIN'])
def add_user():
    print('user added')

# HR, Admin and Intern
@permit(['HR', 'ADMIN', 'INTERN'])
def modify_profile():
    print('profile modified')

admin = { "role": "ADMIN" }
HR = { "role": "HR" }
intern = { "role": "INTERN" }

delete_user(user=admin)
delete_user(user=HR)
delete_user(user=intern)

# GEC & Closures
# Configurable Decos
# range and enumerate


def extract_query_from_url(cb):
    def handler(*args, url, **kwargs):
        # do something with the url => dont care what
        query = { "name": 'abcd' }
        return cb(*args, query=query, **kwargs)
    return handler

@extract_query_from_url
def get_users(*, query):
    pass

get_users(url="www.example.com?name=abcd")

def manipulate_string(modifier):
    def decorator(cb):
        def handler(string):
            result = cb(string, modifier)
            if len(result) > 5:
                return result[0:5] + "..."
            
            return result
        return handler
    return decorator



@manipulate_string("capitalize")
def capitalize(str, modifier):
    return getattr(str, modifier)()

@manipulate_string("lower")
def lower(str, modifier):
    return getattr(str, modifier)()

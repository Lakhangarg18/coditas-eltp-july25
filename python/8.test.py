def make_private(cls):
    price = None
    class Base(cls):
        def __init__(self, private, *args, **kwargs):
            super().__init__(*args, **kwargs)
            nonlocal price
            price = private
        
        def get_price(self):
            return price
    return Base

@make_private
class Ola:
    def __init__(self, name_of_driver):
        self.name_of_driver = name_of_driver

ola = Ola(20, "Aniruddha")
price = ola.get_price()
name_of_driver = ola.name_of_driver

print(price, name_of_driver)
# 20 Aniruddha

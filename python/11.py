import os
from contextlib import contextmanager

@contextmanager
def my_open(name):
    fd = os.open(name, os.O_CREAT | os.O_WRONLY)  
    yield fd
    os.close(fd)

with my_open("name.txt") as fd:
    os.write(fd, b"Hello via os!")
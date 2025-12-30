# def create_spiral_matrix(num):
#     matrix = []
#     row = 0
#     col = 0
#     direction = "RIGHT"

#     for count in range(1, num ** 2 + 1):
#         if not (row < len(matrix)):
#             matrix.append([0] * num)
        
#         matrix[row][col] = count

#         if direction == "RIGHT":
#             if col == num - 1 or (col < num - 1 and matrix[row][col + 1] != 0):
#                 direction = "DOWN"
#                 row += 1
#                 continue
            
#             col += 1

#         if direction == "DOWN":
#             if row == num - 1 or (row < len(matrix) - 1 and matrix[row + 1][col] != 0):
#                 direction = "LEFT"
#                 col -= 1
#                 continue
            
#             row += 1
        
#         if direction == "LEFT":
#             if col == 0 or (col > 0 and matrix[row][col - 1] != 0):
#                 direction = "UP"
#                 row -= 1
#                 continue
            
#             col -= 1

#         if direction == "UP":
#             if row == 0 or (row > 0 and matrix[row - 1][col] != 0):
#                 direction = "RIGHT"
#                 col += 1
#                 continue
            
#             row -= 1

#     return matrix

# spiral = create_spiral_matrix(12)
# for row in spiral:
#     print(row)

class Event:
    __subscribers = {}
    # {"click": [lambda data: print("1", data), lambda data: print("2", data)]}

    def subscribe(self, event_name, handler):
        # "click" 
        # lambda data: print("2", data)
        if not (event_name in Event.__subscribers):
            Event.__subscribers[event_name] = []

        Event.__subscribers[event_name].append(handler)

    def publish(self, event_name, data):
        # "click"
        # "Something was clicked"
        if not (event_name in Event.__subscribers):
            raise "No such event"
        
        # [lambda data: print("1", data), lambda data: print("2", data)]
        for subscriber in Event.__subscribers[event_name]:
            # lambda data: print("2", data)
            subscriber(data)


event = Event()


event.subscribe("message", lambda data: print("1", data))
event.subscribe("message", lambda data: print("2", data))

event.publish("message", "Something was clicked")

import time
analytics = create_analytics_manager()
analytics["register_fetcher"]("salesData", lambda: (
    time.sleep(0.5),
    [{"userId": 1, "value": 100}, {"userId": 2, "value": 200}]
)[1])

analytics["register_fetcher"]("activityData", lambda: (
    time.sleep(0.3),
    [{"userId": 1, "value": 50}, {"userId": 3, "value": 300}]
)[1])

analytics["run_all"]()
print(analytics["get_stats"]())
fastest = analytics["run_fastest"]()
print("Fastest fetcher result:", fastest)

# {'totalUsers': 3, 'averageValue': 162.5, 'topUser': 3}
# Fastest fetcher result: [{'userId': 1, 'value': 50}, {'userId': 3, 'value': 300}]

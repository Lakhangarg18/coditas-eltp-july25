const publish = {
  subscribers: {},
  on(event, cb) {
    this.subscribers[event] = [...(this.subscribers[event] || []), cb]
  },
  emit(event, data) {
    for(const subscriber of this.subscribers[event]) {
      subscriber(data);
    }
  }
}

publish.on("news", (data) => {
    console.log("1", data);
});

publish.on("news", (data) => {
    console.log("2", data);
});

setInterval(() => {
    publish.emit("news", "this is todays news")
}, 1000);
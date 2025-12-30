interface AnalyticsData {
  userId: number;
  value: number;
}
interface AnalyticsManager {
  registerFetcher: (event: string, cb: () => Promise<AnalyticsData[]>) => void,
  runAll: () => Promise<void>,
  getStats: () => { users: number, totalValue: number },
  runFastest: () => Promise<AnalyticsData[]>
}

const createAnalyticsManager = (): AnalyticsManager => {
  const registeredFetchers: { [key: string]: () => Promise<AnalyticsData[]> } = {};
  let allResults: AnalyticsData[] = [];

  return {
    registerFetcher: (event, cb) => {
      registeredFetchers[event] = cb
    },

    runFastest: async () => {
      return Promise.race(
        Object.entries(registeredFetchers).map(([name, fn]) => fn())
      )
    },

    runAll: async () => {
      return Promise.all(
        Object.entries(registeredFetchers).map(([name, fn]) => fn())
      ).then(
        analyticsData => { allResults = analyticsData.flat() }
      );
    },

    getStats: () => {
      return allResults.reduce(
        (p: any, c) => {
          return { users: p.users + 1, totalValue: c.value }
        }, { users: 0, totalValue: 0 }
      );
    }
  }
}

const analytics = createAnalyticsManager();

analytics.registerFetcher("salesData", async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([{ userId: 1, value: 100 }, { userId: 2, value: 200 }]);
    }, 500);
  });
});

analytics.registerFetcher("activityData", async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([{ userId: 1, value: 50 }, { userId: 3, value: 300 }]);
    }, 300);
  });
});

(async () => {
  await analytics.runAll();
  console.log(analytics.getStats());

  const fastest = await analytics.runFastest();
  console.log("Fastest fetcher result:", fastest);
})();

const publish = {
  subscribers: {},
  subscribe(event: any, cb: any) {
    this.subscribers[event] = [...this.subscribers[event], cb]
  },
  publish(event, data) {
    for(const subscriber of this.subscribers[event]) {
      subscriber(data)
    }
  }
}
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const originalWarn = console.warn;
beforeAll(() => {
  jest.spyOn(console, 'warn').mockImplementation((...args) => {
    const message = typeof args[0] === 'string' ? args[0] : '';
    if (message.includes('SafeAreaView has been deprecated')) {
      return;
    }
    originalWarn(...args);
  });
});

afterAll(() => {
  console.warn.mockRestore();
});

// Prevent "You are trying to `import` a file outside of the scope of the test code"
// triggered by expo's winter runtime lazy getters (__ExpoImportMetaRegistry, structuredClone, etc.)
// These are installed lazily by expo/src/winter/runtime.native.ts before tests run.

if (typeof globalThis.__ExpoImportMetaRegistry === 'undefined') {
  Object.defineProperty(globalThis, '__ExpoImportMetaRegistry', {
    value: { url: null },
    enumerable: false,
    writable: true,
    configurable: true,
  });
}

// structuredClone is available natively in Node 17+ but expo installs a lazy polyfill
// that breaks Jest's scope check. Ensure it's defined before the lazy getter fires.
if (typeof globalThis.structuredClone === 'undefined') {
  globalThis.structuredClone = (val) => JSON.parse(JSON.stringify(val));
}

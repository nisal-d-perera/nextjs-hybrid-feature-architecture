export function createSidebarSlice(set: (value: { sidebarOpen: boolean }) => void) {
  return {
    sidebarOpen: false,
    setSidebarOpen: (sidebarOpen: boolean) => set({ sidebarOpen }),
  };
}

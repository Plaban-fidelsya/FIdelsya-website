import { create } from 'zustand';

interface AppStore {
  isScrolled: boolean;
  setIsScrolled: (value: boolean) => void;
  isMobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;
}

const useAppStore = create<AppStore>((set) => ({
  isScrolled: false,
  setIsScrolled: (value: boolean) => set({ isScrolled: value }),
  isMobileMenuOpen: false,
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
}));

export default useAppStore;

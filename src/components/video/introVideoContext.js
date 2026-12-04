import { createContext, useContext } from "react";

export const IntroVideoContext = createContext({
  isModalOpen: false,
  openModal: () => {},
  closeModal: () => {},
  isDockMinimized: false,
  setIsDockMinimized: () => {},
});

export function useIntroVideo() {
  return useContext(IntroVideoContext);
}

import { useState, useCallback } from "react";
import { IntroVideoContext } from "./introVideoContext";
import IntroVideoModal from "./IntroVideoModal";
import FloatingIntroDock from "./FloatingIntroDock";

export default function IntroVideoProvider({ children }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDockMinimized, setIsDockMinimized] = useState(false);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  return (
    <IntroVideoContext.Provider
      value={{
        isModalOpen,
        openModal,
        closeModal,
        isDockMinimized,
        setIsDockMinimized,
      }}
    >
      {children}
      <FloatingIntroDock />
      <IntroVideoModal isOpen={isModalOpen} onClose={closeModal} />
    </IntroVideoContext.Provider>
  );
}

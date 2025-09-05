import React from "react";
import styled from "styled-components";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const Backdrop = styled.div`
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.45);
  display: grid; place-items: center;
`;

const Dialog = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 1rem;
  width: min(560px, 92vw);
  padding: 1rem;
  box-shadow: 0 10px 30px rgba(0,0,0,0.25);
`;

const Header = styled.div`
  display: flex; align-items: center; justify-content: space-between;
  padding: 0.25rem 0.5rem 0.75rem;
`;

export const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      ref.current?.focus();
      return () => document.removeEventListener("keydown", onKey);
    }
  }, [open, onClose]);

  if (!open) return null;
  return (
    <Backdrop role="dialog" aria-modal="true" onClick={onClose}>
      <Dialog
        ref={ref}
        tabIndex={-1}
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
      >
        <Header>
          <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{title}</h2>
          <button aria-label="Close" onClick={onClose}>✕</button>
        </Header>
        <div>{children}</div>
      </Dialog>
    </Backdrop>
  );
};

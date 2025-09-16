import React from 'react';

const modalStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  height: '100vh',
  background: 'rgba(0,0,0,0.15)',
  zIndex: 1000,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const boxStyle: React.CSSProperties = {
  background: '#fff',
  borderRadius: 12,
  minWidth: 320,
  boxShadow: '0 4px 24px #e0e7ef',
  padding: 32,
  textAlign: 'center',
  fontSize: 18,
  fontWeight: 600,
};

interface CompleteModalProps {
  open: boolean;
  onClose: () => void;
}

const CompleteModal: React.FC<CompleteModalProps> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div style={modalStyle} onClick={onClose}>
      <div style={boxStyle} onClick={e => e.stopPropagation()}>
        Hoàn thành công việc!
      </div>
    </div>
  );
};

export default CompleteModal;

import React, { useRef, useState } from 'react';

const overlayStyle: React.CSSProperties = {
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

const modalStyle: React.CSSProperties = {
  background: '#fff',
  borderRadius: 12,
  minWidth: 340,
  boxShadow: '0 4px 24px #e0e7ef',
  padding: 28,
  position: 'relative',
};

const headerStyle: React.CSSProperties = {
  fontWeight: 700,
  fontSize: 18,
  marginBottom: 16,
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 14px',
  border: '1px solid #d1d5db',
  borderRadius: 8,
  fontSize: 16,
  outline: 'none',
  boxShadow: '0 1px 2px #eee',
  marginBottom: 8,
};

const errorStyle: React.CSSProperties = {
  color: '#ef4444',
  fontSize: 13,
  marginBottom: 8,
};

const footerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: 12,
  marginTop: 8,
};

const buttonStyle: React.CSSProperties = {
  padding: '8px 18px',
  borderRadius: 8,
  fontWeight: 600,
  fontSize: 15,
  cursor: 'pointer',
  border: 'none',
};

const cancelStyle: React.CSSProperties = {
  ...buttonStyle,
  background: '#fff',
  color: '#222',
  border: '1px solid #d1d5db',
};

const updateStyle: React.CSSProperties = {
  ...buttonStyle,
  background: '#2563eb',
  color: '#fff',
};

const closeStyle: React.CSSProperties = {
  position: 'absolute',
  right: 16,
  top: 12,
  background: 'none',
  border: 'none',
  fontSize: 20,
  cursor: 'pointer',
  color: '#888',
};

interface EditModalProps {
  open: boolean;
  value: string;
  todos: { name: string }[];
  onClose: () => void;
  onUpdate: (newName: string) => void;
}

const EditModal: React.FC<EditModalProps> = ({ open, value, todos, onClose, onUpdate }) => {
  const [name, setName] = useState(value);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    setName(value);
    setError('');
    if (open) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open, value]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const val = name.trim();
    if (!val) {
      setError('Tên công việc không được để trống.');
      inputRef.current?.focus();
      return;
    }
    if (todos.some(todo => todo.name.toLowerCase() === val.toLowerCase() && todo.name !== value)) {
      setError('Tên công việc không được phép trùng.');
      inputRef.current?.focus();
      return;
    }
    setError('');
    onUpdate(val);
  };

  if (!open) return null;
  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <div style={headerStyle}>Sửa công việc <button onClick={onClose} style={closeStyle}>×</button></div>
        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            value={name}
            onChange={e => { setName(e.target.value); setError(''); }}
            style={inputStyle}
            placeholder="Tên công việc"
          />
          {error && <div style={errorStyle}>{error}</div>}
          <div style={footerStyle}>
            <button type="button" style={cancelStyle} onClick={onClose}>Hủy</button>
            <button type="submit" style={updateStyle}>Cập nhật</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;

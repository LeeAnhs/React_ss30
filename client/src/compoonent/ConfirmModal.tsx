import React from 'react';
import styles from '../style/ConfirmModal.module.css';

interface ConfirmModalProps {
  open: boolean;
  todoName: string;
  onClose: () => void;
  onConfirm: () => void;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ open, todoName, onClose, onConfirm }) => {
  if (!open) return null;
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <span className={styles.icon}>ⓘ</span>
          <span className={styles.title}>Xác nhận</span>
          <button onClick={onClose} className={styles.close}>×</button>
        </div>
        <div className={styles.body}>
          Bạn có chắc chắn muốn xóa công việc <b>{todoName}</b> không?
        </div>
        <div className={styles.footer}>
          <button onClick={onClose} className={styles.buttonCancel}>Hủy</button>
          <button onClick={onConfirm} className={styles.buttonDelete}>Xóa</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;

import type { Toast as ToastType } from '../types';

interface ToastProps {
  toasts: ToastType[];
}

export function Toast({ toasts }: ToastProps) {
  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div key={toast.id} className={`toast ${toast.type}`}>
          <span>{toast.type === 'success' ? '✅' : '❌'}</span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}

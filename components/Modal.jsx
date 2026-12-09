import React from 'react';

const ModalBox = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  footerContent, 
  size = '' // options: 'modal-sm', 'modal-lg', 'modal-xl'
}) => {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="modal-backdrop fade show" onClick={onClose} style={{ zIndex: '100000' }}></div>

      {/* Modal Dialog */}
      <div 
        className="modal fade show d-block" 
        tabIndex="-1" 
        role="dialog" 
        aria-modal="true"
        style={{ marginTop: '-80px', zIndex: '999999999' }}
      >
        <div className={`modal-dialog ${size} modal-dialog-centered`} role="document">
          <div className="modal-content">
            
            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">{''}</h5>
              <button 
                type="button" 
                className="btn-close" 
                aria-label="Close" 
                onClick={onClose}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              {children}
            </div>

            {/* Footer */}
            {footerContent && (
              <div className="modal-footer">
                {footerContent}
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
};

export default ModalBox;

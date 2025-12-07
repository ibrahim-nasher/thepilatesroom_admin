import React, { ReactNode, useState } from 'react';
import { Button, Grid, Modal, Typography } from '@mui/material';

interface WarningModalProps {
  open: boolean;
  handleOnClose: () => void;
  handleDeleteCategory?: () => void;
  children: ReactNode;
}

const WarningModal: React.FC<WarningModalProps> = ({ open, handleOnClose, handleDeleteCategory, children }) => {
  return (
    <Modal
      open={open}
      onClose={handleOnClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
     {/* <Grid
     container
     direction="row"
     justifyContent="center"
     alignItems="center"
     alignContent="center"
     className='modalContainer'
     >
        <Grid item> */}
        <div 
        style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'white',
        padding: '1.5rem',
        outline: 'none',
        borderRadius: '8px',
      }}>
        <Grid
     container
     direction="row"
     justifyContent="center"
     alignItems="center"
     >
      {children}
        </Grid>
      </div>
    </Modal>
  );
};

export default WarningModal;

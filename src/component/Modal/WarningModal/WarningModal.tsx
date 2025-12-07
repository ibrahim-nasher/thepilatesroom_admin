import React, { MouseEventHandler, ReactNode } from 'react';
import { Button, ButtonPropsColorOverrides, ButtonPropsVariantOverrides, Grid, Modal } from '@mui/material';
import { OverridableStringUnion } from '@mui/types';

 export interface ButtonActionProps{
    varient: OverridableStringUnion<"text" | "outlined" | "contained", ButtonPropsVariantOverrides> | undefined;
    color: OverridableStringUnion<"inherit" | "success" | "primary" | "secondary" | "error" | "info" | "warning", ButtonPropsColorOverrides> | undefined;
    onClick: MouseEventHandler<HTMLButtonElement> | undefined;
    buttonLabel: ReactNode;
    responsive?: {
        xs?: number;
        sm?: number;
        md?: number;
      }
}

interface WarningModalProps {
    open: boolean;
    handleClose: () => void;
    children: ReactNode;
    buttonActions:ButtonActionProps[]
}

const WarningModal: React.FC<WarningModalProps> = ({ open, handleClose, buttonActions, children }) => {
    return (
        <Modal
            open={open}
            onClose={handleClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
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
                    marginBottom={2}
                >
                    <Grid item xs={12} sm={12} md={12}>
                        {children}
                    </Grid>
                </Grid>
                <Grid container justifyContent="center" alignItems="center" spacing={2}>
                    {buttonActions.map((buttonAction, index) => {
                        return (
                            <Grid key={index} item {...buttonAction?.responsive}>
                                <Button onClick={buttonAction?.onClick} fullWidth variant={buttonAction?.varient} color={buttonAction?.color} >
                                    {buttonAction?.buttonLabel}
                                </Button>
                            </Grid>
                        )
                    })}

                </Grid>
            </div>
        </Modal>
    );
};

export default WarningModal;

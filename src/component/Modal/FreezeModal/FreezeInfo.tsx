import React, { ReactNode } from 'react';
import { Divider, Grid, Modal } from '@mui/material';
import { Text } from '@/wrappers';

interface FreezeModalProps {
	open: boolean;
	handleClose: () => void;
	data: any[];
}
const FreezeInfo: React.FC<FreezeModalProps> = ({ open, handleClose, data }) => {
	return (
		<Modal
			open={open}
			onClose={handleClose}
			aria-labelledby="modal-modal-title"
			aria-describedby="modal-modal-description">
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
				{data?.map((item, index) => {
					return (
						<>
							<Grid container direction="row" justifyContent="center" alignItems="center" marginTop={2} gap={2}>
								<Grid item xs={12} sm={5} md={5} display={'flex'} flexDirection={'column'}>
									<Text variant="caption" className="body2" sx={{ float: 'left', mb: '8px', color: '#CACACA' }}>
										From Date
									</Text>
									<Text variant="caption" className="formLabel" sx={{ float: 'left', mb: '8px' }}>
										{item?.freeze_start_date}
									</Text>
								</Grid>
								<Grid item xs={12} sm={5} md={5} display={'flex'} flexDirection={'column'}>
									<Text variant="caption" className="body2" sx={{ float: 'left', mb: '8px', color: '#CACACA' }}>
										End Date
									</Text>
									<Text variant="caption" className="formLabel" sx={{ float: 'left', mb: '8px' }}>
										{item?.freeze_end_date}
									</Text>
								</Grid>
								<Grid item xs={12} sm={12} md={12} display={'flex'} flexDirection={'column'} paddingLeft={'10px'}>
									<Text variant="caption" className="body2" sx={{ float: 'left', mb: '8px', color: '#CACACA' }}>
										Reason
									</Text>
									<Text variant="caption" className="formLabel" sx={{ mb: '8px' }}>
										{item?.freeze_reason}
									</Text>
								</Grid>
							</Grid>
							<Divider />
						</>
					);
				})}
			</div>
		</Modal>
	);
};

export default FreezeInfo;

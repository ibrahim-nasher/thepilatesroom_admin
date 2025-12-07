import React, { MouseEventHandler, ReactNode } from 'react';
import { Button, ButtonPropsColorOverrides, ButtonPropsVariantOverrides, Grid, Modal, Typography } from '@mui/material';
import { OverridableStringUnion } from '@mui/types';
import DatePickerController from '@/component/forms/controlled/DatePickerController';
import { useForm } from 'react-hook-form';
import TextInputController from '@/component/forms/controlled/TextInputController';
import { Text } from '@/wrappers';
import { http } from '@/utils/http';
import { toast } from 'react-toastify';
import { USERS_PACKAGES_LIST } from '@/constants/QueryKeys';
import { useQueryClient } from 'react-query';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import dayjs from 'dayjs';
import moment from 'moment';

export interface ButtonActionProps {
	varient: OverridableStringUnion<'text' | 'outlined' | 'contained', ButtonPropsVariantOverrides> | undefined;
	color:
		| OverridableStringUnion<
				'inherit' | 'success' | 'primary' | 'secondary' | 'error' | 'info' | 'warning',
				ButtonPropsColorOverrides
		  >
		| undefined;
	onClick: MouseEventHandler<HTMLButtonElement> | undefined;
	buttonLabel: ReactNode;
	responsive?: {
		xs?: number;
		sm?: number;
		md?: number;
	};
}

interface FreezeModalProps {
	open: boolean;
	handleClose: () => void;
	children: ReactNode;
	userId: any;
}
const schema = yup.object().shape({
	freeze_reason: yup.string().required('Reason is required.'),
	freeze_start_date: yup.string().required('Start Date is required.'),
	freeze_end_date: yup.string().required('End Date is required.'),
});
const FreezeModal: React.FC<FreezeModalProps> = ({ open, handleClose, userId, children }) => {
	const { control, handleSubmit, formState, reset, setValue, watch } = useForm<any>({
		resolver: yupResolver(schema),
	});
	const queryClient = useQueryClient();
	const handleInstructor = (data: any) => {
		const dateDiff = moment(dayjs(data.freeze_start_date).format('DD/MM/YYYY'), 'DD/MM/YYYY').diff(
			moment(dayjs(data.freeze_end_date).format('DD/MM/YYYY'), 'DD/MM/YYYY'),
			'days',
		);
		if (dateDiff! < -30) {
			toast.error('Start and End date can have 30 days of maximum difference.');
			return;
		}
		if (dateDiff > 0) {
			toast.error('End date should be greater than start date.');
			return;
		}
		
		const updatePayload = {
			...data,
			freeze_start_date: dayjs(data.freeze_start_date).format('DD/MM/YYYY'),
			freeze_end_date: dayjs(data.freeze_end_date).format('DD/MM/YYYY'),
		};
		http
			.patch(`/v1/admin/freezeBooking/${userId?.id}?isAdmin=true`, updatePayload)
			.then((response) => {
				toast.success('Classes freezed successfully');
				reset();
				queryClient.refetchQueries(USERS_PACKAGES_LIST);
				handleClose();
			})
			.catch((response) => {
				reset();
				//   console.log("error : ", response);
				toast.error('error : ' + response.response.data.message);
			});
	};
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
				<form onSubmit={handleSubmit(handleInstructor)}>
					<Grid container direction="row" justifyContent="center" alignItems="center" marginBottom={2} gap={2}>
						<Grid item xs={12} sm={12} md={12}>
							{children}
						</Grid>
						<Grid item xs={12} sm={5} md={5}>
							<Text variant="caption" className="formLabel" sx={{ float: 'left', mb: '8px', color: '#CACACA' }}>
								From Date
							</Text>
							<DatePickerController
								disablePast
								errors={formState.errors}
								name="freeze_start_date"
								control={control}
								//@ts-ignore
								maxDate={dayjs(userId?.package_end_date,'DD/MM/YYYY')}
								label=""
							/>
						</Grid>
						<Grid item xs={12} sm={5} md={5}>
							<Text variant="caption" className="formLabel" sx={{ float: 'left', mb: '8px', color: '#CACACA' }}>
								End Date
							</Text>
							<DatePickerController
								disablePast
								errors={formState.errors}
								name="freeze_end_date"
								//@ts-ignore
								maxDate={dayjs(userId?.package_end_date,'DD/MM/YYYY')}
								control={control}
								label=""
							/>
						</Grid>
						<Grid item xs={12} sm={12} md={12}>
							<TextInputController
								name="freeze_reason"
								multiline
								rows={4}
								control={control}
								label={'Reason'}
								errors={formState.errors}
								placeholder="Write a reason"
							/>
						</Grid>
					</Grid>

					<Grid container justifyContent="center" alignItems="center" spacing={2}>
						<Grid key={1} item xs={12} sm={6}>
							<Button variant="contained" fullWidth type="submit">
								{'Freeze'}
							</Button>
						</Grid>
						<Grid key={1} item xs={12} sm={6}>
							<Button variant="outlined" fullWidth onClick={handleClose}>
								{'Close'}
							</Button>
						</Grid>
					</Grid>
				</form>
			</div>
		</Modal>
	);
};

export default FreezeModal;

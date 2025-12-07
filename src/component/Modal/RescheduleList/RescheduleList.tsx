import React, { useEffect, useState } from 'react';
import { Checkbox, CircularProgress, Divider, Grid, Modal } from '@mui/material';
import { Box, Button, Loading, Text } from '@/wrappers';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import { http } from '@/utils/http';
import { GET_RESCHEDULE_LIST, GET_USER_DETAILS } from '@/constants/QueryKeys';
import { start } from 'repl';
import moment from 'moment';
import dayjs from 'dayjs';

interface RecheduleListModalProps {
	open: boolean;
	handleClose: () => void;
	data: any;
	dates: any;
}
const RecheduleList: React.FC<RecheduleListModalProps> = ({ open, handleClose, data, dates }) => {
	const [checkId, setCheckID] = useState<any>(null);
	const [date, setDate] = useState<any>(null);
	const [startDate, setStartDate] = useState<any>(dates?.startDate);
	const [endDate, setEndDate] = useState<any>(dates?.endDate);
	useEffect(() => {
		setStartDate(dates?.startDate);
		setEndDate(dates?.endDate);
		if (startDate && endDate) getUserById.refetch();

		return () => {
			setCheckID(null);
			setDate(null);
			// setStartDate(undefined)
			// setEndDate(undefined)
		};
	}, [data, dates]);
	useEffect(() => {
		if (startDate && endDate) {
			getUserById.refetch();
		}
		return () => {
			setCheckID(null);
			setDate(null);
			// setStartDate(undefined)
			// setEndDate(undefined)
		};
	}, [startDate, endDate]);
	const handlePrev = () => {
		let start = startDate;
		setEndDate(start);
		setStartDate(dayjs(start, 'YYYY-MM-DD').subtract(10, 'days').format('YYYY-MM-DD'));
	};
	const handleNext = () => {
		let end = endDate;
		setStartDate(end);
		setEndDate(dayjs(end, 'YYYY-MM-DD').add(10, 'days').format('YYYY-MM-DD'));
	};
	const getUserById = useQuery(
		GET_RESCHEDULE_LIST,
		() =>
			http
				.get(
					`v1/classes?type=individual&category_id=${data?.category_id_array[0]}&session_id=${data?.session_id}&from_date=${
						startDate || dates?.startDate
					}&to_date=${endDate || dates?.endDate}`,
				)
				.then((response: any) => {
					return response.data.class_schedule;
				})
				.catch((response) => {
					toast.error(response.response.data.error);
				}),
		{
			enabled: data != null && data != undefined,
			// && startDate !== undefined && endDate !== undefined
		},
	);
	const handleSubmit = () => {
		if (!checkId) {
			toast.error('Please select schedule.');
			return;
		}
		let payload = {
			class_id: checkId?.class_id,
			class_schedule_id: checkId?.id,
			class_date: date,
		};
		http
			.patch(`/v1/admin/rescheduleBooking/${data?.id}`, payload)
			.then((res) => {
				toast.success('Class rescheduled successfully!');
				handleClose();
			})
			.catch((error) => {
				toast.error(error.response.data.message);
			});
	};

	return (
		<Modal
			open={open}
			onClose={handleClose}
			aria-labelledby="modal-modal-title"
			aria-describedby="modal-modal-description">
			<>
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
						height: '80%',
						width: 'auto',
					}}>
					{getUserById?.isFetching ? (
						<Box
							sx={{
								height: '100%',
								width: '400px',
								display: 'flex',
							}}>
							<Loading />
						</Box>
					) : (
						<Box sx={{ height: '100%', overflowY: 'scroll', width: '100%', paddingRight: '20px', overflowX: 'hidden' }}>
							{getUserById?.data?.length ? (
								getUserById?.data?.map((item: any, index: any) => {
									return item?.timing?.map((obj: any, val: any) => {
										return (
											<>
												<Grid
													sx={{
														border: '1px solid #cacaca',
														borderRadius: '8px',
														padding: '10px',
														margin: '10px',
													}}
													container
													direction="row"
													justifyContent="center"
													alignItems="center"
													marginTop={2}
													gap={2}>
													<Grid item xs={2} sm={2} md={2} display={'flex'} flexDirection={'column'}>
														<Checkbox
															checked={checkId?.id == obj?.id}
															onChange={() => {
																setCheckID(obj);
																setDate(item?.date);
															}}
														/>
													</Grid>
													<Grid item xs={3} sm={3} md={3} display={'flex'} flexDirection={'column'}>
														<Text variant="caption">
															{item?.date} {obj?.from_time}
														</Text>
													</Grid>
													<Grid item xs={3} sm={3} md={3} display={'flex'} flexDirection={'column'}>
														<Text variant="caption" bold>
															{obj?.instructor?.full_name}
														</Text>
													</Grid>
													<Grid item xs={2} sm={2} md={2} display={'flex'} flexDirection={'column'}>
														<Text variant="caption">{obj?.seat_capacity} Seat remaining</Text>
													</Grid>
												</Grid>
											</>
										);
									});
								})
							) : (
								<>
									<Text variant="caption">No Class available</Text>
								</>
							)}
							<Grid container justifyContent="center" alignItems="center" spacing={2} m={'10px'}>
								<Grid key={1} item>
									<Button grayBorder variant="outlined" onClick={() => handlePrev()}>
										{'Prev'}
									</Button>
								</Grid>
								<Grid key={1} item>
									<Button variant="contained" onClick={() => handleSubmit()}>
										{'Reschedule'}
									</Button>
								</Grid>
								<Grid key={1} item>
									<Button variant="outlined" onClick={handleClose}>
										{'Close'}
									</Button>
								</Grid>
								<Grid key={1} item>
									<Button grayBorder variant="outlined" onClick={() => handleNext()}>
										{'Next'}
									</Button>
								</Grid>
							</Grid>
						</Box>
					)}
				</div>
			</>
		</Modal>
	);
};

export default RecheduleList;

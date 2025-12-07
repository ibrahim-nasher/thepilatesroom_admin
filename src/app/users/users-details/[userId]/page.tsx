'use client';

// import CustomListComponent from '@/component/CustomListComponent';
import WarningModal, { ButtonActionProps } from '@/component/Modal/WarningModal/WarningModal';
import TYPES from '@/component/table/dataTypes';
import {
	GET_USER_DETAILS,
	USERS_PACKAGES_LIST,
	USER_CLASSES_LIST,
	USER_TRANSACTION_LIST,
} from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { Button, Card, Grid, Typography } from '@mui/material';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQuery, useQueryClient } from 'react-query';
import { toast } from 'react-toastify';
import defaultPic from '../../../../assets/login/dummyProfile.png';
import { Box, Loading } from '@/wrappers';
import { capitalizedStr } from '@/constants/functions';
import dayjs from 'dayjs';
// import FreezeModal from '@/component/Modal/FreezeModal/FreezeModal';
import moment from 'moment';
// import FreezeInfo from '@/component/Modal/FreezeModal/FreezeInfo';
// import RecheduleList from '@/component/Modal/RescheduleList/RescheduleList';
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))
const RecheduleList = dynamic(() => import('@/component/Modal/RescheduleList/RescheduleList'))
const FreezeInfo = dynamic(() => import('@/component/Modal/FreezeModal/FreezeInfo'))
const FreezeModal = dynamic(() => import('@/component/Modal/FreezeModal/FreezeModal'))

const UsersDetails: React.FC = () => {
	const [userDetailsData, setUsersDetailsData] = useState<any>();

	const [status, setStatus] = useState<boolean>(false);
	const [showCancelBooking, setShowCancelBooking] = useState<boolean>(false);
	const [showFreezePackage, setShowFreezePackage] = useState<boolean>(false);
	const [showFreezeInfo, setShowFreezeInfo] = useState<boolean>(false);
	const [showRescheduleModal, setShowRescheduleModal] = useState<boolean>(false);
	const [cancelId, setCancelId] = useState<any>(null);
	const [freezeId, setFreezelId] = useState<any>(null);
	const [rescheduleDetails, setRescheduleDetails] = useState<any>(null);
	const [rescheduleDates, setRescheduleDates] = useState<any>(null);
	const [FreezelDetails, setFreezelDetails] = useState<any>(null);
	const [openStatusUpdateModal, setOpenStatusUpdateModal] = useState(false);
	const [openDeleteModal, setOpenDeleteModal] = useState(false);

	const router = useRouter();
	const { userId } = useParams();

	const getUserById = useQuery(
		GET_USER_DETAILS,
		() =>
			http
				.get(`/v1/admin/userDetail/${userId}`)
				.then((response: any) => {
					setUsersDetailsData(response.data.userDetails);
					setStatus(response.data.userDetails.status);
				})
				.catch((response) => {
					toast.error('error : ' + response.response.data.error);
				}),
		{
			enabled: true,
		},
	);

	const toggleDeleteModal = () => {
		setOpenDeleteModal(!openDeleteModal);
	};

	const toggleStatusUpdateModal = () => {
		setOpenStatusUpdateModal(!openStatusUpdateModal);
	};
	const cancelBooking = (row: any) => {
		setCancelId(row?.id);
		setShowCancelBooking(true);
	};
	const freezePackage = (row: any) => {
		setFreezelId(row);
		setShowFreezePackage(true);
	};
	const freezeInfo = (row: any) => {
		setFreezelDetails(row?.freeze_details);
		setShowFreezeInfo(true);
	};
	const rescheduleClass = (row: any) => {
		console.log(row);
		setRescheduleDates({
			startDate: dayjs(row?.package_from_date, 'DD/MM/YYYY').format('YYYY-MM-DD'),
			endDate: dayjs(row?.package_from_date, 'DD/MM/YYYY')
				.add(10, 'days')
				.format('YYYY-MM-DD'),
		});
		setRescheduleDetails(row);
		setShowRescheduleModal(true);
	};
	const handleUpdateInstructorStatus = () => {
		const updateData = {
			id: userId,
			status: userDetailsData?.status === 'active' ? 'inactive' : 'active',
		};
		http
			.patch(`/v1/admin/editUserProfile`, updateData)
			.then((res) => {
				if (res) {
					toggleStatusUpdateModal();
					toast.success('Status changed successfully.');
					getUserById.refetch();
				}
			})
			.catch((err) => {
				toast.error('error : ', err);
			});
	};
	const queryClient = useQueryClient();
	const handleCancelBooking = () => {
		http
			.delete(`/v1/admin/cancelBooking/${cancelId}`)
			.then((res) => {
				if (res) {
					setShowCancelBooking(false);
					toast.success('Booking cancelled successfully.');
					queryClient.refetchQueries(USER_CLASSES_LIST);
				}
			})
			.catch((err) => {
				toast.error('error : ', err);
			});
	};
	const handleDeleteInstructor = () => {
		http
			.delete(`/v1/admin/delete/${userId}`)
			.then((res) => {
				toast.success('User deleted successfully!');
				toggleDeleteModal();
				router.push('/users');
			})
			.catch((error) => {
				toast.error(error);
			});
	};

	const statusChangeModalButtonActions: ButtonActionProps[] = [
		{
			buttonLabel: userDetailsData?.status === 'active' ? 'Deactivate' : 'Activate',
			varient: 'contained',
			color: userDetailsData?.status === 'active' ? 'secondary' : 'primary',
			onClick: handleUpdateInstructorStatus,
			responsive: { xs: 12, sm: 6, md: 6 },
		},
		{
			buttonLabel: 'Cancel',
			varient: 'outlined',
			color: 'primary',
			onClick: toggleStatusUpdateModal,
			responsive: { xs: 12, sm: 6, md: 6 },
		},
	];

	const deleteModalButtonActions: ButtonActionProps[] = [
		{
			buttonLabel: 'Delete',
			varient: 'contained',
			color: 'secondary',
			onClick: handleDeleteInstructor,
			responsive: { xs: 12, sm: 6, md: 6 },
		},
		{
			buttonLabel: 'Cancel',
			varient: 'contained',
			color: 'primary',
			onClick: toggleDeleteModal,
			responsive: { xs: 12, sm: 6, md: 6 },
		},
	];

	const cancelBookingModalButtonActions: ButtonActionProps[] = [
		{
			buttonLabel: 'Yes',
			varient: 'contained',
			color: 'primary',
			onClick: handleCancelBooking,
			responsive: { xs: 12, sm: 6, md: 6 },
		},
		{
			buttonLabel: 'No',
			varient: 'outlined',
			color: 'secondary',
			onClick: () => {
				setShowCancelBooking(false);
				setCancelId(null);
			},
			responsive: { xs: 12, sm: 6, md: 6 },
		},
	];
	const customComponent = (userDetail: any) => {
		const dateDiff = moment().diff(
			moment(userDetail?.package_end_date, 'DD/MM/YYYY'),
			'days',
		);
		return (
			<Grid container justifyContent="start">
				{userDetail.package_end_date && (
					<>
						<Box
							width={'10px'}
							height={'10px'}
							mr={'4px'}
							mt={'8px'}
							sx={{
								borderRadius: ' 17px',
								background: dateDiff <= 0 ? '#1EC27B' : '#f44336',
							}}></Box>
						<Typography sx={{ fontWeight: '500', color: dateDiff <= 0 ? '#1EC27B' : '#f44336' }}>
							{dateDiff <= 0 ? 'Active' : 'Expired'}
						</Typography>
					</>
				)}
			</Grid>
		);
	};
	const customComponentButton = (userDetail: any) => {
		const dateDiff = moment().diff(moment(userDetail?.package_end_date, 'DD/MM/YYYY'), 'days');
		return (
			<Grid container justifyContent="start">
				{userDetail.package_end_date &&
				dateDiff <= 0 &&
				userDetail?.package?.package_type === 0 &&
				userDetail?.freeze_details?.length < 2 ? (
					<Button
						variant="text"
						color="primary"
						onClick={() => {
							freezePackage(userDetail);
						}}
						sx={{ marginRight: '1rem' }}>
						Freeze
					</Button>
				) : (
					<></>
				)}
				{userDetail?.freeze_details?.length && userDetail?.package?.package_type === 0 ? (
					<Button
						variant="text"
						color="primary"
						onClick={() => {
							freezeInfo(userDetail);
						}}
						sx={{ marginRight: '1rem' }}>
						Freeze Details
					</Button>
				) : (
					<></>
				)}
			</Grid>
		);
	};
	const customComponentButtonReschedule = (userDetail: any) => {
		const dateDiff = moment().diff(moment(userDetail?.class_date, 'DD/MM/YYYY'), 'days');
		return (
			<Grid container justifyContent="start">
				{dateDiff <= 0 && (
					<>
						<Button
							variant="text"
							color="primary"
							onClick={() => {
								rescheduleClass(userDetail);
							}}
							sx={{ marginRight: '1rem' }}>
							Reschedule
						</Button>
						<Button
							variant="outlined"
							color="error"
							onClick={() => {
								cancelBooking(userDetail);
							}}
							sx={{ marginRight: '1rem' }}>
							Cancel
						</Button>
					</>
				)}
			</Grid>
		);
	};
	const data = {
		tabs: [
			{
				tab: {
					label: 'Transaction',
				},
				table: {
					headers: [
						{
							id: 'date',
							label: 'Date',
							// sortBy: true,
						},
						{
							id: 'paid_amount',
							label: 'Amount',
							// sortBy: true,
						},
						{
							id: 'payment_method',
							label: 'Method',
							// sortBy:true,
						},
						{
							id: 'package_name',
							label: 'Package Name',
							// sortBy: true,
						},
						{
							id: 'package_session',
							label: 'Session',
							// sortBy:true,
						},
						// {
						//     id: 'details_link',
						//     label: '',
						//     sortBy: false,
						//     align: "right",
						// },
						// {
						// 	id: 'details_link',
						// 	label: '',
						// 	sortBy: false,
						// 	align: 'right',
						// },
					],
					// dummyData: [
					//     { id: '11', date: '2023-12-26', amount:'SAR 2000',method:'Cash', package_name: 'Package', session: 'Private' },
					//     { id: '12', date: '2023-12-26', amount:'SAR 2000',method:'Cash', package_name: 'Package', session: 'Semi-Private' },
					//     { id: '13', date: '2023-12-26', amount:'SAR 2000',method:'Cash', package_name: 'Package', session: 'Group' },
					//     { id: '14', date: '2023-12-26', amount:'SAR 2000',method:'Cash', package_name: 'Package', session: 'Private' },
					//     { id: '15', date: '2023-12-26', amount:'SAR 2000',method:'Cash', package_name: 'Package', session: 'Semi-Private' },
					// ],
					tableQuery: {
						queryKey: USER_TRANSACTION_LIST,
						queryApiUrl: `/v1/admin/getUserTransactionsAdmin/${userId}`,
						apiDataKey: 'package_transaction',
					},
					cell_types: [
						{
							type: TYPES.DATE,
							dataKey: ['createdAt'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['paid_amount'],
							prefix: 'SAR',
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['payment_method'],
							// align: "center",
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_session'],
							align: 'left',
						},
					],
				},
			},
			{
				tab: {
					label: 'classes',
				},
				table: {
					headers: [
						{
							id: 'class_name',
							label: 'Name',
							// sortBy: true,
						},
						{
							id: 'package_session',
							label: 'Session',
							// sortBy: true,
						},
						{
							id: 'class_date',
							label: 'Date',
							// sortBy:true,
						},
						{
							id: 'time',
							label: 'Time',
							// sortBy: true,
						},
						{
							id: 'instructor_name',
							label: 'Assign Instructor',
							// sortBy: true,
						},
						{
							id: 'details_link',
							label: '',
							sortBy: false,
							align: 'right',
						},
					],
					tableQuery: {
						queryKey: USER_CLASSES_LIST,
						queryApiUrl: `/v1/admin/getUserBookings/${userId}`,
						apiDataKey: 'class_booking',
					},
					cell_types: [
						{
							type: TYPES.STRING,
							dataKey: ['class_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_session'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['class_date'],
							// align: "center",
						},
						{
							type: TYPES.TIME,
							dataKey: ['from_time', 'to_time'],
							// align: "center",
						},
						{
							type: TYPES.STRING,
							dataKey: ['instructor_name'],
							// align: "center",
						},
						{
							type: TYPES.CUSTOM,
							dataKey: ['details_link'],
							options: {
								render: customComponentButtonReschedule,
							},
						},
					],
				},
			},
			{
				tab: {
					label: 'Package Balance',
				},
				table: {
					headers: [
						{
							id: 'category_name',
							label: 'Category Name',
							// sortBy: true,
						},
						{
							id: 'package_name',
							label: 'Package Name',
							// sortBy: true,
						},
						{
							id: 'package_session',
							label: 'Session',
							// sortBy:true,
						},
						{
							id: 'package_end_date',
							label: 'Expiry Date',
							// sortBy: true,
						},
						// {
						//     id:'date',
						//     label:'Date',
						//     sortBy:true,
						//   },
						// {
						//     id: 'time',
						//     label: 'Time',
						//     sortBy: false,
						// },
						{
							id: 'balance',
							label: 'Balance',
							sortBy: false,
						},
						{
							id: 'status',
							label: 'Status',
							sortBy: false,
						},
						{
							id: 'details_link',
							label: '',
							sortBy: false,
							align: 'right',
						},
					],
					tableQuery: {
						queryKey: USERS_PACKAGES_LIST,
						queryApiUrl: `/v1/admin/getUserPackages/${userId}`,
						apiDataKey: 'package_booking',
					},
					cell_types: [
						{
							type: TYPES.STRING,
							dataKey: ['categoryCombinedNames'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['package.package_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_session.package_session'],
							// align: "center",
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_end_date'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['total_booked', 'package.class_limit'],
							align: 'left',
						},
						{
							type: TYPES.CUSTOM,
							dataKey: ['status'],
							options: {
								render: customComponent,
							},
						},
						{
							type: TYPES.CUSTOM,
							dataKey: ['details_link'],
							options: {
								render: customComponentButton,
							},
						},
					],
				},
			},
		],
	};

	if (getUserById.isFetching) {
		return <Loading />;
	}

	return (
		<>
			<Grid container direction="row" justifyContent="space-between" alignItems="center" alignContent="center">
				<Grid item>
					<h1>Customer Details</h1>
				</Grid>
				<Grid item>
					<Button
						variant="outlined"
						color="primary"
						onClick={() => router.push(`/users/users-details/${userId}/enrollment-details`)}
						sx={{ marginRight: '1rem' }}>
						Enrollment details
					</Button>
					&nbsp;
					<Button
						variant="outlined"
						color="primary"
						onClick={() => router.push(`/users/edit-user/${userId}`)}
						sx={{ marginRight: '1rem' }}>
						Edit
					</Button>
					&nbsp;
					<Button
						variant="outlined"
						color={userDetailsData?.status === 'active' ? 'secondary' : 'primary'}
						onClick={toggleStatusUpdateModal}>
						{userDetailsData?.status === 'active' ? 'Deactivate Customer' : 'Activate Customer'}
					</Button>
				</Grid>
			</Grid>

			<Grid container direction="row" justifyContent="center" alignItems="center" alignContent="center">
				<Grid item xs={12} sm={12} md={12}>
					<Card elevation={0} className="customerDetailsCard">
						<Grid container direction="row" justifyContent="space-between">
							<Grid item>
								<Grid container direction="row" justifyContent="flex-start">
									<Grid item>
										<Image
											src={userDetailsData?.profile_image ? userDetailsData?.profile_image : defaultPic}
											width={50}
											height={50}
											alt="customer"
											className="customerPic"
										/>
									</Grid>
									<Grid item>
										<Grid container direction="column" justifyContent="flex-start">
											<Grid item>
												<Typography variant="subtitle1">
													{userDetailsData?.full_name ? userDetailsData?.full_name : '-'}
												</Typography>
											</Grid>
											<Grid item>
												<Typography variant="body1">
													{userDetailsData?.phone_number
														? userDetailsData?.country_code + ' ' + userDetailsData?.phone_number
														: '-'}
												</Typography>
											</Grid>
										</Grid>
									</Grid>
								</Grid>
							</Grid>
							<Grid item>
								<div
									className={userDetailsData?.status === 'active' ? 'customerActiveStatus' : 'customerDeactiveStatus'}>
									{capitalizedStr(userDetailsData?.status)}
								</div>
							</Grid>
						</Grid>

						<Grid
							container
							direction="row"
							justifyContent="flex-start"
							alignItems="center"
							alignContent="center"
							mt={2}>
							<Grid item xs={12} sm={12} md={6}>
								<Grid container direction="column" justifyContent="flex-start">
									<Grid item>
										<Typography variant="body1">Email Id</Typography>
									</Grid>
									<Grid item>
										<Typography variant="subtitle1">{userDetailsData?.email ? userDetailsData?.email : '-'}</Typography>
									</Grid>
								</Grid>
							</Grid>
							<Grid item xs={12} sm={12} md={6}>
								<Grid container direction="column" justifyContent="flex-start">
									<Grid item>
										<Typography variant="body1">Gender</Typography>
									</Grid>
									<Grid item>
										<Typography variant="subtitle1">
											{userDetailsData?.gender ? userDetailsData?.gender : '-'}
										</Typography>
									</Grid>
								</Grid>
							</Grid>
						</Grid>
					</Card>
				</Grid>

				<Grid container direction="row" justifyContent="flex-start" spacing={2} mt={5}>
					<Grid item xs={12} sm={12} md={12}>
						<Typography variant="h5">History</Typography>
					</Grid>
					<Grid item xs={12} sm={12} md={12}>
						<CustomListComponent data={data} />
					</Grid>
				</Grid>
			</Grid>

			<WarningModal open={openDeleteModal} handleClose={toggleDeleteModal} buttonActions={deleteModalButtonActions}>
				<Typography variant="subtitle1" id="modal-modal-title" align="center">
					Are you Sure? <br />
					You want to delete this Customer!
				</Typography>
			</WarningModal>
			<WarningModal
				open={openStatusUpdateModal}
				handleClose={toggleStatusUpdateModal}
				buttonActions={statusChangeModalButtonActions}>
				<Grid item xs={12} sm={12} md={12}>
					<Typography variant="subtitle1" id="modal-modal-title" align="center">
						Are you Sure? <br />
						You want to {userDetailsData?.status === 'active' ? 'Deactivate' : 'Activate'} this Customer!
					</Typography>
				</Grid>
			</WarningModal>
			<WarningModal
				open={showCancelBooking}
				handleClose={() => setShowCancelBooking(false)}
				buttonActions={cancelBookingModalButtonActions}>
				<Grid item xs={12} sm={12} md={12}>
					<Typography variant="subtitle1" id="modal-modal-title" align="center">
						Are you Sure? <br />
						You want to cancel this booking!
					</Typography>
				</Grid>
			</WarningModal>
			<FreezeModal
				open={showFreezePackage}
				handleClose={() => {
					setShowFreezePackage(false);
					setFreezelId(null);
				}}
				userId={freezeId}>
				<Grid item xs={12} sm={12} md={12}>
					<Typography variant="subtitle1" id="modal-modal-title" align="center">
						Are you Sure? <br />
						You want to freeze this package!
					</Typography>
				</Grid>
			</FreezeModal>
			<FreezeInfo handleClose={() => setShowFreezeInfo(false)} open={showFreezeInfo} data={FreezelDetails} />
			<RecheduleList
				handleClose={() => {
					setShowRescheduleModal(false);
					setRescheduleDetails(null);
					setRescheduleDates(null);
				}}
				open={showRescheduleModal}
				dates={rescheduleDates}
				data={rescheduleDetails}
			/>
		</>
	);
};

export default UsersDetails;

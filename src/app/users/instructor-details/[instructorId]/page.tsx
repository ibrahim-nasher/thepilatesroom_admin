'use client';

// import CustomListComponent from "@/component/CustomListComponent";
import WarningModal, { ButtonActionProps } from '@/component/Modal/WarningModal/WarningModal';
import TYPES from '@/component/table/dataTypes';
import {
	GET_INSTRUCTOR_DETAILS,
	INSTRUCTOR_CLASSES_LIST,
	INSTRUCTOR_EARNINGS_LIST,
	INSTRUCTOR_TRANSACTION_LIST,
} from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { Button, Card, Grid, Typography } from '@mui/material';
import Image from 'next/image';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import defaultPic from '../../../../assets/login/dummyProfile.png';
import { Box, Loading } from '@/wrappers';
import { capitalizedStr } from '@/constants/functions';
import moment from 'moment';
import dynamic from 'next/dynamic';
import { capitalizeFirstLetter } from '@/component/table/Table';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'));

const InstructorDetails: React.FC = () => {
	const [tab, setTab] = useState(0);
	const [instructorDetailsData, setInstructorDetailsData] = useState<any>();
	const [instructorClassesData, setInstructorClassesData] = useState<any>();
	const [status, setStatus] = useState<boolean>(false);
	const [openStatusUpdateModal, setOpenStatusUpdateModal] = useState(false);
	const [openDeleteModal, setOpenDeleteModal] = useState(false);

	const { instructorId } = useParams();

	const router = useRouter();

	const getInstructorById = useQuery(
		GET_INSTRUCTOR_DETAILS,
		() =>
			http
				.get(`/v1/admin/userDetail/${instructorId}`)
				.then((response: any) => {
					setInstructorDetailsData(response.data.userDetails);
					setStatus(response.data.userDetails.status === 'active' ? true : false);
				})
				.catch((response: any) => {
					console.log('error : ', response.response.data.error);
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

	const handleUpdateInstructorStatus = () => {
		const updateData = {
			id: instructorId,
			status: instructorDetailsData?.status === 'active' ? 'inactive' : 'active',
		};
		http
			.patch(`/v1/admin/editUserProfile`, updateData)
			.then((res) => {
				if (res) {
					toggleStatusUpdateModal();
					toast.success('Status changed successfully.');
					getInstructorById.refetch();
				}
			})
			.catch((err) => {
				toast.error('error : ', err);
			});
	};

	const handleDeleteInstructor = () => {
		http
			.delete(`/v1/admin/deleteInstructor/${instructorId}`)
			.then((res) => {
				toast.success('Instructor deleted successfully!');
				toggleDeleteModal();
				router.push('/users');
			})
			.catch((error) => {
				toast.error(error);
			});
	};

	const statusChangeModalButtonActions: ButtonActionProps[] = [
		{
			buttonLabel: instructorDetailsData?.status === 'active' ? 'Deactivate' : 'Activate',
			varient: 'contained',
			color: instructorDetailsData?.status === 'active' ? 'secondary' : 'primary',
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
	const customComponent = (userDetail: any) => {
		return (
			<Grid container justifyContent="start">
				{userDetail.status && (
					<>
						<Box
							width={'10px'}
							height={'10px'}
							mr={'4px'}
							mt={'8px'}
							sx={{
								borderRadius: ' 17px',
								background:
									userDetail.status == 'completed' ? '#1EC27B' : userDetail.status == 'failed' ? '#f44336' : '#000000',
							}}></Box>
						<Typography
							sx={{
								fontWeight: '500',
								color: '#1f1f1f',
							}}>
							{capitalizeFirstLetter(userDetail.status)}
						</Typography>
					</>
				)}
			</Grid>
		);
	};
	const customTime = (details: any) => {
		// moment(obj?.from_time,"HH:mm:ss").format("hh:mm A")
		return (
			<>
				{moment(details.class_bookings.from_time, 'HH:mm:ss').format('hh:mm A')}--
				{moment(details.class_bookings.to_time, 'HH:mm:ss').format('hh:mm A')}
			</>
		);
	};

	const data = {
		// heading: "Classes",
		tabs: [
			{
				tab: {
					label: 'Transaction',
				},
				// addButton: {
				//     label: "Create New Class",
				//     url: "/classes/create-classes",
				// },
				table: {
					headers: [
						{
							id: 'payment_date',
							label: 'Date',
						},
						{
							id: 'amount',
							label: 'Amount',
						},
						{
							id: 'payment_type',
							label: 'Method',
						},
						{
							id: 'transaction_type',
							label: 'Transaction Type',
						},
						{
							id: 'status',
							label: 'Status',
						},
						{
							id: 'details_link',
							label: '',
							sortBy: false,
							align: 'centre',
						},
					],
					tableQuery: {
						queryKey: INSTRUCTOR_TRANSACTION_LIST,
						queryApiUrl: `/v1/admin/getInstructorTransactionAdmin/${instructorId}`,
						apiDataKey: 'class_booking',
					},
					cell_types: [
						{
							type: TYPES.STRING,
							dataKey: ['payment_date'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['amount'],
							prefix: 'SAR',
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['payment_type'],
							// align: "center",
						},
						{
							type: TYPES.STRING,
							dataKey: ['transaction_type'],
						},
						{
							type: TYPES.CUSTOM,
							dataKey: ['status'],
							options: {
								render: customComponent,
							},
						},
						{
							type: TYPES.BUTTON,
							align: 'right',
							options: {
								title: 'View Details',
								variant: 'text',
								textColor: 'primary',
								isLink: true,
								href: `/transactions/transaction-details/`,
								// sx: { py: 2 },
							},
						},
						// {
						//     type: TYPES.BUTTON,
						//     align: "left",
						//     options: {
						//         title: "Refund",
						//         variant: "outlined",
						//         textColor: "primary",
						//         isLink: true,
						//         href: `#`,
						//         // sx: { py: 2 },
						//     },
						// },
					],
				},
			},
			{
				tab: {
					label: 'classes',
				},
				// addButton: {
				//     label: "Create New Class",
				//     url: "/classes/create-classes",
				// },
				table: {
					headers: [
						{
							id: 'class_name',
							label: 'Name',
							sortBy: true,
						},
						{
							id: 'package.package_name',
							label: 'Package',
							sortBy: true,
						},
						{
							id: 'package_session',
							label: 'Session',
							sortBy: true,
						},
						{
							id: 'user.full_name',
							label: 'User',
							sortBy: true,
						},
						{
							id: 'class_date',
							label: 'Date',
							sortBy: true,
						},
						{
							id: 'time',
							label: 'Time',
							sortBy: true,
						},
						// {
						//     id: 'details_link',
						//     label: '',
						//     sortBy: false,
						//     align: "right",
						// },
					],
					tableQuery: {
						queryKey: INSTRUCTOR_CLASSES_LIST,
						queryApiUrl: `/v1/admin/getInstructorBookings/${instructorId}`,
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
							dataKey: ['package.package_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_session'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['user.full_name'],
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
						// {
						//     type: TYPES.BUTTON,
						//     align: "right",
						//     options: {
						//         title: "View Details",
						//         variant: "text",
						//         textColor: "primary",
						//         color:'secondary',
						//         isLink: true,
						//         href: `#`,
						//         sx: { py: 2 },
						//     },
						// }
					],
				},
			},
			{
				tab: {
					label: 'earning',
				},
				// addButton: {
				//     label: "Create New Class",
				//     url: "/classes/create-classes",
				// },
				table: {
					headers: [
						{
							id: 'class_name',
							label: 'Class Name',
						},
						{
							id: 'class_date',
							label: 'Date',
						},
						{
							id: 'instructor_amount',
							label: 'Amount',
						},
						{
							id: 'time',
							label: 'Time',
						},
						{
							id: 'user.full_name',
							label: 'User',
						},
						{
							id: 'package.package_name',
							label: 'Package',
						},
						{
							id: 'package_session',
							label: 'Session',
						},
					],
					// dummyData: [
					//     { id: '11', date: '2023-12-26', class_name:'Himanshu', amount:'SAR 2034', time: '10:00  AM - 11:00 AM', user:'Himanshu', package:'10 class package' },
					//     { id: '11', date: '2023-12-26', class_name:'Himanshu', amount:'SAR 2034', time: '10:00  AM - 11:00 AM', user:'Himanshu', package:'10 class package' },
					//     { id: '11', date: '2023-12-26', class_name:'Himanshu', amount:'SAR 2034', time: '10:00  AM - 11:00 AM', user:'Himanshu', package:'10 class package' },
					//     { id: '11', date: '2023-12-26', class_name:'Himanshu', amount:'SAR 2034', time: '10:00  AM - 11:00 AM', user:'Himanshu', package:'10 class package' },
					//     { id: '11', date: '2023-12-26', class_name:'Himanshu', amount:'SAR 2034', time: '10:00  AM - 11:00 AM', user:'Himanshu', package:'10 class package' },
					// ],
					tableQuery: {
						queryKey: INSTRUCTOR_EARNINGS_LIST,
						queryApiUrl: `/v1/admin/getInstructorEarningAdmin/${instructorId}`,
						apiDataKey: 'class_booking',
					},
					cell_types: [
						{
							type: TYPES.STRING,
							dataKey: ['class_bookings.class_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['class_bookings.class_date'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['class_bookings.instructor_amount'],
							prefix: 'SAR',
						},
						{
							type: TYPES.CUSTOM,
							dataKey: ['class_bookings.from_time,class_bookings.to_time'],
							align: 'left',
							options: {
								render: customTime,
							},
						},
						{
							type: TYPES.STRING,
							dataKey: ['class_bookings.user.full_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['class_bookings.package.package_name'],
						},
						{
							type: TYPES.STRING,
							dataKey: ['class_bookings.package_session'],
						},
					],
				},
			},
		],
	};

	if (getInstructorById.isFetching) {
		return <Loading />;
	}

	return (
		<>
			<Grid container direction="row" justifyContent="space-between" alignItems="center" alignContent="center" mb={3}>
				<Grid item>
					<h1>Instructor Details</h1>
				</Grid>
				<Grid item>
					<Button
						variant="outlined"
						color="primary"
						onClick={() => router.push(`/users/edit-instructor/${instructorId}`)}
						sx={{ marginRight: '1rem' }}>
						Edit
					</Button>
					&nbsp;
					<Button
						variant="outlined"
						color={status ? 'secondary' : 'primary'}
						onClick={toggleStatusUpdateModal}
						sx={{ marginRight: '1rem' }}>
						{status ? 'Deactivate Instructor' : 'Activate Instructor'}
					</Button>
					&nbsp;
					<Button variant="outlined" color="secondary" onClick={toggleDeleteModal}>
						Delete Instructor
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
											src={instructorDetailsData?.profile_image ? instructorDetailsData?.profile_image : defaultPic}
											width={68}
											height={68}
											alt="customer"
											className="customerPic"
										/>
									</Grid>
									<Grid item>
										<Grid container direction="column" justifyContent="flex-start">
											<Grid item>
												<Typography variant="subtitle1">
													{instructorDetailsData?.full_name ? instructorDetailsData?.full_name : '-'}
												</Typography>
											</Grid>
											<Grid item>
												<Typography variant="body1">
													{instructorDetailsData?.phone_number
														? instructorDetailsData?.country_code + ' ' + instructorDetailsData?.phone_number
														: '-'}
												</Typography>
											</Grid>
										</Grid>
									</Grid>
								</Grid>
							</Grid>
							<Grid item>
								<div
									className={
										instructorDetailsData?.status === 'active' ? 'customerActiveStatus' : 'customerDeactiveStatus'
									}>
									{capitalizedStr(instructorDetailsData?.status)}
								</div>
							</Grid>
							{/* <Grid item>
                                <div className="customerStatus">
                                    Active
                                </div>
                            </Grid> */}
						</Grid>

						<Grid
							container
							direction="row"
							justifyContent="flex-start"
							alignItems="center"
							alignContent="center"
							mt={1}>
							<Grid item xs={12} sm={12} md={6}>
								<Grid container direction="column" justifyContent="flex-start">
									<Grid item>
										<Typography variant="body1">Email Id</Typography>
									</Grid>
									<Grid item>
										<Typography variant="subtitle1">
											{instructorDetailsData?.email ? instructorDetailsData?.email : '-'}
										</Typography>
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
											{instructorDetailsData?.gender ? instructorDetailsData?.gender : '-'}
										</Typography>
									</Grid>
								</Grid>
							</Grid>
						</Grid>
					</Card>
				</Grid>
			</Grid>
			{instructorDetailsData?.bio ? (
				<Grid container direction="row" justifyContent="flex-start" spacing={2} mt={5}>
					<Grid item xs={12} sm={12} md={12}>
						<Typography variant="h5">Bio</Typography>
					</Grid>
					<Grid item xs={12} sm={12} md={12}>
						<Typography variant="subtitle1">{instructorDetailsData?.bio ? instructorDetailsData?.bio : '-'}</Typography>
					</Grid>
				</Grid>
			) : (
				<></>
			)}
			<Grid container direction="row" justifyContent="flex-start" spacing={2} mt={5}>
				<Grid item xs={12} sm={12} md={12}>
					<Typography variant="h5">History</Typography>
				</Grid>
				<Grid item xs={12} sm={12} md={12}>
					<CustomListComponent data={data} />
				</Grid>
			</Grid>

			{/* <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
                alignContent="center"
            >
                <Grid item>
                    <Box sx={{ width: '100%' }}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tabs value={tab} className="tabs">
                                <Tab label="Transaction" onClick={() => setTab(0)} />
                                <Tab label="Classes" onClick={() => setTab(1)} />
                            </Tabs>
                        </Box>
                    </Box>
                </Grid>
            </Grid> */}

			<WarningModal open={openDeleteModal} handleClose={toggleDeleteModal} buttonActions={deleteModalButtonActions}>
				<Typography variant="subtitle1" id="modal-modal-title" align="center">
					Are you Sure? <br />
					You want to delete this Instructor!
				</Typography>
			</WarningModal>
			<WarningModal
				open={openStatusUpdateModal}
				handleClose={toggleStatusUpdateModal}
				buttonActions={statusChangeModalButtonActions}>
				<Grid item xs={12} sm={12} md={12}>
					<Typography variant="subtitle1" id="modal-modal-title" align="center">
						Are you Sure? <br />
						You want to {instructorDetailsData?.status === 'active' ? 'Deactivate' : 'Activate'} this Instructor!
					</Typography>
				</Grid>
			</WarningModal>
		</>
	);
};

export default InstructorDetails;

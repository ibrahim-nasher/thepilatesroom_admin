'use client';

import WarningModal, { ButtonActionProps } from '@/component/Modal/WarningModal/WarningModal';
import OopsPage from '@/component/Oops';
import { getPropByString } from '@/component/table/Table';
import { PACKAGE_BY_ID } from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { Loading } from '@/wrappers';
import { Box, Button, Grid, Typography } from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import Image from "next/image";
import defaultPic from "../../../../assets/users/default.svg"

interface dataShowListProps {
	label: string;
	joinBy?: string;
	dataKey: string[];
	prefix?: string | undefined;
	sufix?: string | undefined;
	responsive: {
		xs?: number;
		sm?: number;
		md?: number;
	};
}

const BookingDetails: React.FC = () => {
	const router = useRouter();
	const { classId } = useParams();
	const [status, setStatus] = useState<boolean>(false);
	const [enrolledUserDetails, setEnrolledUserDetails] = useState<any>();
	const [packageDetails, setPackageDetails] = useState<any>();
	const [openStatusUpdateModal, setOpenStatusUpdateModal] = useState(false);
	const [openDeleteModal, setOpenDeleteModal] = useState(false);
	const getPackageById = useQuery(PACKAGE_BY_ID, () =>
		http.get(`/v1/admin/getUserByClass?class_id=${classId}&limit=1000`).then((response: any) => {
			setEnrolledUserDetails(response.data.userDetails);
			// setPackageDetails(response.data.packageDetail);
			// setStatus(response.data.packageDetail.status === 'active' ? true : false);
		}).catch((response) => {
			console.log(response);

			// if (response.data.error === 'Failed to fetch package') {
			// 	return;
			// }
			// toast.error('error : ' + response.data.error);
		}),
		{
			enabled: true, // Set to true to fetch data on component load
		},
	);

	// const toggleDeleteModal = () => {
	// 	setOpenDeleteModal(!openDeleteModal);
	// };

	// const toggleStatusUpdateModal = () => {
	// 	setOpenStatusUpdateModal(!openStatusUpdateModal);
	// };

	// const handleUpdatePackageStatus = () => {
	// 	const updateData = {
	// 		status: packageDetails?.status === 'active' ? 'inactive' : 'active',
	// 	};
	// 	http
	// 		.patch(`/v1/package/edit/${classId}`, updateData)
	// 		.then((res) => {
	// 			if (res) {
	// 				toggleStatusUpdateModal();
	// 				toast.success('Status changed successfully.');
	// 				getPackageById.refetch();
	// 			}
	// 		})
	// 		.catch((err) => {
	// 			toast.error('error : ', err);
	// 		});
	// };
	// const handleDeletePackage = () => {
	// 	http
	// 		.delete(`/v1/package/delete/${classId}`)
	// 		.then((res) => {
	// 			toast.success('Package deleted successfully!');
	// 			toggleDeleteModal();
	// 			router.push('/packages');
	// 		})
	// 		.catch((error) => {
	// 			toast.error(error);
	// 		});
	// };

	// const dataShowList: dataShowListProps[] = [
	// 	{
	// 		label: 'Package Name',
	// 		dataKey: ['package_name'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 	},
	// 	{
	// 		label: 'Package Name (Arabic)',
	// 		dataKey: ['package_name_ar'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 	},
	// 	{
	// 		label: 'Session',
	// 		dataKey: ['package_session.package_session'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 	},
	// 	{
	// 		label: 'Amount',
	// 		dataKey: ['price'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 		prefix: 'SAR',
	// 	},
	// 	{
	// 		label: 'Duration',
	// 		dataKey: ['duration'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 		sufix: 'months',
	// 	},
	// 	{
	// 		label: 'Status',
	// 		dataKey: ['status'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 	},
	// 	{
	// 		label: 'Class Limit',
	// 		dataKey: ['class_limit'],
	// 		responsive: { xs: 12, sm: 6, md: 3 },
	// 	},
	// ];

	// if (getPackageById.isFetching) {
	// 	return <Loading />;
	// }

	// if (getPackageById.isFetched && !packageDetails) {
	// 	return <OopsPage />;
	// }

	// const deleteModalButtonActions: ButtonActionProps[] = [
	// 	{
	// 		buttonLabel: 'Delete',
	// 		varient: 'contained',
	// 		color: 'secondary',
	// 		onClick: handleDeletePackage,
	// 		responsive: { xs: 12, sm: 6, md: 6 },
	// 	},
	// 	{
	// 		buttonLabel: 'Cancel',
	// 		varient: 'contained',
	// 		color: 'primary',
	// 		onClick: toggleDeleteModal,
	// 		responsive: { xs: 12, sm: 6, md: 6 },
	// 	},
	// ];

	// const statusChangeModalButtonActions: ButtonActionProps[] = [
	// 	{
	// 		buttonLabel: packageDetails.status === 'active' ? 'Deactivate' : 'Activate',
	// 		varient: 'contained',
	// 		color: packageDetails.status === 'active' ? 'secondary' : 'primary',
	// 		onClick: handleUpdatePackageStatus,
	// 		responsive: { xs: 12, sm: 6, md: 6 },
	// 	},
	// 	{
	// 		buttonLabel: 'Cancel',
	// 		varient: 'outlined',
	// 		color: 'primary',
	// 		onClick: toggleStatusUpdateModal,
	// 		responsive: { xs: 12, sm: 6, md: 6 },
	// 	},
	// ];

	return (
		<Box>
			{/* <Grid container direction="row" justifyContent="space-between" alignItems="center" alignContent="center" mb={5}>
				<Grid item>
					<Typography variant="h4" color="primary">
						Package Details
					</Typography>
				</Grid>
				<Grid item>
					<Button
						variant="outlined"
						color="primary"
						onClick={() => router.push(`/packages/edit-package/${classId}`)}
						sx={{ marginRight: '1rem' }}>
						Edit
					</Button>
					<Button variant="outlined" color={status ? 'secondary' : 'primary'} onClick={toggleStatusUpdateModal}>
						{status ? 'Deactivate Package' : 'Activate Package'}
					</Button>
				</Grid>
			</Grid>
			<Grid container className="detailsBackColor" marginBottom={2}>
				{dataShowList.map((data, index) => {
					return (
						getPropByString(packageDetails, data.dataKey, data?.prefix, data?.sufix) && (
							<Grid padding={1} key={index} item {...data.responsive}>
								<Typography variant="subtitle1">{data.label}</Typography>
								<Typography variant="body1">
									{getPropByString(packageDetails, data.dataKey, data?.prefix, data?.sufix)}
								</Typography>
							</Grid>
						)
					);
				})}
				<Grid padding={1} key={10} item xs={12} sm={6} md={6}>
					<Typography variant="subtitle1">Categories</Typography>
					<Typography variant="body1">
						{packageDetails?.category_data?.map((ele: any, index: number) => {
							return ele?.category_name + `${index !== packageDetails?.category_data?.length - 1 ? ', ' : ''}`
						})}
					</Typography>
				</Grid>
			</Grid>
			<Grid container>
				<Grid item xs={12} sm={12} md={12} marginBottom={2}>
					<Typography variant="subtitle1">Description</Typography>
					<Typography variant="body1">{getPropByString(packageDetails, ['description'])}</Typography>
					<Typography variant="caption">{getPropByString(packageDetails, ['description_ar'])}</Typography>
				</Grid>
				<Grid item xs={12} sm={12} md={12} marginBottom={2}>
					<Button variant="outlined" color="secondary" onClick={toggleDeleteModal}>
						Delete Package
					</Button>
				</Grid>
			</Grid> */}
			{/* delete warning modal */}
			{/* <WarningModal open={openDeleteModal} handleClose={toggleDeleteModal} buttonActions={deleteModalButtonActions}>
				<Typography variant="subtitle1" id="modal-modal-title" align="center">
					Are you Sure? <br />
					You want to delete this package!
				</Typography>
			</WarningModal> */}
			{/* status change warning modal */}
			{/* <WarningModal
				open={openStatusUpdateModal}
				handleClose={toggleStatusUpdateModal}
				buttonActions={statusChangeModalButtonActions}>
				<Typography variant="subtitle1" id="modal-modal-title" align="center">
					Are you Sure? <br />
					You want to {packageDetails.status === 'active' ? 'Deactivate' : 'Activate'} this Package!
				</Typography>
			</WarningModal> */}
			<Grid
				container
				justifyContent="space-between"
				mt={2}
				mb={2}
			>
				<Grid item>
					<Typography variant="h5" color="primary">
						Enrolled Users
					</Typography>
				</Grid>
			</Grid>

			<Grid container direction="row" mb={5}>
				{enrolledUserDetails?.map((item: any, index: number) => {
					return (
						<Grid item xs={6} sm={6} md={3} key={index}>
							<Grid
								container
								direction="row"
								justifyContent="flex-start"
								alignContent="center"
								alignItems="center"
								spacing={1}
							>
								<Grid item>
									<Image
										src={item?.profile_image ? item?.profile_image : defaultPic}
										width={50}
										height={50}
										style={{ borderRadius: '50%' }}
										alt="customer"
									/>
								</Grid>
								<Grid item>
									<Typography variant="h6">{item?.full_name ? item?.full_name : '-'}</Typography>
								</Grid>
							</Grid>
						</Grid>
					)
				})
				}
			</Grid>
		</Box>
	);
};

export default BookingDetails;

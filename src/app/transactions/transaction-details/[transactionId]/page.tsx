'use client';

import WarningModal, { ButtonActionProps } from '@/component/Modal/WarningModal/WarningModal';
import { capitalizeFirstLetter, getPropByString } from '@/component/table/Table';
import { PACKAGE_BY_ID } from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { Loading } from '@/wrappers';
import { Box, Button, Grid, Typography } from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';

interface dataShowListProps {
	label: string;
	dataKey: string[];
	prefix?: string | undefined;
	sufix?: string | undefined;
	responsive: {
		xs?: number;
		sm?: number;
		md?: number;
	};
}

const CategoryDetails: React.FC = () => {
	const router = useRouter();
	const { transactionId } = useParams();
	const [transactionDetails, setTransactionDetails] = useState<any>();
	const [openStatusUpdateModal, setOpenStatusUpdateModal] = useState(false);
	const [openDeleteModal, setOpenDeleteModal] = useState(false);

	const getPackageById = useQuery(
		PACKAGE_BY_ID,
		() =>
			http
				.get(`/v1/admin/getBookingById/${transactionId}`)
				.then((response: any) => {
					console.log('response : ', response);

					setTransactionDetails(response.data.bookingDetails);
					// setStatus(response.data.packageDetail.status === 'active' ? true : false)
				})
				.catch((response) => {
					if (response.response.data.error === 'Failed to fetch package') {
						return;
					}
					toast.error('error : ' + response.response.data.error);
				}),
		{
			enabled: true, // Set to true to fetch data on component load
		},
	);

	const toggleDeleteModal = () => {
		setOpenDeleteModal(!openDeleteModal);
	};

	const toggleStatusUpdateModal = () => {
		setOpenStatusUpdateModal(!openStatusUpdateModal);
	};
	const handleDeleteTransaction = () => {
		http
			.delete(`/v1/admin/deleteAdminTransaction/${transactionId}`)
			.then((res) => {
				toast.success('Transaction deleted successfully!');
				toggleDeleteModal();
				router.push('/transactions');
			})
			.catch((error) => {
				toast.error(error);
			});
	};

	const dataShowList: dataShowListProps[] = [
		{
			label: 'Pay to Name',
			dataKey: ['user.full_name'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Date',
			dataKey: ['payment_date'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Transaction Type',
			dataKey: ['transaction_type'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Amount',
			dataKey: ['amount'],
			responsive: { xs: 12, sm: 6, md: 3 },
			prefix: 'SAR',
		},
		{
			label: 'Method',
			dataKey: ['payment_type'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Status',
			dataKey: ['status'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
	];
	const dataShowList2: dataShowListProps[] = [
		{
			label: 'Transaction ID',
			dataKey: ['id'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Pay to Name',
			dataKey: ['userDetail.full_name'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Payment Date',
			dataKey: ['payment_date'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Transaction Type',
			dataKey: ['transaction_type'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Amount',
			dataKey: ['amount'],
			responsive: { xs: 12, sm: 6, md: 3 },
			prefix: 'SAR',
		},
		{
			label: 'Method',
			dataKey: ['payment_method'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Pacakge',
			dataKey: ['package.package_name'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Category',
			dataKey: ['category.category_name'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
		{
			label: 'Status',
			dataKey: ['status'],
			responsive: { xs: 12, sm: 6, md: 3 },
		},
	];

	if (getPackageById.isFetching) {
		return <Loading />;
	}

	// if (getPackageById.isFetched && !transactionDetails) {
	//   return <OopsPage />
	// }

	const deleteModalButtonActions: ButtonActionProps[] = [
		{
			buttonLabel: 'Delete',
			varient: 'contained',
			color: 'secondary',
			onClick: handleDeleteTransaction,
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

	const handleMarkAsRead = async () => {
		let payload = {
			type: "refund",
			uid: transactionDetails?.userDetail?.id,
		}
		await http.patch(`/v1/admin/editBooking/${transactionId}`, payload).then((res) => {
			toast.success('Transaction marked as read successfully!');
			router.push('/transactions');
		});
	}

	return (
		<Box>
			<Grid container direction="row" justifyContent="space-between" alignItems="center" alignContent="center" mb={5}>
				<Grid container justifyContent="space-between" marginBottom={1}>
					<Typography variant="h4" color="primary">
						Transactions Details
					</Typography>
					{(transactionDetails?.transaction_type === 'income' && transactionDetails?.status == "completed") &&
						<Grid item>
							<Button
								variant="contained"
								color="primary"
								onClick={() => handleMarkAsRead()}
							>
								Mark As Refund
							</Button>
						</Grid>}
				</Grid>
				{transactionDetails?.transaction_type === 'expense' && (
					<Grid item>
						<Button
							variant="outlined"
							color="primary"
							onClick={() => router.push(`/transactions/edit-transaction/${transactionId}`)}
							sx={{ marginRight: '1rem' }}>
							Edit
						</Button>
						&nbsp;
						<Button variant="outlined" color="secondary" onClick={() => toggleDeleteModal()}>
							Delete Transaction
						</Button>
					</Grid>
				)}
			</Grid>
			<Grid container className="detailsBackColor" marginBottom={2}>
				{dataShowList2.map((data, index) => {
					return (
						getPropByString(transactionDetails, data.dataKey, data?.prefix, data?.sufix) && (
							<Grid padding={1} key={index} item {...data.responsive}>
								<Typography variant="subtitle1">{data.label}</Typography>
								<Typography variant="body1">
									{capitalizeFirstLetter(getPropByString(transactionDetails, data.dataKey, data?.prefix, data?.sufix))}
								</Typography>
							</Grid>
						)
					);
				})}
			</Grid>
			{getPropByString(transactionDetails, ['description']) && (
				<Grid container>
					<Grid item xs={12} sm={12} md={12} marginBottom={2}>
						<Typography variant="subtitle1">Description</Typography>
						<Typography variant="body1">{getPropByString(transactionDetails, ['description'])}</Typography>
					</Grid>
				</Grid>
			)}
			{/* delete warning modal */}
			<WarningModal open={openDeleteModal} handleClose={toggleDeleteModal} buttonActions={deleteModalButtonActions}>
				<Typography variant="subtitle1" id="modal-modal-title" align="center">
					Are you Sure? <br />
					You want to delete this Transaction!
				</Typography>
			</WarningModal>
		</Box>
	);
};

export default CategoryDetails;

'use client';

// import CustomListComponent from '@/component/CustomListComponent';
import { capitalizeFirstLetter } from '@/component/table/Table';
import TYPES from '@/component/table/dataTypes';
import { PACKAGE_LIST } from '@/constants/QueryKeys';
import { Box, Grid, Typography } from '@mui/material';
import React from 'react';
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))

const Package = () => {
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
								color: '#1f1f1f'
							}}>
							{capitalizeFirstLetter(userDetail.status)}
						</Typography>
					</>
				)}
			</Grid>
		);
	};

	const merchantTransactionIdCustomComponent = (userDetail: any) => {
		return (
			<Typography
				sx={{
					color: '#1f1f1f',
					fontSize: '14px',
				}}>
				{userDetail.merchantTransactionId}
			</Typography>
		);
	}
	const data = {
		heading: 'Transactions',
		tabs: [
			{
				tab: {
					label: 'transaction',
				},
				addButton: {
					label: 'Create New',
					url: '/transactions/create-transaction',
				},
				table: {
					headers: [
						{
							id: 'merchantTransactionId',
							label: 'Transaction ID',
						},
						{
							id: 'user.full_name',
							label: 'Name',
						},
						{
							id: 'payment_date',
							label: 'Date',
						},
						{
							id: 'transaction_type',
							label: 'Transaction Type',
						},
						{
							id: 'Payment_type',
							label: 'Payment Type',
						},
						{
							id: 'amount',
							label: 'Amount',
						},
						// {
						//   id:'status',
						//   label:'Status',
						// },
						{
							id: 'payment_type',
							label: 'Method',
						},
						{
							id: 'status',
							label: 'Status',
						},
						{
							id: 'details_link',
							label: '',
							align: 'right',
						},
					],
					tableQuery: {
						queryKey: PACKAGE_LIST,
						queryApiUrl: '/v1/admin/getAllTransactionsAdmin',
						apiDataKey: 'package_transaction',
					},
					cell_types: [
						{
							type: TYPES.CUSTOM,
							dataKey: ['merchantTransactionId'],
							options: {
								render: merchantTransactionIdCustomComponent,
							},
						},
						{
							type: TYPES.STRING,
							dataKey: ['user_name'],
						},
						{
							type: TYPES.STRING,
							dataKey: ['createdAt'],
						},
						{
							type: TYPES.STRING,
							dataKey: ['transaction_type'],
						},
						{
							type: TYPES.STRING,
							dataKey: ['payment_type'],
						},
						{
							type: TYPES.STRING,
							dataKey: ['paid_amount'],
							prefix: 'SAR',
						},
						// {
						//   type: TYPES.CUSTOM,
						//   dataKey: ["status"],
						// },
						{
							type: TYPES.STRING,
							dataKey: ['payment_method'],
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
								sx: { py: 2 },
							},
						},
					],
				},
			},
		],
	};
	return (
		<Box>
			<CustomListComponent data={data} />
		</Box>
	);
};

export default Package;

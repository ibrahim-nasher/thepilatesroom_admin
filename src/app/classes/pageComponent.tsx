'use client';

// import CustomListComponent from '@/component/CustomListComponent'
import TYPES from '@/component/table/dataTypes';
import { CLASSES_LIST } from '@/constants/QueryKeys';
import { setTokenInHeaders } from '@/utils/http';
import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))


const Classes = () => {
	if (typeof window !== 'undefined') {
		setTokenInHeaders();
	}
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
								background: userDetail.status == 'active' ? '#1EC27B' : '#f44336',
							}}></Box>
						<Typography sx={{ fontWeight: '500', color: userDetail.status == 'active' ? '#1EC27B' : '#f44336' }}>
							{userDetail.status == 'active' ? 'Active' : 'Deactive'}
						</Typography>
					</>
				)}
			</Grid>
		);
	};
	const data = {
		heading: 'Classes',
		tabs: [
			{
				tab: {
					label: 'classes',
				},
				addButton: {
					label: 'Create New Class',
					url: '/classes/create-classes',
				},
				table: {
					headers: [
						{
							id: 'class_name',
							label: 'Class Name',
							sortBy: true,
						},
						{
							id: 'category',
							label: 'Category',
						},
						{
							id: 'session',
							label: 'Session',
						},
						{
							id: 'instructor',
							label: 'Instructor',
						},
						// {
						// 	id: 'date',
						// 	label: 'Date',
						// },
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
						queryKey: CLASSES_LIST,
						queryApiUrl: '/v1/admin/classList',
						apiDataKey: 'classes',
					},
					cell_types: [
						{
							type: TYPES.STRING,
							dataKey: ['class_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['category.category_name'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['package_session.package_session'],
							align: 'left',
						},
						{
							type: TYPES.STRING,
							dataKey: ['instructor.full_name'],
							// align: "center",
						},
						// {
						// 	type: TYPES.DATE,
						// 	dataKey: ['class_schedule'],
						// 	// align: "center",
						// },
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
								href: `/classes/classes-details/`,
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

export default Classes;
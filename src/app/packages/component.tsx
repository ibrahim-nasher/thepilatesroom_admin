'use client';

// import CustomListComponent from '@/component/CustomListComponent'
import TYPES from '@/component/table/dataTypes';
import { PACKAGE_LIST } from '@/constants/QueryKeys';
import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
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
    heading: "Packages",
    tabs: [
      {
        tab: {
          label: 'packages'
        },
        addButton: {
          label: "Create New",
          url: "/packages/create-package",
        },
        table: {
          headers: [
            {
              id:'package_name',
              label:'Pacakge Name',
              sortBy:true,
            },
            {
              id:'session_id',
              label:'Session',
              sortBy:true,
            },
            {
              id:'category_id',
              label:'Category',
              sortBy:true,
            },
            {
              id:'price',
              label:'Amount',
              sortBy:true,
            },
            {
              id:'duration',
              label:'Duration',
              sortBy:true,
            },
            {
              id:'status',
              label:'Status',
              sortBy:true,
            },
            {
              id:'details_link',
              label:'',
              sortBy:false,
              align: "right",
            },
          ],
          tableQuery: {
            queryKey: PACKAGE_LIST,
            queryApiUrl: "/v1/package?type=all",
            apiDataKey: 'packages'
          },
          cell_types: [
            {
              type: TYPES.STRING,
              dataKey: ["package_name"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["package_session.package_session"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["categoryCombinedNames"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["price"],
              prefix:'SAR',
            },
            {
              type: TYPES.STRING,
              dataKey: ["duration"],
              sufix:"months",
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
              align: "right",
              options: {
                title: "View Details",
                variant: "text",
                textColor: "primary",
                isLink: true,
                href: `/packages/package-details/`,
                sx: { py: 2 },
              },
            },
          ],
        }
      }
    ],
  };
  return (
    <Box>
      <CustomListComponent data={data} />
    </Box>
  )
}

export default Package
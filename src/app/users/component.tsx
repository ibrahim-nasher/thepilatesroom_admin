"use client";

import TYPES from "@/component/table/dataTypes";
import { Box, Grid, Typography } from "@mui/material";
import { INSTRUCTOR_LIST, USERS_LIST } from "@/constants/QueryKeys";
// import CustomListComponent from "@/component/CustomListComponent";
import { setTokenInHeaders } from "@/utils/http";
import { useEffect } from "react";
import dynamic from "next/dynamic";
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))

const Users = () => {
  if (typeof window !== 'undefined') {
		setTokenInHeaders();
	}
  useEffect(()=>{
    if (typeof window !== 'undefined') {
      setTokenInHeaders();
    }
  },[])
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
							{userDetail.status == 'active' ? 'Active' : 'Inactive'}
						</Typography>
					</>
				)}
			</Grid>
		);
	};
  const data = {
    heading: "Users",
    tabs: [
      {
        tab: {
          label: 'users'
        },
        addButton: {
          label: "Create New Users",
          url: "/users/create-user",
        },
        table: {
          headers: [
            {
              id: 'full_name',
              label: 'Name',
              sortBy: true,
            },
            {
              id: 'email',
              label: 'Email Id',
              sortBy: true,
            },
            {
              id: 'phone_number',
              label: 'Phone no',
              sortBy: true,
            },
            {
              id: 'gender',
              label: 'Gender',
              sortBy: true,
            },
            {
              id: 'status',
              label: 'Status',
              sortBy: true,
            },
            {
              id: 'details_link',
              label: '',
              sortBy: false,
              align: "right",
            },
          ],
          tableQuery: {
            queryKey: USERS_LIST,
            queryApiUrl: "/v1/admin/userList",
            apiDataKey: 'userList'
          },
          cell_types: [
            {
              type: TYPES.STRING,
              dataKey: ["full_name"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["email"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["country_code", "phone_number"],
              joinBy: ' '
            },
            {
              type: TYPES.STRING,
              dataKey: ["gender"],
            },
            {
              type: TYPES.CUSTOM,
              dataKey: ["status"],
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
                href: `/users/users-details/`,
                sx: { py: 2 },
              },
            },
          ],
        }
      },
      {
        tab: {
          label: 'instructor'
        },
        addButton: {
          label: "Create New instructor",
          url: "/users/create-instructor",
        },
        table: {
          headers: [
            {
              id: 'full_name',
              label: 'Name',
              sortBy: true,
            },
            {
              id: 'email',
              label: 'Email Id',
              sortBy: true,
            },
            {
              id: 'phone_number',
              label: 'Phone no',
              sortBy: true,
            },
            {
              id: 'gender',
              label: 'Gender',
              sortBy: true,
            },
            {
              id: 'status',
              label: 'Status',
              sortBy: true,
            },
            {
              id: 'details_link',
              label: '',
              sortBy: false,
              align: "right",
            },
          ],
          tableQuery: {
            queryKey: INSTRUCTOR_LIST,
            queryApiUrl: "/v1/admin/instructorList",
            apiDataKey: 'instructorList'
          },
          cell_types: [
            {
              type: TYPES.STRING,
              dataKey: ["full_name"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["email"],
            },
            {
              type: TYPES.STRING,
              dataKey: ["country_code", "phone_number"],
              joinBy: " "
            },
            {
              type: TYPES.STRING,
              dataKey: ["gender"],
            },
            {
              type: TYPES.CUSTOM,
              dataKey: ["status"],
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
                href: `/users/instructor-details/`,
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
  );
};

export default Users;

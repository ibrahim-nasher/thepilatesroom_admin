// import CustomListComponent from '@/component/CustomListComponent'
import TYPES from '@/component/table/dataTypes';
import { NOTIFICATION_LIST } from '@/constants/QueryKeys';
import { Box } from '@mui/material'
import React from 'react'
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))


const Notification = () => {
  const data = {
    heading: "Notifications",
    tabs: [
      {
        tab: {
          label: 'notification'
        },
        addButton: {
          label: "Add New Notification",
          url: "/notifications/create-notification",
        },
        table: {
          headers: [
            {
              id:'notification_name',
              label:'Notification',
              sortBy:true,
            },
            {
              id:'description',
              label:'Description',
            },
          ],
          tableQuery: {
            queryKey: NOTIFICATION_LIST,
            queryApiUrl: "/v1/admin/getBroadcastMessages?isAdmin=true",
            apiDataKey: 'notifications'
          },
          cell_types: [
            {
              type: TYPES.STRING,
              dataKey: ["title"],
              align: "left",
            },
            {
              type: TYPES.STRING,
              dataKey: ["body"],
              align: "left",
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

export default Notification
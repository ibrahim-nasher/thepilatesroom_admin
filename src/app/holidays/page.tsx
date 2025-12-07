// import CustomListComponent from '@/component/CustomListComponent'
import TYPES from '@/component/table/dataTypes';
import { CATEGORY_LIST } from '@/constants/QueryKeys';
import { Box } from '@mui/material'
import React from 'react'
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))


const Category = () => {
  const data = {
    heading: "Holiday",
    tabs: [
      {
        tab: {
          label: 'holiday'
        },
        addButton: {
          label: "Create New",
          url: "/holidays/create-holiday",
        },
        table: {
          headers: [
            {
              id: 'category_name',
              label: 'Title',
              sortBy: true,
            },
            {
              id: 'description',
              label: 'Start Date',
            },
            {
              id: 'end_date',
              label: 'End Date',
            },
            {
              id: 'classes',
              label: 'Classes',
            },
            {
              id: 'details_link',
              label: '',
              align: "right",
            },
          ],
          tableQuery: {
            queryKey: CATEGORY_LIST,
            queryApiUrl: "/v1/category",
            apiDataKey: 'categories'
          },
          cell_types: [
            {
              type: TYPES.STRING,
              dataKey: ["category_name"],
              align: "left",
            },
            {
              type: TYPES.STRING,
              dataKey: ["category_name"],
              align: "left",
            },
            {
              type: TYPES.STRING,
              dataKey: ["category_name"],
              align: "left",
            },
            {
              type: TYPES.STRING,
              dataKey: ["category_name"],
              align: "left",
            },
            {
              type: TYPES.BUTTON,
              align: "right",
              options: {
                title: "View Details",
                variant: "text",
                textColor: "primary",
                isLink: true,
                href: `/holidays/holiday-details/`,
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

export default Category
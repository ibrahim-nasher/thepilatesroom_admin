'use client';

// import CustomListComponent from '@/component/CustomListComponent'
import TYPES from '@/component/table/dataTypes';
import { PACKAGE_LIST } from '@/constants/QueryKeys';
import { Box, Grid, Typography } from '@mui/material'
import React, { useState } from 'react'
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))


const Booking = () => {

  const data = {
    heading: "Bookings",
    tabs: [
      {
        tab: {
          label: 'bookings'
        },
        addButton: {
          label: "Create New",
          url: "/bookings/create-booking",
        },
        table: {
          headers: [
            {
              id: 'date',
              label: 'Date',
              sortBy: true,
            },
            {
              id: 'time',
              label: 'Time',
              sortBy: true,
            },
            {
              id: 'category',
              label: 'Category',
            },
            {
              id: 'instructor',
              label: 'Instructor',
            },
            {
              id: 'session',
              label: 'Session',
            },
            {
              id: 'details_link',
              label: '',
              sortBy: false,
              align: "right",
            },
          ],
          tableQuery: {
            queryKey: PACKAGE_LIST,
            queryApiUrl: "/v1/classes",
            apiDataKey: 'class_schedule',
            isDataNestedArray: true
          },
          cell_types: [
            {
              type: TYPES.STRING,
              dataKey: ["date"],
            },
            {
              type: TYPES.STRING,
              dataKey: ['from_time', 'to_time'],
              align: 'left',
              // render: (rowData: any) => `${rowData.from_time} to ${rowData.to_time}`,
            },
            {
              type: TYPES.STRING,
              dataKey: ['class_category.category_name'],
              align: 'left',
            },
            {
              type: TYPES.STRING,
              dataKey: ['instructor.full_name'],
              align: "left",
            },
            {
              type: TYPES.STRING,
              dataKey: ['package_session.package_session'],
              align: 'left',
            },
            {
              type: TYPES.BUTTON,
              align: "right",
              options: {
                title: "View Details",
                variant: "text",
                textColor: "primary",
                isLink: true,
                href: `/bookings/booking-details/`,
                sx: { py: 2 },
              },
            },
          ],
          isSearchShow: false,
          isDateRangeShow: true,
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

export default Booking
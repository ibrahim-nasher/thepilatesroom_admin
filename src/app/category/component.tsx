// import CustomListComponent from '@/component/CustomListComponent'
import TYPES from '@/component/table/dataTypes';
import { CATEGORY_LIST } from '@/constants/QueryKeys';
import { Box } from '@mui/material'
import React from 'react'
import dynamic from 'next/dynamic';
const CustomListComponent = dynamic(() => import('@/component/CustomListComponent'))


const Category = () => {
  const data = {
    heading: "Category",
    tabs: [
      {
        tab: {
          label: 'category'
        },
        addButton: {
          label: "Add New Category",
          url: "/category/create-category",
        },
        table: {
          headers: [
            {
              id:'category_name',
              label:'Category',
              sortBy:true,
            },
            {
              id:'description',
              label:'Description',
            },
            {
              id:'image',
              label:'Image',
            },
            {
              id:'details_link',
              label:'',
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
              dataKey: ["description"],
              align: "left",
            },
            {
              type: TYPES.IMAGE,
              dataKey: ["image"],
              align: "center",
            },
            {
              type: TYPES.BUTTON,
              align: "right",
              options: {
                title: "View Details",
                variant: "text",
                textColor: "primary",
                isLink: true,
                href: `/category/category-details/`,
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
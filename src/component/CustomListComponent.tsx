"use client";

import { Box, Button, Card, Grid, Tab, Tabs, Typography } from '@mui/material'
import { useRouter, usePathname } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import Table from './table/Table';
import { useQuery } from 'react-query';
import { http } from '@/utils/http';
import { headerDataPropsType, sortPropsType } from './table/Resources/Components/DataTable';
// import DatePickerController from './forms/controlled/DatePickerController';
import { useForm } from 'react-hook-form';

import dynamic from 'next/dynamic';
import moment from 'moment';
import { format } from 'path';


const ListHeaders = dynamic(() => import('./ListHeaders'))

interface cell_types_props {
  type: string,
  dataKey: string,
}

interface tabDataProps {
  addButton?: {
    label: string,
    url: string,
  },
  tab: {
    label: string,
  },
  table: {
    tableQuery: {
      apiDataKey: string;
      queryKey: string,
      queryApiUrl: string,
      isDataNestedArray?: boolean
    };
    dummyData?: any
    headers: headerDataPropsType[]
    cell_types: cell_types_props[] | { [key: string]: any }
    isSearchShow?: boolean
    isDateRangeShow?: boolean
  },
}

interface earningPropsType {
  from_date?: any,
  to_date?: any
}

interface dataProps {
  data: {
    heading?: string,
    tabs: tabDataProps[]
  }
}

const CustomListComponent = ({ data }: dataProps) => {

  const router = useRouter();
  const [tab, setTab] = useState(0);
  const [tableData, setTableData] = useState()
  const [search, setSearch] = useState<string>("");
  const [lastPage, setLastPage] = useState()

  const [sort, setSort] = useState<sortPropsType>();
  const handleSort = (id: sortPropsType) => setSort(id);

  const [earningData, setEarningData] = useState<earningPropsType>();

  const pathname = usePathname();

  const pageLimit = (pathname == '/packages') ? 100 : 12;

  const handleEarningData = (data: earningPropsType) => {
    setEarningData(data);
  }

  const { control, handleSubmit, formState, reset, setValue, watch } = useForm<earningPropsType>();

  const handleSearch = (v: string) => setSearch(v);

  const [currentPage, setCurrentPage] = useState<number>(1);
  const handlePagination = (v: number) => setCurrentPage(v);

  const [status, setStatus] = useState<string | number[]>("");
  const [totalEarnings, setTotalEarning] = useState<string | number>(0);
  const [totalExpenseAmount, setTotalExpenseAmount] = useState();
  const [totalPaymentAmount, setTotalPaymentAmount] = useState();
  const handleStatusChange = (v: string | number[]) => setStatus(v);
  const from_date = watch('from_date')
  const to_date = watch('to_date')
  const { isDateRangeShow, isSearchShow, headers } = data.tabs[tab].table
  const [dateRange, setDateRange] = useState<any>(
    {
      from_date: moment().subtract(6, 'days').format('YYYY-MM-DD'),
      to_date: moment().format('YYYY-MM-DD')
    }
  )

  const handleDateRangeChange = ({ startDate, endDate }: any) => {
    setDateRange({ from_date: startDate, to_date: endDate })
  };

  const table_list_call = useQuery(
    [data.tabs[tab].table.tableQuery.queryKey, search, currentPage, sort, dateRange],
    () =>
      data.tabs[tab].table.dummyData ?
        setTableData(data.tabs[tab].table.dummyData)
        :
        http.get(data.tabs[tab].table.tableQuery.queryApiUrl,
          { params: earningData ? { page: currentPage, limit: pageLimit, search, from_date: from_date?.format('DD-MM-YYYY'), to_date: to_date?.format('DD-MM-YYYY'), ...sort } : isDateRangeShow ? { page: currentPage, limit: pageLimit, search, from_date: dateRange.from_date, to_date: dateRange.to_date, type: 'individual', session_id: 3, v2: true } : { page: currentPage, limit: pageLimit, search, ...sort } }
        ).then((response) => {
          if (data.tabs[tab].table.tableQuery.isDataNestedArray) {
            // this is for nested array data for bookings
            const data = response.data.class_schedule.flatMap((day: any) =>
              day.timing.map((timing: any) => ({ ...timing, date: day.date, id: timing.class_id }))
            );
            setTableData(data);
          } else {
            setLastPage(response.data.totalPages)
            setTableData(response?.data?.[data.tabs[tab].table.tableQuery.apiDataKey]);
            setTotalExpenseAmount(response?.data?.totalExpenseAmount);
            setTotalPaymentAmount(response?.data?.totalIncomeAmount)
            if (earningData || response?.data?.totalEarningForDates) {
              setTotalEarning(response?.data?.totalEarningForDates)
              // reset({from_date:'',to_date:''})
            }
          }
        }),
    {
      enabled: true,
    }
  );

  useEffect(() => {
    if (earningData) {
      table_list_call.refetch();
    }
  }, [earningData, table_list_call])

  const handleTabChange = (tab: React.SetStateAction<number>) => {
    setTab(tab)
    setSearch('')
    setCurrentPage(1)
    setStatus('')
    reset({ from_date: '', to_date: '' })
  }



  return (
    <Box>
      <Grid container justifyContent="space-between" marginBottom={1}>
        <Grid item>
          <Typography variant="h3" color="primary">{data.heading}</Typography>
        </Grid>
        {data?.tabs[tab]?.addButton?.url && (
          <Grid item>
            <Button
              variant="contained"
              color="primary"
              onClick={() => router.push(`${data?.tabs[tab]?.addButton?.url}`)}
            >
              {data?.tabs[tab]?.addButton?.label}
            </Button>
          </Grid>
        )}
      </Grid>
      {data.tabs?.length > 1 ? (
        <Grid container>
          <Grid alignItems="center" alignContent="center">
            <Tabs value={tab}>
              {data?.tabs?.map((tabData, index) => {
                return (
                  <Tab
                    key={index}
                    label={tabData.tab.label}
                    onClick={() => handleTabChange(index)}
                  />
                );
              })}
            </Tabs>
          </Grid>
        </Grid>
      ) : null}
      <ListHeaders control={control} totalExpenseAmount={totalExpenseAmount} totalPaymentAmount={totalPaymentAmount} totalEarnings={totalEarnings} label={data?.tabs[tab]?.tab?.label} handleSubmit={handleSubmit} handleEarningData={handleEarningData} watch={watch} />
      {/* {data?.tabs[tab]?.tab?.label == 'earning' ?
        <Grid
          container
          direction="row"
          justifyContent="flex-start"
          alignItems="center"
          mt={2}
        >
          <Grid item xs={12} sm={12} md={7}>
            <form onSubmit={handleSubmit(handleEarningData)}>
            <Card elevation={0} className="upcomingClasesCard">
              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
                spacing={2}
              >
                <Grid item xs={12} sm={12} md={5}>
                  <div className="inputFieldDiv">
                    <DatePickerController name="from_date" control={control} label="" />
                  </div>
                </Grid>
                <Grid item xs={12} sm={12} md={5}>
                  <div className="inputFieldDiv">
                    <DatePickerController name="to_date" control={control} label="" />
                  </div>
                </Grid>
                <Grid item xs={12} sm={12} md={2}>
                  <Button variant='contained' type="submit" color='primary' disabled={watch('from_date') && watch('to_date') ? false : true}>Calculate</Button>
                </Grid>
              </Grid>
              <Grid
                container
                direction="row"
                justifyContent="flex-start"
                alignItems="center"
                spacing={2}
                mt={1}
              >
                <Grid item>
                  <Typography variant='body1'>Total Earning</Typography>
                  <Typography variant='h5'>SAR {totalEarnings}</Typography>
                </Grid>
              </Grid>
            </Card>
            </form>
          </Grid>
          <Grid item xs={12} sm={12} md={4}>

          </Grid>
        </Grid>
        : data?.tabs[tab]?.tab?.label == 'transaction' &&
        <Grid
          container
          direction="row"
          // textAlign="center"
          spacing={2}
          mt={2}
        >
          <Grid item xs={12} sm={12} md={4}>
            <Card elevation={0} className="upcomingClasesCard">
              <Grid
                container
                direction="row"
                justifyContent="center"
                textAlign="center"
                spacing={2}
              >
                <Grid item>
                  <Typography variant='body1'>Total Income</Typography>
                  <Typography variant='h5'>SAR {totalPaymentAmount ? totalPaymentAmount : 0}</Typography>
                </Grid>
              </Grid>
            </Card>
          </Grid>
          <Grid item xs={12} sm={12} md={4}>
            <Card elevation={0} className="upcomingClasesCard">
              <Grid
                container
                direction="row"
                justifyContent="center"
                textAlign="center"
                spacing={2}
              >
                <Grid item>
                  <Typography variant='body1'>Total Expenses</Typography>
                  <Typography variant='h5'>SAR {totalExpenseAmount ? totalExpenseAmount : 0}</Typography>
                </Grid>
              </Grid>
            </Card>
          </Grid>
          <Grid item xs={12} sm={12} md={12}>
            <Typography variant='h4' mt={2} mb={2}>Transaction History</Typography>
          </Grid>
        </Grid>
      } */}
      <Table
        data={tableData}
        headers={headers}
        cellsTypes={data.tabs[tab].table.cell_types}
        loading={table_list_call.isFetching}
        search={search}
        handleSearch={handleSearch}
        currentPage={currentPage}
        handlePagination={handlePagination}
        status={status}
        handleStatusChange={handleStatusChange}
        earningData={earningData ? earningData : ''}
        // filter={filter}
        sort={sort}
        handleSort={handleSort}
        lastPage={lastPage}
        isSearchShow={isSearchShow != undefined ? isSearchShow : true}
        isDateRangeShow={isDateRangeShow != undefined ? isDateRangeShow : false}
        handleDateRange={handleDateRangeChange}
      />
    </Box>
  )
}

export default CustomListComponent
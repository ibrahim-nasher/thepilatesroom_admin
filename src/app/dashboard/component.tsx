'use client';
import { Card, CardContent, CardHeader } from '@mui/material';
// import SalesTarget from '@/component/dashboard/SalesTarget';
import { Box, Text } from '@/wrappers';
import DateRangePicker from 'react-bootstrap-daterangepicker';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import { http } from '@/utils/http';
import { Loading } from '@/wrappers';
import { DASHBOARD } from '@/constants/QueryKeys';
import dynamic from 'next/dynamic';
const SalesTarget = dynamic(() => import('@/component/dashboard/SalesTarget'))

export default function Dashboard() {
	const [dates, setDatesState] = useState({
		startDate: moment().subtract(6, 'days').format('YYYY-MM-DD'),
		endDate: moment().format('YYYY-MM-DD'),
	});

	const [dashboardDetails, setDashboardDetails] = useState<any>();
	const [load, setLoad] = useState<any>(true);

	const setDates = (e: any, { startDate, endDate }: any) => {
		setDatesState({
			startDate: startDate.format('YYYY-MM-DD'),
			endDate: endDate.format('YYYY-MM-DD'),
		});
	};
	const getData = useQuery(
		DASHBOARD,
		() =>
			http
				.get(`/v1/admin/getAdminDashboard?from_date=${dates.startDate}&to_date=${dates.endDate}`)
				.then((response: any) => {
					setDashboardDetails(response.data);
					setLoad(false);
				})
				.catch((response) => {
					console.log('error : ', response.response.data.error);

					// toast.error("error : " + response.response.data.error);
				}),
		{
			enabled: true, // Set to true to fetch data on component load
		},
	);
	useEffect(() => {
		getData.refetch();
	}, [dates]);
	const ranges = {
		// Today: [moment(), moment()],
		// Yesterday: [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
		'Last 7 Days': [moment().subtract(6, 'days'), moment()],
		'Last 30 Days': [moment().subtract(29, 'days'), moment()],
		'This Month': [moment().startOf('month'), moment().endOf('month')],
		'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')],
	};
	return (
		<>
			{load ? (
				<Loading />
			) : (
				<>
					<Box mb={'20px'} width={{ xs: '100%', md: '32.5%' }}>
						<DateRangePicker
							onApply={setDates}
							initialSettings={{
								startDate:  moment().subtract(6, 'days'),
								endDate: moment(),
								ranges: ranges,
							}}>
							<input type="text" value={dates.startDate + ' --- ' + dates.endDate} className="form-control" />
						</DateRangePicker>
					</Box>
					<Box xbetween gap={'20px'} mb={'20px'}>
						<Card
							sx={{
								borderRadius: '8px',
								border: '1px solid #C9C9C9',
								width: '100%',
								p: '12px 8px',
								height: '45%',
								boxShadow: '0px 17px 33px -2px rgba(28, 39, 49, 0.05)',
							}}>
							<CardContent
								sx={{
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}>
								<Text variant="body1">Total Users</Text>
								<Text variant="subtitle1">{dashboardDetails?.totalRegistered}</Text>
							</CardContent>
						</Card>
						<Card
							sx={{
								borderRadius: '8px',
								border: '1px solid #C9C9C9',
								width: '100%',
								p: '12px 8px',
								height: '45%',
								boxShadow: '0px 17px 33px -2px rgba(28, 39, 49, 0.05)',
							}}>
							<CardContent
								sx={{
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}>
								<Text variant="body1">New Customers</Text>
								<Text variant="subtitle1">{dashboardDetails?.totalCustomer}</Text>
							</CardContent>
						</Card>
						<Card
							sx={{
								borderRadius: '8px',
								border: '1px solid #C9C9C9',
								width: '100%',
								p: '12px 8px',
								height: '45%',
								boxShadow: '0px 17px 33px -2px rgba(28, 39, 49, 0.05)',
							}}>
							<CardContent
								sx={{
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}>
								<Text variant="body1">Total instructors</Text>
								<Text variant="subtitle1">{dashboardDetails?.totalInstructor}</Text>
							</CardContent>
						</Card>
					</Box>
					<SalesTarget dates={dates} dashboardDetails={dashboardDetails} />
				</>
			)}
		</>
	);
}

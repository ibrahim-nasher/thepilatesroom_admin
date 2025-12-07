import { Box, Container, Text } from '@/wrappers';
// import MultiLineChart from '../charts/multiLineChart';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
const MultiLineChart = dynamic(() => import('../charts/multiLineChart'))

export default function SalesTarget({ dashboardDetails, dates }: any) {
	const [labels, setLabels] = useState<any>([]);
	const [totalEarnings, setTotalEarnings] = useState<any>([]);
	const [totalExpenses, setTotalExpenses] = useState<any>([]);
	const createOrderLineChartData = () => {
		const selectedStartDate = dates?.startDate;
		const selectedEndDate = dates?.endDate;
		let temp = [];
		let tempExp = [];
		let tempInc = [];
		if (
			dayjs(selectedEndDate).diff(dayjs(selectedStartDate), 'day') > 0 &&
			dayjs(selectedEndDate).diff(dayjs(selectedStartDate), 'day') < 91
		) {
			for (let i = 0; i < dayjs(selectedEndDate).diff(dayjs(selectedStartDate), 'day') + 1; i++) {
				const date = dayjs(selectedStartDate).add(i, 'day').format('YYYY-MM-DD');
				temp.push(date);
				const totalExp = dashboardDetails?.graphStatistics?.Expense?.filter(
					(order: any) => dayjs(order.key).format('YYYY-MM-DD') === date,
				).reduce((acc: any, order: { value: any }) => {
					return Number(acc + (order.value || 0));
				}, 0);
				tempExp.push(totalExp);
				const totalInc = dashboardDetails?.graphStatistics?.Income?.filter(
					(order: any) => dayjs(order.key).format('YYYY-MM-DD') === date,
				).reduce((acc: any, order: { value: any }) => {
					return Number(acc + (order.value || 0));
				}, 0);
				tempInc.push(totalInc);
			}
		} else {
			const monthlyTotalEarnings = {};
			const monthlyTotalExpense = {};
			dashboardDetails?.graphStatistics?.Income?.forEach((order: any) => {
				const month = dayjs(order.key).format('YYYY-MM');
				//@ts-ignore
				monthlyTotalEarnings[month] = (monthlyTotalEarnings[month] || 0) + (order.value || 0);
			});
			dashboardDetails?.graphStatistics?.Expense?.forEach((order: any) => {
				const month = dayjs(order.key).format('YYYY-MM');
				//@ts-ignore
				monthlyTotalExpense[month] = (monthlyTotalExpense[month] || 0) + (order.value || 0);
			});
			const sortedMonths = [...Object.keys(monthlyTotalEarnings).sort(), ...Object.keys(monthlyTotalExpense).sort()]; // sort by month
			sortedMonths
				.filter((item, index) => sortedMonths.indexOf(item) === index)
				.forEach((month) => {
					temp.push(month);
					//@ts-ignore
					tempExp.push(monthlyTotalExpense[month] || 0);
					//@ts-ignore
					tempInc.push(monthlyTotalEarnings[month] || 0);
				});
		}
		setLabels([...temp]);
		setTotalExpenses([...tempExp]);
		setTotalEarnings([...tempInc]);
	};
	useEffect(() => {
		createOrderLineChartData();
	}, [dates, dashboardDetails]);

	const dataset = [
		{
			label: '',
			//@ts-ignore
			data: totalEarnings,
			borderColor: '#008EA5',
			backgroundColor: '#008EA5',
		},
		{
			label: '',
			//@ts-ignore
			data: totalExpenses,
			borderColor: '#FF8381',
			backgroundColor: '#FF8381',
		},
	];

	const header = (
		<Container alignItems="center" justifyContent="space-between">
			<Text variant="h5" sx={{ mb: '12px', ml: '16px' }}>
				Income and Expenses
			</Text>
		</Container>
	);

	const footer = (
		<Box row sx={{ mt: '24px' }}>
			<Box row>
				<Box row ycenter>
					<Box
						sx={{
							background: '#008EA5', // this color to be used conditionally when there is no data. condition to be put after api integration

							width: '18px',
							height: '8px',
							borderRadius: '8px',
							mr: '8px',
						}}></Box>
					<Box>
						<Text
							variant="caption"
							color={'#525451'} // this color to be used conditionally when there is no data. condition to be put after api integration
							sx={{
								lineHeight: '10px',
							}}>
							{dayjs(dates?.startDate).format('YYYY-MM-DD')} - {dayjs(dates?.endDate).format('YYYY-MM-DD')}
						</Text>
						<Text color={'#525451'} variant="h5">
							SAR {(Math.round(dashboardDetails?.totalIncomeAmount * 100) / 100).toFixed(2)}
						</Text>
						<Text color={'#525451'} variant="caption">
							Income
						</Text>
					</Box>
					<Box
						sx={{
							background: '#FF8381', // this color to be used conditionally when there is no data. condition to be put after api integration

							width: '18px',
							height: '8px',
							borderRadius: '8px',
							mr: '8px',
							ml: '20px',
						}}></Box>
					<Box>
						<Text
							variant="caption"
							color={'#525451'} // this color to be used conditionally when there is no data. condition to be put after api integration
							sx={{
								lineHeight: '10px',
							}}>
							{dayjs(dates?.startDate).format('YYYY-MM-DD')} - {dayjs(dates?.endDate).format('YYYY-MM-DD')}
						</Text>
						<Text color={'#525451'} variant="h5">
							SAR {dashboardDetails?.totalExpenseAmount}
						</Text>
						<Text color={'#525451'} variant="caption">
							Expense
						</Text>
					</Box>
				</Box>
			</Box>
		</Box>
	);
	const options = {
		responsive: true,
		maintainAspectRatio: false,
		plugins: {
			legend: {
				display: false,
				position: 'bottom' as const,
				// fontColor:'red'
			},
		},
		scales: {
			y: {
				ticks: { color: '#000000', beginAtZero: true }, // this color to be used conditionally when there is no data. condition to be put after api integration
			},
			x: {
				ticks: { color: '#000000', beginAtZero: true }, // this color to be used conditionally when there is no data. condition to be put after api integration
			},
		},
	};
	return <MultiLineChart dataset={dataset} labels={labels} header={header} footer={footer} options={options} />;
}

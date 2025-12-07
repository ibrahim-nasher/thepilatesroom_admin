import React from 'react';
import { Grid } from '@mui/material/index';
import AllIcons from './allIcons/AllIcons';
import { UserAuth } from '@/contexts/AuthContext';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/navigation';

const sidebarMenu = [
	{
		title: 'Dashboard',
		icon: 'dashboard',
		link: '/dashboard',
	},
	{
		title: 'Users',
		icon: 'users',
		link: '/users',
	},
	{
		title: 'Category',
		icon: 'sendNotification',
		link: '/category',
	},
	{
		title: 'Packages',
		icon: 'packages',
		link: '/packages',
	},
	{
		title: 'Classes',
		icon: 'classes',
		link: '/classes',
	},
	{
		title: 'Bookings',
		icon: 'ticket',
		link: '/bookings',
	},
	{
		title: 'Transactions',
		icon: 'transactions',
		link: '/transactions',
	},
	// {
	//   title: "Holidays",
	//   icon: "transactions",
	//   link: "/holidays",
	// },
	{
		title: 'Notifications',
		icon: 'sendNotification',
		link: '/notifications',
	},
	{
		title: 'Timings',
		icon: 'switchHorizontal',
		link: '/timings',
	},
];

const Sidebar: React.FC = () => {
	const { logout } = UserAuth();
	const pathname = usePathname();
	const router = useRouter();

	return (
		<>
			<Grid
				container
				direction="column"
				// justifyContent="space-between"
				alignItems="center"
				alignContent="center"
				className="sidebar">
				<Grid item style={{ width: '100%' }}>
					{sidebarMenu?.map((item, index) => (
						<Grid
							container
							direction="row"
							justifyContent="space-between"
							alignItems="center"
							alignContent="center"
							key={index}
							className={
								item?.link === `/${pathname.split('/')[1]}`
									? 'activeSidebarMenu'
									: item?.link === '/bookings/create-booking' && pathname === '/bookings/create-booking'
										? 'activeSidebarMenu'
										: 'sidebarMenu'
							}
							onClick={() => router.push(item.link)}>
							<Grid item>
								<Grid container direction="row" justifyContent="flex-start" alignItems="center" alignContent="center">
									<Grid item mr={1}>
										<AllIcons iconName={item.icon} />
									</Grid>
									<Grid item>
										<span>{item?.title}</span>
									</Grid>
								</Grid>
							</Grid>
							<Grid item>
								<AllIcons iconName={'chevronRight'} />
							</Grid>
						</Grid>
					))}
					<Grid
						container
						direction="row"
						justifyContent="space-between"
						alignItems="center"
						alignContent="center"
						className="sidebarMenu"
						onClick={() => router.push('/account')}>
						<Grid item>
							<Grid container direction="row" justifyContent="flex-start" alignItems="center" alignContent="center">
								<Grid item mr={1}>
									<AllIcons iconName="userCircle" />
								</Grid>
								<Grid item>
									<span>Account</span>
								</Grid>
							</Grid>
						</Grid>
						<Grid item>
							<AllIcons iconName={'chevronRight'} />
						</Grid>
					</Grid>
				</Grid>
			</Grid>
		</>
	);
};

export default Sidebar;

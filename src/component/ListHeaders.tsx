import { Grid, Card, Button, Typography } from '@mui/material';
import DatePickerController from './forms/controlled/DatePickerController';

const ListHeaders = ({
	label,
	handleSubmit,
	handleEarningData,
	control,
	watch,
	totalEarnings,
	totalPaymentAmount,
	totalExpenseAmount,
}: any) => {
	return (
		<>
			{label == 'earning' ? (
				<Grid container direction="row" justifyContent="flex-start" alignItems="center" mt={2}>
					<Grid item xs={12} sm={12} md={7}>
						<form onSubmit={handleSubmit(handleEarningData)}>
							<Card elevation={0} className="upcomingClasesCard">
								<Grid container direction="row" justifyContent="flex-start" alignItems="center" spacing={2}>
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
										<Button
											variant="contained"
											type="submit"
											color="primary"
											disabled={watch('from_date') && watch('to_date') ? false : true}>
											Calculate
										</Button>
									</Grid>
								</Grid>
								<Grid container direction="row" justifyContent="flex-start" alignItems="center" spacing={2} mt={1}>
									<Grid item>
										<Typography variant="body1">Total Earning</Typography>
										<Typography variant="h5">SAR {totalEarnings}</Typography>
										{/* <Typography variant='body1'>Last 1 Year</Typography> */}
									</Grid>
								</Grid>
							</Card>
						</form>
					</Grid>
					<Grid item xs={12} sm={12} md={4}></Grid>
				</Grid>
			) : (
				label == 'transaction' && (
					<Grid
						container
						direction="row"
						// textAlign="center"
						spacing={2}
						mt={2}>
						<Grid item xs={12} sm={12} md={4}>
							<Card elevation={0} className="upcomingClasesCard">
								<Grid container direction="row" justifyContent="center" textAlign="center" spacing={2}>
									<Grid item>
										<Typography variant="body1">Total Income</Typography>
										<Typography variant="h5">
											SAR {totalPaymentAmount ? (Math.round(totalPaymentAmount * 100) / 100).toFixed(2) : 0}
										</Typography>
									</Grid>
								</Grid>
							</Card>
						</Grid>
						<Grid item xs={12} sm={12} md={4}>
							<Card elevation={0} className="upcomingClasesCard">
								<Grid container direction="row" justifyContent="center" textAlign="center" spacing={2}>
									<Grid item>
										<Typography variant="body1">Total Expenses</Typography>
										<Typography variant="h5">SAR {totalExpenseAmount ? totalExpenseAmount : 0}</Typography>
									</Grid>
								</Grid>
							</Card>
						</Grid>
						<Grid item xs={12} sm={12} md={12}>
							<Typography variant="h4" mt={2} mb={2}>
								Transaction History
							</Typography>
						</Grid>
					</Grid>
				)
			)}
		</>
	);
};

export default ListHeaders;

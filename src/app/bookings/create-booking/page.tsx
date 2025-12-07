'use client';

import AutocompleteController from '@/component/forms/controlled/AutocompleteController';
import DatePickerController from '@/component/forms/controlled/DatePickerController';
import RadioGroupController from '@/component/forms/controlled/RadioGroupController';
import {
	GET_PACKAGE_CATEGORY_OPTIONS,
	GET_PACKAGE_SESSION_OPTIONS,
	GET_USER_OPTIONS,
	GETCLASSLIST,
	PACKAGE_BY_ID_FORBOOKING,
	PACKAGE_BY_ID_FORBOOKINGACTIVE,
} from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { Box, Text } from '@/wrappers';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Checkbox, FormControlLabel, FormGroup, Grid, Typography } from '@mui/material';
import dayjs from 'dayjs';
import { useParams, useRouter } from 'next/navigation';
import { Key, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import * as yup from 'yup';

interface CreateUserFormInput {
	category_id: number;
	session_id: number;
	package_id: number;
	user_id: any;
	startDate: any;
	endDate: any;
	packageType: any;
}

const schema = yup.object().shape({
	session_id: yup.number().required('Session is required.'),
	category_id: yup.number().required('Category is required'),
	user_id: yup.string().required('User is required'),
	package_id: yup.number().required('Package is required'),
	startDate: yup.string().required('Start Date is required.'),
	endDate: yup.string().required('End Date is required.'),
	packageType: yup.string().required('Package type is required.'),
});

const CreateBooking: React.FC = () => {
	const router = useRouter();
	const { packageId } = useParams();
	const [categoryOptions, setCategoryOptions] = useState([]);
	const [users, setUsers] = useState([]);
	const [packageOptions, setPackageOptions] = useState([]);
	const [sessionOptions, setSessionOptions] = useState([]);
	const [checkedClasses, setCheckedClasses] = useState([]);
	const [bookingsList, setBookingsList] = useState({});
	const [selectedPackage, setSelectedPackage] = useState<any>(null);

	const { control, handleSubmit, formState, resetField, setValue, watch, reset } = useForm<any>({
		resolver: yupResolver(schema),
	});
	const category_id = watch('category_id');
	const session_id = watch('session_id');
	const package_id = watch('package_id');
	const user_id = watch('user_id');
	const startDate = watch('startDate');
	const endDate = watch('endDate');
	const packageType = watch('packageType');
	const [maxDate, setMaxDate] = useState("");
	const [minDate, setMinDate] = useState("");

	useEffect(() => {
		if (packageType == 'active') {
			if (selectedPackage && selectedPackage.package_start_date && packageType !== 'undefined') {
				const formattedStartDateDate = dayjs(selectedPackage.package_start_date, 'DD/MM/YYYY').toDate();
				const isoFormattedDate = formattedStartDateDate.toISOString();
				setValue('startDate', isoFormattedDate);
				setMinDate(isoFormattedDate);
				const formattedEndDate = dayjs(selectedPackage.package_end_date, 'DD/MM/YYYY').toDate();
				const isoFormattedEndDate = formattedEndDate.toISOString();
				setValue('endDate', isoFormattedEndDate);
				setMaxDate(isoFormattedEndDate);
			} else {
				setValue('startDate', null);
				setValue('endDate', null);
			}
		} else if (packageType == 'new') {
			if (selectedPackage && selectedPackage.duration && packageType !== 'undefined') {
				let currentStartDate = startDate ? dayjs(startDate) : dayjs();
				const isoFormattedDate = currentStartDate.toISOString();
				setValue('startDate', isoFormattedDate);

				const endDate = currentStartDate.add(selectedPackage.duration, 'month').toDate();
				const isoFormattedEndDate = endDate.toISOString();
				setValue('endDate', isoFormattedEndDate);
			} else {
				setValue('startDate', null);
				setValue('endDate', null);
			}
		}
	}, [startDate, selectedPackage, packageType, package_id, setValue, setSelectedPackage]);

	const getPackageById = useQuery(
		[PACKAGE_BY_ID_FORBOOKING, category_id, session_id, packageType],
		() =>
			http
				.get(`/v1/package?type=all`)
				.then((response) => {
					const packages = response?.data?.packages
						?.filter((obj: any, id: any) => {
							const category = obj?.category_data?.filter((ele: { id: any }, index: any) => {
								if (ele?.id == category_id) return ele;
							});
							if (category.length && obj?.package_session?.id == session_id) return obj;
						})
						?.map((obj: { id: any; package_name: any }, index: number) => {
							return {
								id: obj?.id,
								label: obj?.package_name,
								value: obj?.id,
								key: `ActivePackage${index}`,
							};
						});
					//@ts-ignore
					setPackageOptions([...packages]);
					resetField('startDate');
					resetField('endDate');
					resetField('package_id');
					setBookingsList({});
					setSelectedPackage(null);
					return response?.data?.packages;
				})
				.catch((response) => {
					toast.error('error : ' + response.response.data.error);
				}),
		{
			enabled: category_id && session_id && packageType == 'new' ? true : false, // Set to true to fetch data on component load
		},
	);
	const getActivePackageById = useQuery(
		[PACKAGE_BY_ID_FORBOOKINGACTIVE, category_id, session_id, packageType, user_id],
		() =>
			http
				.get(`/v1/admin/getActivePackages/?limit=100&page=1&sortBy=createdAt&sortOrder=DESC&uid=${user_id}`)
				.then((response) => {
					const packages = response?.data?.package_booking
						?.filter((obj: any, id: any) => {
							const category = obj?.package?.category_id?.includes(category_id);
							if (category && obj?.package_session?.id == session_id) return obj;
						})
						?.map(
							(obj: {
								id: any;
								total_booked: any;
								package: {
									class_limit: any;
									id: any;
									package_name: any;
								};
							}, index: any) => {
								return {
									id: obj?.id,
									label: `${obj?.package?.package_name} - (${obj?.total_booked} of ${obj?.package?.class_limit})`,
									value: obj?.id,
									key: `ActivePackage${index}`,
								};
							},
						);

					//@ts-ignore
					setPackageOptions([...packages]);
					resetField('startDate');
					resetField('endDate');
					resetField('package_id');
					setBookingsList({});
					setSelectedPackage(null);
					return response?.data?.package_booking;
				})
				.catch((response) => {
					toast.error('error : ' + response.response.data.error);
				}),
		{
			enabled: category_id && session_id && user_id && packageType == 'active' ? true : false, // Set to true to fetch data on component load
		},
	);

	useEffect(() => {
		if (package_id && packageType == 'new') {
			const packageSelected = getPackageById?.data?.filter((obj: any) => {
				if (obj?.id == package_id) return obj;
			});
			if (packageSelected?.length) setSelectedPackage(packageSelected[0]);
		} else if (package_id && packageType == 'active') {
			const packageSelected = getActivePackageById?.data?.filter((obj: any, id: any) => {
				if (obj?.id == package_id) return obj;
			});
			if (packageSelected?.length) setSelectedPackage(packageSelected[0]);
		}
	}, [package_id, setSelectedPackage, getPackageById, getActivePackageById, packageType]);

	const category_list = useQuery(GET_PACKAGE_CATEGORY_OPTIONS, () => {
		http.get('/v1/category').then((response) => {
			setCategoryOptions(
				response?.data?.categories.map(({ id, category_name }: { id: number; category_name: string }) => ({
					id,
					label: category_name,
					value: id,
				})),
			);
		}),
		{
			enabled: true, // Set to true to fetch data on component load
		};
	});
	const user_list = useQuery(GET_USER_OPTIONS, () => {
		http.get('/v1/admin/userList?limit=1000').then((response) => {
			setUsers(
				response?.data?.userList.map(({ uuid, full_name }: { uuid: any; full_name: string }) => ({
					id: uuid,
					label: full_name,
					value: uuid,
				})),
			);
		}),
		{
			enabled: true, // Set to true to fetch data on component load
		};
	});

	const session_list = useQuery(
		GET_PACKAGE_SESSION_OPTIONS,
		() =>
			http.get('/v1/package/getPackageSession').then((response) => {
				setSessionOptions(
					response?.data?.packageSession.map(({ id, package_session }: { id: number; package_session: string }) => ({
						id,
						label: package_session,
						value: package_session,
					})),
				);
			}),
		{
			enabled: true, // Set to true to fetch data on component load
		},
	);
	const class_list = useQuery(
		[GETCLASSLIST, startDate, category_id, session_id, endDate, package_id],
		() =>
			http.get(`v1/classes?type=individual&category_id=${category_id}&session_id=${session_id}&from_date=${dayjs(startDate)?.format('YYYY-MM-DD',)}&to_date=${dayjs(endDate)?.format('YYYY-MM-DD')}`,)
				.then((response) => {
					setBookingsList({});
					return response?.data?.class_schedule;
				}),
		{
			enabled: startDate && endDate && category_id && package_id && session_id ? true : false, // Set to true to fetch data on component load
		},
	);

	const handleCreateBooking = (data: any) => {
		http
			.post('/v1/admin/addBooking', data)
			.then((res) => {
				if (res) {
					toast.success('Booking added successfully');
					reset();
					setValue('startDate', null);
					setValue('endDate', null);
					router.push('/bookings');
				}
			})
			.catch((err) => {
				err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
			});
	};
	const handleEditBooking = (data: any) => {
		http
			//@ts-ignore
			.patch(`/v1/admin/editBooking/${selectedPackage?.id}`, data)
			.then((res) => {
				if (res) {
					toast.success('Booking added successfully');
					reset();
					setValue('startDate', null);
					setValue('endDate', null);
					router.push('/bookings');
				}
			})
			.catch((err) => {
				err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
			});
	};

	const handleSubmitFn = (data: CreateUserFormInput) => {
		if (Object.keys(bookingsList)?.length <= 0) {
			toast.error('Please select class');
			return;
		}
		if (packageType == 'new') {
			const payload = {
				uid: data?.user_id,
				session_id: data?.session_id,
				package_id: data?.package_id,
				category_id: data?.category_id,
				booking_type: 'individual',
				bookings: Object.values(bookingsList),
				start_date: dayjs(data?.startDate).format('DD/MM/YYYY'),
				end_date: dayjs(data?.endDate).format('DD/MM/YYYY'),
				//@ts-ignore
				package_type: selectedPackage?.package_type,
				//@ts-ignore
				package_price: selectedPackage?.price,
				//@ts-ignore
				class_limit: selectedPackage?.class_limit,
			};

			handleCreateBooking(payload);
		} else if (packageType == 'active') {
			const payload = {
				uid: data?.user_id,
				bookings: Object.values(bookingsList),
			};
			handleEditBooking(payload);
		}
	};
	const packageArray = [
		{ id: 1, label: 'Active Package', value: 'active' },
		{ id: 2, label: 'New Package', value: 'new' },
	];
	const handleCheck = (obj: { date: any }, ele: { id: any; class_id: any }, i: string | number) => {
		if (
			//@ts-ignore
			obj?.date == bookingsList[i]?.class_date &&
			//@ts-ignore
			bookingsList[i]?.class_schedule_id == ele?.id &&
			//@ts-ignore
			bookingsList[i]?.class_id == ele?.class_id
		) {
			return true;
		}
		return false;
	};
	const handleCheckBox = (
		event: { target: { value: any; checked: any } },
		booking: { class_id: any; class_schedule_id: any; class_date: any },
		i: any,
	) => {
		//@ts-ignore
		if (Object.keys(bookingsList).length >= selectedPackage?.class_limit && packageType == 'new' && event.target.checked) {
			toast.error('Class Limit excedded.');
			return;
		}
		//@ts-ignore
		if (Object.keys(bookingsList).length >= (selectedPackage?.package?.class_limit - selectedPackage.total_booked) && packageType == 'active' && event.target.checked) {
			toast.error('Class Limit excedded.');
			return;
		}
		if (event.target.checked) {
			let temp = checkedClasses;
			//@ts-ignore
			temp.push(+event.target.value);
			let obj = bookingsList;
			//@ts-ignore
			obj[booking?.class_date + i] = booking;
			setBookingsList(obj);
			setCheckedClasses([...temp]);
		} else {
			let temp = checkedClasses;
			const ii = temp.findIndex((ele) => ele == event.target.value);
			temp.splice(ii, 1);
			let obj = bookingsList;
			//@ts-ignore
			delete obj[booking?.class_date + i];
			setBookingsList({ ...obj });
			setCheckedClasses([...temp]);
		}
	};

	return (
		<Grid container>
			<Grid item xs={12} sm={12} md={12}>
				<Typography variant="h4" color="primary">
					{packageId ? 'Update Booking Details' : 'Create New Booking'}
				</Typography>
			</Grid>
			<Grid item xs={12} sm={8} md={6}>
				<form onSubmit={handleSubmit(handleSubmitFn)}>
					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'user_id'}
							placeholder="Select User"
							label={'Select Users'}
							options={users}
							control={control}
						/>
					</div>
					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'category_id'}
							placeholder="Select Category"
							label={'Select Category'}
							options={categoryOptions}
							control={control}
						/>
					</div>

					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'session_id'}
							placeholder="Select Session"
							label={'Select Session'}
							options={sessionOptions}
							control={control}
						/>
					</div>
					<div className="inputFieldDiv">
						<RadioGroupController
							name="packageType"
							errors={formState.errors}
							label="Package Type"
							options={packageArray}
							control={control}
							buttonType="button"
						/>
					</div>
					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'package_id'}
							placeholder="Select Package"
							label={'Select Package'}
							options={packageOptions}
							control={control}
						/>
					</div>
					<div className="inputFieldDiv">
						<Text variant="caption" className="formLabel">
							{' '}
							Select Date and Time
						</Text>
						<Grid container spacing={1}>
							<Grid item xs={12} sm={12} md={6}>
								<div className="inputFieldDiv">
									<DatePickerController
										errors={formState.errors}
										name="startDate"
										control={control}
										label="Start Date"
										disabled={packageType == "new" ? false : true}
										maxDate={packageType == "new" ? undefined : dayjs(maxDate)}
										minDate={packageType == "new" ? dayjs() : dayjs(minDate)}
									/>
								</div>
							</Grid>
							<Grid item xs={12} sm={12} md={6}>
								<div className="inputFieldDiv">
									<div className="inputFieldDiv">
										<DatePickerController
											errors={formState.errors}
											name="endDate"
											control={control}
											label="End date"
											disablePast={true}
											disableFuture={false}
											disabled={true}
										/>
									</div>
								</div>
							</Grid>
						</Grid>
					</div>
					<div className="inputFieldDiv">
						<Text variant="caption" className="formLabel">
							{' '}
							Select Class
						</Text>
						<FormGroup>
							{class_list?.data?.length ? (
								class_list?.data?.map(
									(obj: { timing?: any; date: any; dayNumber?: any }, i: Key | null | undefined) => {
										return obj?.timing?.map(
											(
												ele: { id: any; class_id: any; from_time?: any; instructor?: any; seat_capacity?: any },
												index: any,
											) => {
												return (
													<Box
														key={`classList${i}`}
														sx={{
															backgroundColor: `${ele?.seat_capacity == 0 ? '#0c0d1917' : ''}`,
															cursor: `${ele?.seat_capacity == 0 ? 'not-allowed' : ''}`,
															border: '1px black solid',
															padding: '5px',
															borderRadius: '10px',
															mb: '10px',
															display: 'flex',
															justifyContent: 'space-between',
														}}>
														<FormControlLabel
															value={ele?.id}
															control={
																<Checkbox
																	disabled={ele?.seat_capacity == 0 ? true : false}
																	value={ele?.id}
																	name={`classList${ele?.id}`}
																	checked={handleCheck(obj, ele, obj?.date + obj?.dayNumber)}
																	onChange={(e) =>
																		handleCheckBox(
																			e,
																			{
																				class_id: ele?.class_id,
																				class_schedule_id: ele?.id,
																				class_date: obj?.date,
																			},
																			obj?.dayNumber,
																		)
																	}
																/>
															}
															label={`${dayjs(obj?.date, 'DD/MM/YYYY').format('DD MMM YYYY')} - ${ele?.from_time}`}
														/>
														<Box>
															<Text>Instructor: {ele?.instructor.full_name}</Text>
															<Text>{ele?.seat_capacity} seats remaining</Text>
														</Box>
													</Box>
												);
											},
										);
									},
								)
							) : (
								<>No Class Available</>
							)}
						</FormGroup>
					</div>
					<Button variant="contained" type="submit" className="primaryButton">
						{packageId ? 'Update' : 'Save'}
					</Button>
				</form>
			</Grid>
		</Grid>
	);
};

export default CreateBooking;

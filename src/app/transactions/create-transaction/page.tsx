'use client';

import AutocompleteController from '@/component/forms/controlled/AutocompleteController';
import DatePickerController from '@/component/forms/controlled/DatePickerController';
import TextInputController from '@/component/forms/controlled/TextInputController';
import {
	GET_PACKAGE_CATEGORY_OPTIONS,
	GET_PACKAGE_SESSION_OPTIONS,
	INSTRUCTOR_LIST,
	TRANSACTION_BY_ID,
} from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Grid, Typography } from '@mui/material';
import dayjs from 'dayjs';
import moment from 'moment';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import * as yup from 'yup';

interface CreateUserFormInput {
	user_id: number;
	amount: number;
	payment_date: any;
	payment_type: number;
	description: string;
	status: number;
}

const schema = yup.object().shape({
	user_id: yup.number().required('Payer is required.'),
	amount: yup.number().min(0).required('Price is required.'),
	status: yup.number().min(0).required('Transaction Status is required.'),
	payment_type: yup.number().min(0).required('Payment Method is required.'),
	description: yup.string().required('Description is required.'),
	payment_date: yup.string().required('Payment Date is required.'),
});

const CreatePackage: React.FC = () => {
	const router = useRouter();
	const { transactionId } = useParams();
	const [categoryOptions, setCategoryOptions] = useState([]);
	const [sessionOptions, setSessionOptions] = useState([]);
	const [instructorList, setInstructorList] = useState([]);

	const { control, handleSubmit, formState, reset, setValue, watch } = useForm<CreateUserFormInput>({
		resolver: yupResolver(schema),
	});

	const gettransactionById = useQuery(TRANSACTION_BY_ID, () =>
		http
			.get(`/v1/admin/getBookingById/${transactionId}`)
			.then((response) => {
				const data = response.data?.bookingDetails;

				reset({
					user_id: data?.userDetail?.id,
					payment_date: dayjs(data?.createdAt, 'YYYY-MM-DD HH:mm:ss'),
					amount: data?.amount,
					payment_type: data?.payment_type == 'cash' ? 1 : 2,
					status: data?.status == 'completed' ? 1 : data?.status == 'pending' ? 2 : 3,
					description: data?.description,
				});
				setValue('payment_date', dayjs(data?.createdAt, 'YYYY-MM-DD HH:mm:ss'));
			})
			.catch((response) => {
				toast.error('error : ' + response.response.data.error);
			}),
	);
	const methodOptions = [
		{ id: 1, label: 'cash', value: 1 },
		{ id: 2, label: 'online', value: 2 },
	];

	const paymentStatus = [
		{ id: 1, label: 'completed', value: 1 },
		// { id: 2, label: 'pending', value: 2 },
		// { id: 3, label: 'completed', value: 3 }
	];

	const category_list = useQuery(GET_PACKAGE_CATEGORY_OPTIONS, () => {
		http.get('/v1/category?page=1&limit=100').then((response) => {
			setCategoryOptions(
				response?.data?.categories.map(({ id, category_name }: { id: number; category_name: string }) => ({
					id,
					label: category_name,
					value: category_name,
				})),
			);
		}),
		{
			enabled: true,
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
			enabled: true,
		},
	);

	const instructor_list = useQuery(
		INSTRUCTOR_LIST,
		() =>
			http.get('/v1/admin/instructorList').then((response) => {
				setInstructorList(
					response?.data?.instructorList.map(({ id, full_name }: { id: number; full_name: string }) => ({
						id,
						label: full_name,
						value: full_name,
					})),
				);
				console.log('res : ', response);
			}),
		{
			enabled: true,
		},
	);
	const handleCreateTransaction = (data: CreateUserFormInput) => {
		const payload = {
			user_id: data.user_id,
			transaction_type: 'expense',
			payment_date: moment(data?.payment_date).format('YYYY-MM-DD HH:mm:ss'),
			amount: data?.amount,
			currency: 'SAR',
			payment_type: data?.payment_type == 1 ? 'cash' : 'online',
			status: data?.status == 1 ? 'completed' : data?.status == 2 ? 'pending' : 'completed',
			description: data?.description,
		};
		http
			.post('/v1/admin/addAdminTransaction', payload)
			.then((res) => {
				console.log('response : ', res);
				if (res) {
					toast.success('Transactions added successfully');
					router.push('/transactions');
				}
			})
			.catch((err) => {
				err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
			});
	};

	const handleUpdateTransaction = (data: CreateUserFormInput) => {
		const payload = {
			user_id: data.user_id,
			transaction_type: 'expense',
			payment_date: moment(data?.payment_date).format('YYYY-MM-DD HH:mm:ss'),
			amount: data?.amount,
			currency: 'SAR',
			payment_type: data?.payment_type == 1 ? 'cash' : 'online',
			status: data?.status == 1 ? 'completed' : data?.status == 2 ? 'pending' : 'completed',
			description: data?.description,
		};

		http
			.patch(`/v1/admin/editAdminTransaction/${transactionId}`, payload)
			.then((res) => {
				if (res) {
					toast.success('Transaction updated successfully');
					router.push(`/transactions`);
				}
			})
			.catch((err) => {
				err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
			});
	};

	const handleTransaction = (data: CreateUserFormInput) => {
		if (transactionId) {
			handleUpdateTransaction(data);
		} else {
			handleCreateTransaction(data);
		}
	};

	return (
		<Grid container>
			<Grid item xs={12} sm={12} md={12}>
				<Typography variant="h4" color="primary">
					{transactionId ? 'Update Transaction Details' : 'Create New Transaction'}
				</Typography>
			</Grid>
			<Grid item xs={12} sm={8} md={6}>
				<form onSubmit={handleSubmit(handleTransaction)}>
					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'user_id'}
							placeholder="Select Payer"
							label={'Pay To'}
							options={instructorList}
							control={control}
						/>
					</div>
					<div className="inputFieldDiv">
						<DatePickerController name="payment_date" errors={formState.errors} control={control} label="Select Date" />
					</div>
					<div className="inputFieldDiv">
						<TextInputController
							name="amount"
							type="number"
							control={control}
							errors={formState.errors}
							label={'Price'}
							placeholder="Enter Price"
						/>
					</div>
					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'payment_type'}
							placeholder="Select Method"
							label={'Payment Method'}
							options={methodOptions}
							control={control}
						/>
					</div>
					<div className="inputFieldDiv">
						<AutocompleteController
							errors={formState.errors}
							name={'status'}
							placeholder="Select Status"
							label={'Payment Status'}
							options={paymentStatus}
							control={control}
						/>
					</div>
					<div className="inputFieldDiv">
						<TextInputController
							name="description"
							multiline
							rows={4}
							control={control}
							label={'Description'}
							errors={formState.errors}
							placeholder="Write a description"
						/>
					</div>
					<Button variant="contained" type="submit" className="primaryButton">
						{transactionId ? 'Update' : 'Save'}
					</Button>
				</form>
			</Grid>
		</Grid>
	);
};

export default CreatePackage;

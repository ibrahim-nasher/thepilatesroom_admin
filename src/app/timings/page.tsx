'use client';

import AutocompleteController from '@/component/forms/controlled/AutocompleteController';
import RadioGroupController from '@/component/forms/controlled/RadioGroupController';
import SimpleSelectController from '@/component/forms/controlled/SimpleSelectController';
import { Text } from '@/wrappers';
import TimePickerController from '@/component/forms/controlled/TimePickerController';
import {
	GET_PACKAGE_CATEGORY_OPTIONS,
	GET_PACKAGE_SESSION_OPTIONS,
	GET_TIMINGS,
	PACKAGE_BY_ID,
} from '@/constants/QueryKeys';
import { http } from '@/utils/http';
import { yupResolver } from '@hookform/resolvers/yup';
import { Button, Grid, Typography } from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import * as yup from 'yup';
import dayjs from 'dayjs';

const Timings: React.FC = () => {
	const { control, handleSubmit, formState, reset, watch, setValue } = useForm<any>({
		defaultValues: {
			isOpen: 1,
			startTime: '',
			endTime: '',
			startTimeSecondShift: '',
			endTimeSecondShift: '',
		},
	});
	const selectTypeOptions = [
		{ id: 1, label: 'Yes', value: 1 },
		{ id: 2, label: 'No', value: 0 },
	];
	const timings = useQuery(
		GET_TIMINGS,
		() =>
			http.get('/v1/admin/getUpdateTiming').then((response) => {
				reset({
					isOpen: response?.data?.data?.isOpen ? 1 : 0,
					startTime: dayjs('22-01-2022 ' + response?.data?.data?.startTime, 'DD-MM-YYYY h:mm A'),
					endTime: dayjs('22-01-2022 ' + response?.data?.data?.endTime, 'DD-MM-YYYY h:mm A'),
					startTimeSecondShift: dayjs('22-01-2022 ' + response?.data?.data?.startTimeSecondShift, 'DD-MM-YYYY h:mm A'),
					endTimeSecondShift: dayjs('22-01-2022 ' + response?.data?.data?.endTimeSecondShift, 'DD-MM-YYYY h:mm A'),
				});
			}),
		{
			enabled: true,
		},
	);
	const handleTransaction = (data: any) => {
		http.get(
			`v1/admin/getUpdateTiming?id=1&isOpen=${+data.isOpen ? true : false}
				&startTime=${data.startTime.format('h:mm A')}
				&endTime=${data.endTime.format('h:mm A')}
				&startTimeSecondShift=${data.startTimeSecondShift.format('h:mm A')}
				&endTimeSecondShift=${data.endTimeSecondShift.format('h:mm A')}`,
		).then((response) => {
			toast.success('Timings Updated');
			timings.refetch();
		}).catch((response) => {
			toast.error('error : ' + response?.response?.data?.error);
		});
	};
	return (
		<Grid container>
			<Grid item xs={12} sm={6} md={6}>
				<Grid item sx={{ mb: '12px' }}>
					<Typography variant="h3" color="primary">Timings</Typography>
				</Grid>
				<form onSubmit={handleSubmit(handleTransaction)}>
					<Text variant="h5" sx={{ mb: '10px' }}>
						First Shift
					</Text>
					<Grid container direction="row" alignItems="center" spacing={2}>
						<Grid item >
							<Text variant="caption" sx={{ mb: '10px' }}>
								Start Time
							</Text>
							<TimePickerController control={control} name={`startTime`} placeholder="Start Time" />
						</Grid>
						<Grid item>
							<Text variant="caption" sx={{ mb: '10px' }}>
								End Time
							</Text>
							<TimePickerController control={control} name={`endTime`} placeholder="End Time" />
						</Grid>
					</Grid>
					<Text variant="h5" sx={{ my: '10px' }}>
						Second Shift
					</Text>
					<Grid container direction="row" alignItems="center" spacing={2}>
						<Grid item>
							<Text variant="caption" sx={{ mb: '10px' }}>
								Start Time
							</Text>
							<TimePickerController control={control} name={`startTimeSecondShift`} placeholder="Start Time" />
						</Grid>
						<Grid item>
							<Text variant="caption" sx={{ mb: '10px' }}>
								End Time
							</Text>
							<TimePickerController control={control} name={`endTimeSecondShift`} placeholder="End Time" />
						</Grid>
					</Grid>
					<Grid item xs={12} sm={12} md={12} sx={{ my: '10px' }}>
						<RadioGroupController
							name="isOpen"
							errors={formState.errors}
							options={selectTypeOptions}
							control={control}
							label={'Is store open?'}
						/>
					</Grid>
					<Grid item xs={12} sm={12} md={12}>
						<Button variant="contained" fullWidth className="primaryButton" type="submit">
							{'Save'}
						</Button>
					</Grid>
				</form>
			</Grid >
		</Grid >
	);
};

export default Timings;

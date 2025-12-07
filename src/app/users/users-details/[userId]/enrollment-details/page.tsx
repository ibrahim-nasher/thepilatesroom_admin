'use client';
import RadioGroupController from '@/component/forms/controlled/RadioGroupController';
import TextInputController from '@/component/forms/controlled/TextInputController';
import { GET_ENROLLMENT_DETAILS, INSTRUCTOR_DETAILS } from '@/constants/QueryKeys';
import { http, http2, setTokenInHeaders } from '@/utils/http';
import { Button, Grid } from '@mui/material';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useQuery } from 'react-query';
import { toast } from 'react-toastify';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import PhoneInputController from '@/component/forms/controlled/PhoneInputController';
import {
	dateToString,
	formtoCodeNumber,
	phoneNumberToForm,
	stringToDate,
} from '@/component/classes/create/constantsFunctions';
import { Box, Loading, Text } from '@/wrappers';
import DatePickerController from '@/component/forms/controlled/DatePickerController';
import dayjs from 'dayjs';

interface PersonalDetails {
	name: string;
	address: string;
	gender: string;
	phone: string;
	email: string;
	dob: string;
	occupation: string;
	hobbies: string;
}

interface EmergencyDetails {
	name: string;
	phoneNumber: string;
	email: string;
}

interface EnrollmentDetailsFormInput {
	personalDetails: PersonalDetails;
	emergencyContactDetails: EmergencyDetails;
	partOneQuestions: any;
}

const personalDetailsSchema = yup.object().shape({
	name: yup.string().required('Name is required.'),
	address: yup.string().required('Address is required.'),
	gender: yup.string().required('Gender is required.'),
	phone: yup.string().required('Phone Number is required'),
	email: yup.string().email('Invalid email').required('Email is required.'),
	dob: yup.string().required('Date of Birth is required.'),
	occupation: yup.string().required('Occupation is required.'),
	hobbies: yup.string().required('Hobbies is required.'),
});
const emergencyContactDetailsSchema = yup.object().shape({
	name: yup.string().required('Name is required.'),
	phoneNumber: yup.string().required('Phone Number is required'),
	email: yup.string().email('Invalid email').required('Email is required.'),
});

const qSchemaAnswerString = yup.object().shape({
	answers: yup.mixed().required('Required.'),
});

const qSchemaAnswerNumber = yup.object().shape({
	answers: yup.mixed().required('Required.'),
});

const qSchemaSub = yup.object().shape({
	answers: yup.mixed().required('Required.'),
	// sub: yup.mixed().nullable(),
	sub: yup.string().when('answers', {
		is: '1' || [1],
		then: () => {
			return yup.mixed().required('Required');
		},
		otherwise: () => {
			return yup.mixed().nullable();
		},
	}),
});

const partOneQuestionsSchema = yup.object().shape({
	q1: qSchemaAnswerNumber,
	q2: qSchemaSub,
	q3: qSchemaAnswerNumber,
	q4: qSchemaSub,
	q5: qSchemaSub,
	q6: qSchemaAnswerNumber,
	q7: yup.object().shape({
		answers: yup.mixed().required('Required.'),
		sub: yup.mixed().when('answers', {
			is: [2] || '2',
			then: () => {
				return yup.mixed().required('Required');
			},
			otherwise: () => {
				return yup.mixed().nullable();
			},
		}),
	}),
	q8: qSchemaAnswerNumber,
	q9: qSchemaAnswerNumber,
	q10: qSchemaAnswerNumber,
	q11: qSchemaAnswerNumber,
	q12: qSchemaAnswerNumber,
	q13: qSchemaAnswerNumber,
	q14: qSchemaAnswerNumber,
	q15: qSchemaAnswerString,
	q16: qSchemaAnswerString,
});

const schema = yup.object().shape({
	personalDetails: personalDetailsSchema,
	emergencyContactDetails: emergencyContactDetailsSchema,
	partOneQuestions: partOneQuestionsSchema,
});

const EnrollmentDetails: React.FC = () => {
	if (typeof window !== 'undefined') {
		setTokenInHeaders();
	}
	useEffect(() => {
		if (typeof window !== 'undefined') {
			setTokenInHeaders();
		}
	}, []);
	const { control, watch, handleSubmit, reset, setValue, formState, getValues } = useForm<any>({
		resolver: yupResolver(schema),
		mode: 'onChange',
	});
	const router = useRouter();

	const { userId } = useParams();

	const getEnrollmentDetails = useQuery(
		GET_ENROLLMENT_DETAILS,
		() =>
			http
				.post(`/v1/admin/userEnrollment`, { id: userId, type: 'getEnrollment' })
				.then((response: any) => {
					const data = response?.data?.data;
					if (data) {
						reset({
							...data,
							partOneQuestions: {
								...data?.partOneQuestions,
								q4: {
									...data.partOneQuestions.q4,
									sub: dayjs(data?.partOneQuestions?.q4?.sub, 'DD-MM-YYYY'),
								},
							},
							personalDetails: {
								...data.personalDetails,
								dob: dayjs(data.personalDetails.dob, 'DD-MM-YYYY'),
								// phone: phoneNumberToForm(
								// 	data.personalDetails.phone.country_code,
								// 	data.personalDetails.phone.phone_number,
								// ),
							},
							emergencyContactDetails: {
								...data.emergencyContactDetails,

								// phone: phoneNumberToForm(
								// 	data.emergencyContactDetails.phone.country_code,
								// 	data.emergencyContactDetails.phone.phone_number,
								// ),
							},
						});
						setValue('personalDetails.dob', dayjs(data.personalDetails.dob, 'DD-MM-YYYY'));
						setValue('partOneQuestions.q4.sub', dayjs(data?.partOneQuestions?.q4?.sub, 'DD-MM-YYYY'));
					}
				})
				.catch((response: any) => {
					console.log('error :shreyas  ', response);
					// toast.error('error : ' + response.response.data.error);
				}),
		{
			enabled: userId ? true : false,
		},
	);

	const handleInstructor = (data: EnrollmentDetailsFormInput) => {
		const keys = ['q1','q2','q3','q4','q5','q6','q7','q8','q9','q10','q11','q12','q13','q14']
		Object.keys(data?.partOneQuestions).forEach((key) => {
			const question = data?.partOneQuestions[key];
			console.log(typeof question.answers, key, 'typeof question.answers');
			if (key == 'q15' || key == 'q16') {
				question.answers = question.answers;
			} else if (keys?.includes(key)) {
				question.answers = [Number(question.answers)];
			} else {
				question.answers = question.answers;
			}
			if (!question.sub) {
				question.sub = null;
			}
		});
		
		if (userId) {
			const updatePayload = {
				...data,
				personalDetails: {
					...data.personalDetails,
					// phone: formtoCodeNumber(data.personalDetails.phone),
					dob: dateToString(data.personalDetails?.dob),
				},
				partOneQuestions: {
					...data?.partOneQuestions,
					q4: {
						...data.partOneQuestions.q4,
						sub: dateToString(data.partOneQuestions.q4.sub),
					},
				},
				emergencyContactDetails: {
					...data.emergencyContactDetails,
					// phone: formtoCodeNumber(data.emergencyContactDetails.phone),
				},
				id: userId,
			};
			http
				.post(`/v1/admin/userEnrollment`, updatePayload)
				.then((response) => {
					toast.success('Enrollment details updated successfully');
					router.back();
				})
				.catch((response) => {
					console.log('error : ', response.response.data.error);
					toast.error('error : ' + response.response.data.error);
				});
		}
	};
	const q2SubWatcher = watch('partOneQuestions.q2.answers') == 2;
	const q4SubWatcher = watch('partOneQuestions.q4.answers') == 1;
	const q5SubWatcher = watch('partOneQuestions.q5.answers') == 1;
	const q7SubWatcher = watch('partOneQuestions.q7.answers') == 2;

	const genderArray = [
		{ id: 1, label: 'Male', value: 'male' },
		{ id: 2, label: 'Female', value: 'female' },
	];

	const q1Array = [
		{ id: 1, label: 'Sitting for long periods', value: 1 },
		{ id: 2, label: 'Standing', value: 2 },
		{ id: 3, label: 'Lifting heavy weights', value: 3 },
		{ id: 4, label: 'Driving', value: 4 },
	];

	const yesNoArray = [
		{ id: 1, label: 'Yes', value: 1 },
		{ id: 2, label: 'No', value: 2 },
	];

	const q2SubArray = [
		{ id: 1, label: '0-5', value: 1 },
		{ id: 2, label: '5-10', value: 2 },
		{ id: 3, label: '10-20', value: 3 },
		{ id: 4, label: '20+', value: 4 },
	];
	const q5SubArray = [
		{ id: 1, label: 'Normally', value: 1 },
		{ id: 2, label: 'Caesarean', value: 2 },
		{ id: 3, label: 'Normally with intervention', value: 3 },
	];
	const q7SubArray = [
		{ id: 1, label: 'Normal', value: 1 },
		{ id: 2, label: 'Low', value: 2 },
	];
	const getErrorReactHookForm = (name: string, errors: any) => {
		const nameArr = name?.split('.') || [];
		let currentErrors = errors;
		for (let index = 0; index < nameArr.length; index++) {
			if (currentErrors && typeof currentErrors === 'object') {
				const nameInd = nameArr[index];
				currentErrors = currentErrors[nameInd];
			} else {
				break;
			}
		}

		return currentErrors;
	};
	const ErrorMessage = (name: string, errors: any) => {
		const error = getErrorReactHookForm(name, errors);
		// if (name === 'personalDetails.phone' || name === 'emergencyContactDetails.phone') {
		// 	return (
		// 		<>
		// 			{error && error?.value?.message ? (
		// 				<Box column fullWidth mt={'8px'} gap={'4px'}>
		// 					<Text color="error">{error?.value?.message}</Text>
		// 				</Box>
		// 			) : error?.phone_country_code?.dial_code?.message ? (
		// 				<Box column fullWidth mt={'8px'} gap={'4px'}>
		// 					<Text color="error">{error?.phone_country_code?.dial_code?.message}</Text>
		// 				</Box>
		// 			) : (
		// 				error &&
		// 				error?.phone_number?.message && (
		// 					<Box column fullWidth mt={'8px'} gap={'4px'}>
		// 						<Text color="error">{error?.phone_number?.message}</Text>
		// 					</Box>
		// 				)
		// 			)}
		// 		</>
		// 	);
		// }
		return error && <Text color="error">{`${error?.message}`}</Text>;
	};
	// console.log(formState.errors, getValues(), 'shreyas values');
	if (getEnrollmentDetails.isFetching) {
		return <Loading />;
	}
	return (
		<Grid container>
			<Grid item xs={12} sm={12} md={12}>
				<h1>Client Enrolment Details</h1>
			</Grid>
			<Grid item xs={12} sm={12} md={12} lg={12}>
				<form onSubmit={handleSubmit(handleInstructor)}>
					<Grid container spacing={1}>
						<Grid item xs={12} sm={12} md={12}>
							<h3>Personal Details</h3>
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="personalDetails.name"
								errors={formState.errors}
								control={control}
								label={'Name'}
								placeholder="Enter your Name"
							/>
							{ErrorMessage('personalDetails.name', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="personalDetails.address"
								errors={formState.errors}
								control={control}
								label={'Address'}
								placeholder="Enter your Address"
							/>
							{ErrorMessage('personalDetails.address', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="personalDetails.phone"
								type="number"
								errors={formState.errors}
								control={control}
								label={'Phone Number'}
								placeholder="Phone Number"
							/>
							{/* <PhoneInputController
								name="personalDetails.phone"
								errors={formState.errors}
								control={control}
								label={'Phone Number'}
							/> */}
							{ErrorMessage('personalDetails.phone', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="personalDetails.email"
								errors={formState.errors}
								control={control}
								label={'Email Address'}
								placeholder="Enter your Email ID"
							/>
							{ErrorMessage('personalDetails.email', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<RadioGroupController
								name="personalDetails.gender"
								errors={formState.errors}
								label="Gender"
								options={genderArray}
								control={control}
								buttonType="button"
							/>
							{ErrorMessage('personalDetails.gender', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<DatePickerController
								errors={formState.errors}
								disablePast={false}
								name="personalDetails.dob"
								control={control}
								label="Date of Birth"
							/>
							{ErrorMessage('personalDetails.dob', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="personalDetails.occupation"
								errors={formState.errors}
								control={control}
								label={'Occupation'}
							/>
							{ErrorMessage('personalDetails.occupation', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="personalDetails.hobbies"
								errors={formState.errors}
								control={control}
								label={'Hobbies'}
							/>
							{ErrorMessage('personalDetails.hobbies', formState.errors)}
						</Grid>
					</Grid>
					<Grid container spacing={1}>
						<Grid item xs={12} sm={12} md={12}>
							<h3>Emergency Contact Details</h3>
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="emergencyContactDetails.name"
								errors={formState.errors}
								control={control}
								label={'Name'}
							/>
							{ErrorMessage('emergencyContactDetails.name', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="emergencyContactDetails.phoneNumber"
								type="number"
								errors={formState.errors}
								control={control}
								label={'Phone Number'}
								placeholder="Phone Number"
							/>
							{/* <PhoneInputController
								name="emergencyContactDetails.phoneNumber"
								errors={formState.errors}
								control={control}
								label={'Phone Number'}
							/> */}
							{ErrorMessage('emergencyContactDetails.phoneNumber', formState.errors)}
						</Grid>
						<Grid item xs={12} sm={12} md={6} lg={4}>
							<TextInputController
								name="emergencyContactDetails.email"
								errors={formState.errors}
								control={control}
								label={'Email Address'}
							/>
							{ErrorMessage('emergencyContactDetails.email', formState.errors)}
						</Grid>
					</Grid>
					<Grid container spacing={1}>
						<Grid item xs={12} sm={12} md={12}>
							<h3>YOUR BACKGROUND AND YOUR HEALTH</h3>
						</Grid>
						<Grid item xs={12} sm={12} md={8}>
							<Grid container spacing={1}>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q1.answers"
										errors={formState.errors}
										label="1. Does your work involve any of the following?"
										options={q1Array}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q1.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q2.answers"
										errors={formState.errors}
										label="2. Will this be the first time that you have practised Pilates?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q2.answers', formState.errors)}
								</Grid>
								{q2SubWatcher && (
									<Grid item xs={12} sm={12} md={12}>
										<RadioGroupController
											name="partOneQuestions.q2.sub"
											errors={formState.errors}
											label="If NO, how many Pilates classes have you attended previously:"
											options={q2SubArray}
											defaultValue={null}
											control={control}
										/>
										{ErrorMessage('partOneQuestions.q2.sub', formState.errors)}
									</Grid>
								)}
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q3.answers"
										errors={formState.errors}
										label="3. Do you feel pain in your chest when you undertake physical activity? Has your doctor ever said that you have any sort of heart trouble?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q3.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q4.answers"
										errors={formState.errors}
										label="4. Are you, or could you be pregnant now?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q4.answers', formState.errors)}
								</Grid>
								{q4SubWatcher && (
									<Grid item xs={12} sm={12} md={12}>
										<DatePickerController
											errors={formState.errors}
											name="partOneQuestions.q4.sub"
											control={control}
											label={'If YES, when is your due date?'}
										/>
										{/* <TextInputController
											name="partOneQuestions.q4.sub"
											errors={formState.errors}
											control={control}
											defaultValue={null}
											label={'If YES, when is your due date?'}
										/> */}
										{ErrorMessage('partOneQuestions.q4.sub', formState.errors)}
									</Grid>
								)}
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q5.answers"
										errors={formState.errors}
										label="5. Have you been pregnant in the last six months?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q5.answers', formState.errors)}
								</Grid>
								{q5SubWatcher && (
									<Grid item xs={12} sm={12} md={12}>
										<RadioGroupController
											name="partOneQuestions.q5.sub"
											errors={formState.errors}
											label="If YES, how was it delivered?"
											options={q5SubArray}
											defaultValue={null}
											control={control}
										/>
										{ErrorMessage('partOneQuestions.q5.sub', formState.errors)}
									</Grid>
								)}
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q6.answers"
										errors={formState.errors}
										label="6. Do you lose your balance because of dizziness or do you ever lose consciousness, feel faint or dizzy? Do you often get headaches?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q6.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q7.answers"
										errors={formState.errors}
										label="7. Do you have high blood pressure?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q7.answers', formState.errors)}
								</Grid>
								{q7SubWatcher && (
									<Grid item xs={12} sm={12} md={12}>
										<RadioGroupController
											name="partOneQuestions.q7.sub"
											errors={formState.errors}
											label="Is your blood pressure"
											options={q7SubArray}
											control={control}
										/>
										{ErrorMessage('partOneQuestions.q7.sub', formState.errors)}
									</Grid>
								)}
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q8.answers"
										errors={formState.errors}
										label="8. Have you had major surgery in the last 10 years? Have you had minor surgery in the last two years?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q8.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q9.answers"
										errors={formState.errors}
										label="9. Do you suffer from asthma, diabetes or epilepsy?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q9.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q10.answers"
										errors={formState.errors}
										label="10. Have you ever been told you have arthritic joints, osteoporosis, osteopenia or any bone or joint problem that may be made worse by exercise?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q10.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q11.answers"
										errors={formState.errors}
										label="11. Do you suffer from back or neck pain? Or have pain or restricted movement in any other joints (EG: Hip, Knee, Ankle, Shoulder)?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q11.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q12.answers"
										errors={formState.errors}
										label="12. Have you ever been diagnosed as hypermobile?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q12.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q13.answers"
										errors={formState.errors}
										label="13. Are there any movements that cause you pain?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q13.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<RadioGroupController
										name="partOneQuestions.q14.answers"
										errors={formState.errors}
										label="14. Are you taking any drugs or medication which may affect your ability to exercise?"
										options={yesNoArray}
										control={control}
									/>
									{ErrorMessage('partOneQuestions.q14.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<TextInputController
										name="partOneQuestions.q15.answers"
										multiline
										rows={4}
										control={control}
										label={'15. What are your reasons for taking up Pilates?'}
									/>
									{ErrorMessage('partOneQuestions.q15.answers', formState.errors)}
								</Grid>
								<Grid item xs={12} sm={12} md={12}>
									<TextInputController
										name="partOneQuestions.q16.answers"
										multiline
										rows={4}
										control={control}
										label={
											'16. What health or physical goals would you like to achieve over the next 3 months? And what longer-term health or physical goals would you like to achieve over the next 12 months?'
										}
									/>
									{ErrorMessage('partOneQuestions.q16.answers', formState.errors)}
								</Grid>
							</Grid>
						</Grid>
						<Grid item xs={12} sm={12} md={8}>
							<Button variant="contained" fullWidth type="submit">
								Save
							</Button>
						</Grid>
					</Grid>
				</form>
			</Grid>
		</Grid>
	);
};

export default EnrollmentDetails;

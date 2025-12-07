'use client';
import { useEffect, useState } from 'react';
import { Box, Button, Grid, Tab, Tabs, Typography } from '@mui/material';
import TextInputController from '@/component/forms/controlled/TextInputController';
import PhoneInputController from '@/component/forms/controlled/PhoneInputController';
import RadioGroupController from '@/component/forms/controlled/RadioGroupController';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { UserAuth } from '@/contexts/AuthContext';
// import CKEditorController from "@/component/forms/controlled/CKEditorController";
import { toast } from 'react-toastify';
import { http } from '@/utils/http';
import dynamic from 'next/dynamic';
import { Loading } from '@/wrappers';
// import CheckboxController from "@/component/forms/controlled/CheckboxController";

interface CreateUserFormInput {
	full_name: string;
	email: string;
	gender: string;
	phone_number: any;
	profile_image?: File | string;
	privacy?: string;
	terms?: string;
}

interface PrivacyFormInput {
	privacy: string;
	privacy_ar?: string;
}

interface TermFormInput {
	terms: string;
	terms_ar?: string;
}
interface TRPFormInput {
	trp_privacy: string;
	trp_privacy_ar?: string;
}

const schema = yup.object().shape({
	full_name: yup.string().required('Name is required.'),
	gender: yup.string().required('Gender is required.'),
	phone_number: yup.object().shape({
		value: yup.string().required('Phone Number is required'),
		phone_country_code: yup.object().shape({
			dial_code: yup.string().required('Please Select country code'),
		}),
		phone_number: yup.string().required('Phone Number is required'),
	}),
	email: yup.string().email('Invalid email').required('Email is required.'),
	// profile_image: yup.array().min(1, "Please upload at least one file"),
});

const Account = () => {
	const [tab, setTab] = useState(0);
	const [privacyData, setPrivacyData] = useState({ privacy: '', privacy_ar: '' });
	const [termsData, setTermsData] = useState({ terms: '', terms_ar: '' });
	const [trpData, setTrpData] = useState({ trp_privacy: '', trp_privacy_ar: '' });
	const { logout, user, setUser } = UserAuth();
	const { control, watch, handleSubmit, reset, formState, setValue } = useForm<CreateUserFormInput>({
		defaultValues: {
			full_name: user?.full_name || '',
			email: user?.email || '',
			gender: user?.gender || '',
			phone_number: {
				phone_country_code: {
					id: user?.country_code || 'sa',
					dial_code: user?.country_code,
				},
				value: `${user?.country_code}${user?.phone_number}` || '',
				phone_number: user?.phone_number,
			},
		},
		resolver: yupResolver(schema),
		mode: 'onChange',
	});
	useEffect(() => {
		setValue('full_name', user?.full_name);
		setValue('email', user?.email);
		setValue('gender', user?.gender);
		setValue('phone_number', {
			phone_country_code: {
				id: user?.country_code || 'sa',
				dial_code: user?.country_code,
			},
			value: `+${user?.country_code}${user?.phone_number}` || '',
			phone_number: user?.phone_number,
		});
	}, [user]);
	const {
		control: control2,
		handleSubmit: handleSubmit2,
		watch: watch2,
		reset: reset2,
		formState: formState2,
		setValue: setValue2,
	} = useForm<PrivacyFormInput>();

	const {
		control: control4,
		handleSubmit: handleSubmit4,
		watch: watch4,
		reset: reset4,
		formState: formState4,
		setValue: setValue4,
	} = useForm<TRPFormInput>();

	const {
		control: control3,
		handleSubmit: handleSubmit3,
		watch: watch3,
		reset: reset3,
		formState: formState3,
		setValue: setValue3,
	} = useForm<TermFormInput>();

	const allTabs = [
		{ id: 1, label: 'Profile', value: 0 },
		{ id: 2, label: 'Privacy Policy', value: 1 },
		{ id: 3, label: 'Term & Condition', value: 2 },
		{ id: 4, label: 'TPR Policy', value: 3 },
	];
console.log(tab)
	const genderArray = [
		{ id: 1, label: 'Male', value: 'male' },
		{ id: 2, label: 'Female', value: 'female' },
	];

	const handleAccount = (data: CreateUserFormInput) => {
		console.log('data : ', data);
		let payload = {
			...data,
			country_code: data?.phone_number?.phone_country_code?.dial_code,
			phone_number: data?.phone_number?.phone_number,
		};
		http
			.patch('/v1/admin/editAdminProfile/' + user?.id, payload)
			.then((res) => {
				setUser(res?.data?.updatedUser);
				localStorage.setItem('user', JSON.stringify(res?.data?.updatedUser));
				toast.success('Profile Updated.');
			})
			.catch((err) => {
				toast.error('Please try later');
			});
	};

	useEffect(() => {
		if (tab === 1) {
			
			http.get('/v1/content/getContent/privacy-policy').then((res) => {
				console.log('response : ', res?.data);
				if (res?.data?.contentDetails?.description?.length) {
					reset2({
					    privacy: res?.data?.contentDetails?.description,
						privacy_ar:res?.data?.contentDetails?.description_ar,
					})
					setPrivacyData({
						privacy: res?.data?.contentDetails?.description,
						privacy_ar: res?.data?.contentDetails?.description_ar,
					});
				}
				// else {
				//     reset2({
				//         privacy: ''
				//     })
				// }
			});
		} else if (tab === 2) {
			
			http
				.get('/v1/content/getContent/terms-and-condition')
				.then((res) => {
					console.log('response terms : ', res?.data);
					if (res?.data?.contentDetails?.description?.length) {
						reset3({
							terms: res?.data?.contentDetails?.description,
							terms_ar: res?.data?.contentDetails?.description_ar,
						});
						setTermsData({
							terms: res?.data?.contentDetails?.description,
							terms_ar: res?.data?.contentDetails?.description_ar,
						});
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		} else if (tab === 3) {
			
			http
				.get('/v1/content/getContent/trp')
				.then((res) => {
					console.log('response trp : ', res?.data);

					if (res?.data?.contentDetails?.description?.length) {
						reset4({
							trp_privacy: res?.data?.contentDetails?.description,
							trp_privacy_ar: res?.data?.contentDetails?.description_ar,
						});
						setTrpData({
							trp_privacy: res?.data?.contentDetails?.description,
							trp_privacy_ar: res?.data?.contentDetails?.description_ar,
						});

					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		}
	}, [tab]);


	const handleAddPrivacy = (data: PrivacyFormInput) => {
		if (privacyData) {
			const payload = {
				description: data.privacy,
				description_ar: data.privacy_ar,
			};
			http
				.patch('/v1/content/editContent/privacy-policy', payload)
				.then((res) => {
					console.log('response terms: ', res);
					if (res) {
						toast.success('Privacy policy updated successfully');
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		} else {
			const payload = {
				type: 'privacy-policy',
				description: data?.privacy,
				description_ar: data?.privacy_ar,
			};
			http
				.post('/v1/content/addContent', payload)
				.then((res) => {
					console.log('response privacy : ', res);
					if (res) {
						toast.success('Privacy policy added successfully');
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		}
	};

	const handleAddTerms = (data: TermFormInput) => {
		if (termsData) {
			const payload = {
				description: data?.terms,
				description_ar: data?.terms_ar,
			};
			http
				.patch('/v1/content/editContent/terms-and-condition', payload)
				.then((res) => {
					console.log('response terms: ', res);
					if (res) {
						toast.success('Terms & condition updated successfully');
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		} else {
			const payload = {
				type: 'terms-and-condition',
				description: data?.terms,
				description_ar: data?.terms_ar,
			};
			http
				.post('/v1/content/addContent', payload)
				.then((res) => {
					console.log('response terms: ', res);
					if (res) {
						toast.success('Terms & condition added successfully');
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		}
	};
	const handleAddTPR = (data: TRPFormInput) => {
		if (trpData) {
			const payload = {
				description: data?.trp_privacy,
				description_ar: data?.trp_privacy_ar,
			};
			http
				.patch('/v1/content/editContent/trp', payload)
				.then((res) => {
					console.log('response trp: ', res);
					if (res) {
						toast.success('TPR Policy updated successfully');
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		} else {
			const payload = {
				type: 'trp',
				description: data?.trp_privacy,
				description_ar: data?.trp_privacy_ar,
			};
			http
				.post('/v1/content/addContent', payload)
				.then((res) => {
					console.log('response trp: ', res);
					if (res) {
						toast.success('TPR Policy added successfully');
					}
				})
				.catch((err) => {
					toast.error('error : ', err);
				});
		}
	};

	const CKEditorController = dynamic(() => import('@/component/forms/controlled/CKEditorController'), { ssr: false });

	return (
		<Box>
			<Grid container justifyContent="space-between" marginBottom={1}>
				<Grid item>
					<Typography variant="h3" color="primary">
						Account
					</Typography>
				</Grid>

				<Grid item>
					<Button variant="outlined" color="secondary" onClick={() => logout()}>
						Logout
					</Button>
				</Grid>
			</Grid>

			<Grid container>
				<Grid alignItems="center" alignContent="center">
					<Tabs value={tab}>
						{allTabs?.map((item, index) => {
							return <Tab key={index} label={item.label} onClick={() => setTab(index)} />;
						})}
					</Tabs>
				</Grid>
			</Grid>

			{tab == 0 ? (
				<Grid container>
					<Grid item xs={12} sm={12} md={6} lg={4}>
						<form onSubmit={handleSubmit(handleAccount)}>
							{/* <div className="inputFieldDiv">
                                    <ProfileImageController control={control} setValue={setValue} name={"profile_image"} />
                                </div> */}
							<div className="inputFieldDiv">
								<TextInputController
									name="full_name"
									errors={formState.errors}
									control={control}
									label={'Name'}
									placeholder="Enter your Name"
								/>
							</div>
							<div className="inputFieldDiv">
								<PhoneInputController
									name="phone_number"
									errors={formState.errors}
									control={control}
									label={'Phone Number'}
								/>
							</div>
							<div className="inputFieldDiv">
								<TextInputController
									disabled
									name="email"
									errors={formState.errors}
									control={control}
									label={'Email ID'}
									placeholder="Enter your Email ID"
								/>
							</div>
							<div className="genderDiv">
								<RadioGroupController
									name="gender"
									errors={formState.errors}
									label="Gender"
									options={genderArray}
									control={control}
									buttonType="button"
								/>
							</div>
							<Button variant="contained" fullWidth type="submit">
								{'Save'}
							</Button>
						</form>
					</Grid>
				</Grid>
			) : tab == 1 ? (
				<>
					{!privacyData ? (
						<Loading />
					) : (
						<>
							<Grid container spacing={2} mt={2}>
								<form onSubmit={handleSubmit2(handleAddPrivacy)}>
									<Grid item xs={12} sm={12} md={12} lg={12}>
										<Typography mb={1}>Privacy Policy </Typography>
										<CKEditorController
											name="privacy"
											control={control2}
											setValue={setValue2}
											defaultValue={privacyData.privacy}
										/>
									</Grid>
									<Grid item xs={12} sm={12} md={12} lg={12} mt={2}>
										<Typography mb={1}>Privacy Policy (Arabic)</Typography>
										<CKEditorController
											name="privacy_ar"
											control={control2}
											setValue={setValue2}
											defaultValue={privacyData.privacy_ar}
										/>
									</Grid>
									<Grid item xs={12} sm={12} md={12} lg={12} mt={2}>
										<Button variant="contained" color="primary" type="submit">
											{!privacyData ? 'Save' : 'Update'}
										</Button>
									</Grid>
								</form>
							</Grid>
						</>
					)}
				</>
			) : tab == 3 ? (
				<>
					{!trpData ? (
						<Loading />
					) : (
						<>
							<Grid container spacing={2} mt={2}>
								<form onSubmit={handleSubmit4(handleAddTPR)}>
									<Grid item xs={12} sm={12} md={12} lg={12}>
										<Typography mb={1}>TPR Policy </Typography>
										<CKEditorController
											name="trp_privacy"
											control={control4}
											setValue={setValue4}
											defaultValue={trpData?.trp_privacy}
										/>
									</Grid>
									<Grid item xs={12} sm={12} md={12} lg={12} mt={2}>
										<Typography mb={1}>TPR Policy (Arabic)</Typography>
										<CKEditorController
											name="trp_privacy_ar"
											control={control4}
											setValue={setValue4}
											defaultValue={trpData?.trp_privacy_ar}
										/>
									</Grid>
									<Grid item xs={12} sm={12} md={12} lg={12} mt={2}>
										<Button variant="contained" color="primary" type="submit">
											{!trpData ? 'Save' : 'Update'}
										</Button>
									</Grid>
								</form>
							</Grid>
						</>
					)}
				</>
			) : (
				<>
					{!termsData ? (
						<Loading />
					) : (
						<>
							<Grid container spacing={2} mt={2}>
								<form onSubmit={handleSubmit3(handleAddTerms)}>
									<Grid item xs={12} sm={12} md={12} lg={12}>
										<Typography mb={1}>Terms and Conditions</Typography>
										<CKEditorController
											name="terms"
											control={control3}
											setValue={setValue3}
											defaultValue={termsData?.terms}
										/>
									</Grid>
									<Grid item xs={12} sm={12} md={12} lg={12} mt={2}>
										<Typography mb={1}>Terms and Conditions (Arabic)</Typography>
										<CKEditorController
											name="terms_ar"
											control={control3}
											setValue={setValue3}
											defaultValue={termsData?.terms_ar}
										/>
									</Grid>
									<Grid item xs={12} sm={12} md={12} lg={12} mt={2}>
										<Button variant="contained" color="primary" type="submit">
											{!termsData ? 'Save' : 'Update'}
										</Button>
									</Grid>
								</form>
							</Grid>
						</>
					)}
				</>
			)}
		</Box>
	);
};
export default Account;

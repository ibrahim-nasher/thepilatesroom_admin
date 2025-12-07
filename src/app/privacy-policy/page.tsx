'use client';

import { Grid } from '@mui/material';
import { toast } from 'react-toastify';
import { http } from '@/utils/http';
import { useQuery } from 'react-query';
import { PRIVACYPOLICY } from '@/constants/QueryKeys';
import { Text } from '@/wrappers';

const PrivacyPolicy: React.FC = () => {
	const privacyPolicy = useQuery(
		PRIVACYPOLICY,
		() =>
			http
				.get('/v1/content/getContent/privacy-policy')
				.then((response: any) => {
					return response.data;
				})
				.catch((response: any) => {
					console.log('error : ', response.response.data.error);
					toast.error('error : ' + response.response.data.error);
				}),
		{
			enabled: true,
		},
	);
	return (
		<Grid container className="screenHeight">
			<Grid item sx={{padding:'20px'}} sm={12} md={12}>
				<Grid container justifyContent="center" alignItems="center">
          <Text s={24} variant='h5' mb={2} bold>Our Privacy Policy</Text>
          <div dangerouslySetInnerHTML={{__html: privacyPolicy?.data?.contentDetails?.description}}></div>
				</Grid>
			</Grid>
		</Grid>
	);
};

export default PrivacyPolicy;

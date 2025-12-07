import React from 'react';
import nodataImg from '@/assets/images/nodata.png';
import Image from 'next/image';
import { Box, Text } from '@/wrappers';

export default function NoDataPlaceholder() {
	return (
		<Box center column sx={{ py: '64px' }}>
			<Box
				sx={{
					width: '80px',
					height: '80px',
				}}
				component={Image}
					//@ts-ignore
				alt="Pilates Logo Overlay"
				src={nodataImg}
			/>
			<Text bold s={24} sx={{ mt: '16px' }}>
				{'No Data Available'}
			</Text>
			<Text s={16} sx={{ fontWeight: 400 }}>
				{'No Data Available'}
			</Text>
		</Box>
	);
}

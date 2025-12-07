'use client';

import { TimePicker as MUITimePicker, TimePickerProps } from '@mui/x-date-pickers/TimePicker';
import LocalizationProviderWrapper from '../../wrappers/LocalizationProviderWrapper';
import { Dayjs } from 'dayjs';

const TimePicker = (props: TimePickerProps<Dayjs>) => {
	// TODO: customize style
	return <LocalizationProviderWrapper>
				<MUITimePicker sx={{ width:'100%' }} {...props} ampm={true} />
			</LocalizationProviderWrapper>;
};

export default TimePicker;

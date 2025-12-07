'use client';
import { DatePicker as MUIDatePicker, DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import LocalizationProviderWrapper from '../../wrappers/LocalizationProviderWrapper';
import dayjs, { Dayjs } from 'dayjs';

const DatePicker = (props: DatePickerProps<Dayjs>) => {

	const value = props.value ? dayjs(props.value) : null;

	return (
		<LocalizationProviderWrapper>
			<MUIDatePicker format="DD/MM/YYYY" sx={{ width: '100%' }} {...props} value={value} disabled={props?.disabled} />
		</LocalizationProviderWrapper>
	);
};

export default DatePicker;


// 'use client';

// import { DatePicker as MUIDatePicker, DatePickerProps } from '@mui/x-date-pickers/DatePicker';
// import LocalizationProviderWrapper from '../../wrappers/LocalizationProviderWrapper';

// const DatePicker = (props: DatePickerProps<Date>) => {
// 	// TODO: customize style
// 	return <LocalizationProviderWrapper>
// 				<MUIDatePicker format="DD/MM/YYYY" sx={{ width:'100%'}} {...props} />
// 			</LocalizationProviderWrapper>;
// };

// export default DatePicker;

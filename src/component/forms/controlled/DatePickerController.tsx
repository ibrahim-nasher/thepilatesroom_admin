import DatePicker from '../DatePicker';
import { DatePickerProps } from '@mui/x-date-pickers/DatePicker';
import { Controller, FieldValues, UseControllerProps, UseFormReturn } from 'react-hook-form';
import { Text } from '@/wrappers';
import dayjs, { Dayjs } from 'dayjs';

type DatePickerControllerProps = Omit<DatePickerProps<Dayjs>, 'name'> &
	Omit<UseControllerProps<FieldValues>, 'control'> & {
		name: string;
		control: any;
		disabled?: boolean;
		disablePast?: boolean;
		disableFuture?: boolean;
		minDate?: any;
		maxDate?: any;
		errors?: UseFormReturn<FieldValues>['formState']['errors'];
	};

const DatePickerController = ({
	name,
	rules,
	control,
	errors,
	disabled = false,
	disablePast = false,
	disableFuture = false,
	minDate,
	maxDate,
	label,
	...otherProps
}: DatePickerControllerProps) => {

	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({ field }) => (
				<div style={{ cursor: `${disabled ? 'not-allowed ' : ''}` }}>
					<Text variant="caption" sx={{ mb: '10px', color: `${disabled ? '#CACACA' : ''}` }}>
						{label}
					</Text>
					<DatePicker
						{...field}
						value={field.value ? dayjs(field.value) : null}
						disabled={disabled}
						disablePast={disablePast}
						disableFuture={disableFuture}
						minDate={minDate ? dayjs(minDate) : undefined}
						maxDate={maxDate ? dayjs(maxDate) : undefined}
						{...otherProps}
					/>
					{errors && errors[name] && <Text color="error">{`${errors[name]?.message}`}</Text>}
				</div>
			)}
		/>
	);
};

export default DatePickerController;


// 'use client';

// import DatePicker from '../DatePicker';
// import { DatePickerProps } from '@mui/x-date-pickers/DatePicker';
// import { Controller, FieldValues, UseControllerProps, UseFormReturn } from 'react-hook-form';
// import { Text } from '@/wrappers';

// type DatePickerControllerProps = Omit<DatePickerProps<Date>, 'name'> &
// 	Omit<UseControllerProps<FieldValues>, 'control'> & {
// 		name: string;
// 		control: any;
// 		disablePast?: boolean;
// 		errors?: UseFormReturn<FieldValues>['formState']['errors'];
// 	};

// const DatePickerController = ({ name, rules, control, errors, disabled, disablePast = true, label, ...otherProps }: DatePickerControllerProps) => {
// 	return (
// 		<Controller
// 			name={name}
// 			control={control}
// 			rules={rules}
// 			render={({ field }) => (
// 				<>
// 					<Text variant="caption" sx={{ mb: '10px', color: `${disabled ? '#CACACA' : ''}` }}>
// 						{label}
// 					</Text>
// 					<DatePicker {...field} disablePast={disablePast} {...otherProps} />
// 					{errors && errors[name] && <Text color="error">{`${errors[name]?.message}`}</Text>}
// 				</>
// 			)}
// 		/>
// 	);
// };

// export default DatePickerController;

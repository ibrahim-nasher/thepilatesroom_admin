'use client';

import TimePicker from '../TimePicker';
import { TimePickerProps } from '@mui/x-date-pickers/TimePicker';
import { Controller, FieldValues, UseControllerProps, UseFormReturn } from 'react-hook-form';
import { Text } from '@/wrappers';
import { Dayjs } from 'dayjs';

type TimePickerControllerProps = Omit<TimePickerProps<Dayjs>, 'name'> &
	Omit<UseControllerProps<FieldValues>, 'control'> & {
		name: string;
		control: any;
		errors?: UseFormReturn<FieldValues>['formState']['errors'];
		placeholder: string;
	};

const TimePickerController = ({ name, rules, control, placeholder, errors, disabled, label, ...otherProps }: TimePickerControllerProps) => {
	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({ field, fieldState: { error } }) => (
				<>
					<Text variant="caption" sx={{ mb: '10px', color: `${disabled ? '#CACACA' : ''}` }}>
						{label}
					</Text>
					<TimePicker {...field} {...otherProps} format="hh:mm a" disabled={disabled}/>
					{error && <Text color="error">{`${error?.message}`}</Text>}
				</>
			)}
		/>
	);
};

export default TimePickerController;

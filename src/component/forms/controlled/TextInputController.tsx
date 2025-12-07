'use client';

import Text from '@/wrappers/Text';
import { TextFieldProps } from '@mui/material';
import { Controller, FieldValues, UseControllerProps, UseFormReturn } from 'react-hook-form';
import TextInput from '../TextInput';

type TextInputControllerProps = Omit<TextFieldProps, 'name'> &
	Omit<UseControllerProps<FieldValues>, 'control'> & {
		name: string;
		control: any;
		errors?: UseFormReturn<FieldValues>['formState']['errors'];
	};

const TextInputController = ({
	name,
	rules,
	control,
	errors,
	disabled,
	label,
	...otherProps
}: TextInputControllerProps) => {
	return (
		<Controller
			name={name}
			control={control}
			rules={rules}
			render={({ field }) => (
				<>
					<Text variant="caption" className='formLabel' sx={{ float: 'left', mb: '8px', color: `${disabled ? '#CACACA' : ''}` }}>
						{label}
					</Text>
					<TextInput {...field} {...otherProps} disabled={disabled} className="formInput"/>
					{errors && errors[name] && <Text color="error">{`${errors[name]?.message}`}</Text>}
				</>
			)}
		/>
	);
};

export default TextInputController;

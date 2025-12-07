import { TextField, TextFieldProps } from '@mui/material';

const TextInput = (props: TextFieldProps) => {
	return (
		<TextField
			variant="outlined"
			fullWidth
			InputProps={{
				sx: {
					background: `${props?.disabled ? '#F0F0F0' : ''}`,
					'&.MuiInputBase-multiline': {
						height: '100px !important',
					},
				},
			}}
			{...props}
		/>
	);
};

export default TextInput;

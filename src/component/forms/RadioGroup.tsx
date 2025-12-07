import theme from '@/ThemeRegistry/Theme';
import { Text } from '@/wrappers';
import {
	RadioGroup as MUIRadioGroup,
	FormControl,
	FormLabel,
	FormControlLabel,
	Radio,
	RadioGroupProps as MUIRadioGroupProps,
	useMediaQuery,
	Grid,
	Button,
} from '@mui/material';

type Option = {
	label: string;
	value: number | string;
};

type RadioGroupProps = MUIRadioGroupProps & {
	options: Option[];
	label?: string;
	buttonType?: string
	field: any
};

const RadioGroup = ({ label, options, buttonType = undefined, field, ...otherProps }: RadioGroupProps) => {
	// TODO: customize style
	const isMobileView = useMediaQuery(theme.breakpoints.down('md'));
	return (
		<FormControl sx={{ width: '100%', alignItems: 'flex-start' }}>
			{label && <Text variant="caption" className='formLabel' sx={{ float: 'left', mb: '8px' }}>
				{label}
			</Text>}
			{buttonType && buttonType === 'button' ?
				<Grid spacing={1} container justifyContent="space-between">
					{options?.map((option, index) => (
						<Grid item xs key={index}>
							<Button
								fullWidth
								variant={field?.value === option.value ? "contained" : "outlined"}
								color="primary"
								sx={{height:'56px'}}
								onClick={() => field?.onChange(option.value)}
							>
								{option.label}
							</Button>
						</Grid>
					))}
				</Grid>
				:
				<MUIRadioGroup
					row
					sx={{ justifyContent: 'space-between', width: '100%', paddingLeft: '8px' }}
					aria-label={label}
					value={field?.value !== undefined || null ? field?.value : null}
					onChange={(_e: any, newValue: any) => field?.onChange(_e, newValue)}
					{...otherProps}>
					{options?.map((option, index) => (
						<FormControlLabel
							key={index}
							value={option.value}
							control={<Radio size={isMobileView ? 'small' : 'medium'} />}
							label={<Text>{option.label}</Text>}
						/>
					))}
				</MUIRadioGroup>
			}
		</FormControl>
	);
};

export default RadioGroup;

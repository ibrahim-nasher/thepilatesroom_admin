import { Select, MenuItem, SelectProps, Divider } from '@mui/material';
import { Text } from '@/wrappers';

type Item = {
	id: any;
	item: string;
	value: number | string;
};

type SimpleSelectProps = SelectProps & {
	items: Item[];
	placeholder?: string;
	addNewText?: string;
	addNew?: boolean;
	multiple?: boolean;
};

const SingleSelect = ({
	items,
	multiple = false,
	placeholder = 'Select',
	addNew,
	addNewText,
	...otherProps
}: SimpleSelectProps) => {
	return (
		<Select
			displayEmpty
			multiple={multiple}
			fullWidth
			placeholder={placeholder}
			MenuProps={{
				disableScrollLock: true,
			}}
			// renderValue={(selected) => {
			// 	conso
			// 	//@ts-ignore
			// 	if (selected.length === 0) {
			// 		return <Text sx={{ fontSize: '16px', color: '#a2a2a2' }}>{placeholder}</Text>;
			// 	}
			// 	//@ts-ignore
			// 	return items
			// 	//@ts-ignore
			// 			?.filter((ele) => selected?.includes(ele?.id))
			// 			?.map((obj) => {
			// 				return obj.item;
			// 			})
			// 			.join(', ')
			// }}
			{...otherProps}>
			<MenuItem disabled value="">
				{placeholder}
			</MenuItem>
			{addNew && (
				<MenuItem value="addNew">
					<Text primary bold>
						+ {addNewText}
					</Text>
				</MenuItem>
			)}
			{addNew && <Divider />}
			{items?.map((i, index) => (
				<MenuItem key={index} value={i.value}>
					{i.item}
				</MenuItem>
			))}
		</Select>
	);
};

export default SingleSelect;

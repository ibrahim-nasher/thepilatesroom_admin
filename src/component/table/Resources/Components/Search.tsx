import AllIcons from '@/component/allIcons/AllIcons'; 

import { Box } from '@/wrappers';
import { TextField } from '@mui/material';
import InputAdornment from '@mui/material/InputAdornment';
import { useMemo, useState } from 'react';

const Search = ({ search, handleSearch }: { search: string; handleSearch: (value: string) => void }) => {
	function debounce(func: (nextValue: string) => void, timeout = 300) {
		let timer: NodeJS.Timeout | undefined;
		return (nextValue: string) => {
			clearTimeout(timer!);
			timer = setTimeout(() => {
				func(nextValue);
			}, timeout);
		};
	}	
	const debouncedSearchHandler = useMemo(() => debounce((nextValue) => handleSearch(nextValue), 1000), [handleSearch]);
	const [value, setValue] = useState(search);

	const handleChange = (event: any) => {
		setValue(event.target.value);
		debouncedSearchHandler(event.target.value);
	};

	return (
		<>
			<Box
				sx={{
					height: 40,
				}}>
				<TextField
					autoFocus={search?.length > 0}
					sx={{
						mr: 4,
						'& .MuiOutlinedInput-input': {
							py: '7px',
						},
					}}
					margin="none"
					variant="outlined"
					placeholder={'Search'}
					value={value}
					autoComplete='off'
					id='tableSearch'
					onChange={handleChange}
					InputProps={{
						startAdornment: (
							<InputAdornment position="start">
								<AllIcons iconName='search' />
							</InputAdornment>
						),
					}}
				/>
			</Box>
		</>
	);
};
export default Search;

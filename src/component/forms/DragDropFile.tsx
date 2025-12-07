import theme from '@/ThemeRegistry/Theme';
import { http, http2 } from '@/utils/http';
// import UploadIcon from '@/assets/icons/UploadIcon';
import { Container, Text, Box } from '@/wrappers';
import { Button, ButtonProps, Grid, IconButton } from '@mui/material';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'react-toastify';
import AllIcons from '../allIcons/AllIcons';
// import Delete from '@/assets/icons/Delete';

const DragDropFile = ({ name, onChange, value }: { name: string; value?: any; onChange?: any }) => {

	const [filesData, setFilesData] = useState<any>([]);
	const inputFile = useRef<HTMLInputElement | null>(null);
	
	const onButtonClick = () => {
		inputFile?.current?.click();
	};

	const router = useRouter();
	
	const handleDrop = (event: any) => {
		event.preventDefault();
		const { files } = event.dataTransfer;
		if (files.length > 0) {
			const newFiles = [...filesData];
			for (let i = 0; i < files.length; i++) {
				newFiles.push(files[i]);
			}
			setFilesData(newFiles);
			onChange(newFiles);
		}
	};

	// const handleButtonUpload = (event: any) => {
	// 	event.preventDefault();
	// 	const { files } = event.target;
	// 	if (files.length > 0) {
	// 		const newFiles = [...filesData, files];
	// 		setFilesData([...newFiles]);
	// 		onChange([...newFiles]);
	// 	}
	// };

	const handleButtonUpload = (event: any) => {
		event.preventDefault();
		const { files } = event.target;
		if (files.length > 0) {
			const newFiles = [...filesData];
			for (let i = 0; i < files.length; i++) {
				newFiles.push(files[i]);
			}
			setFilesData(newFiles);
			onChange(newFiles);
		}
	};
	

	const remove = (index: any, id: number) => {
		if (id) {
			http.delete(`/v1/category/deleteImage/${id}`).then((res) => {
				toast.success('Category image deleted successfully!');
				let temp = filesData;
				temp.splice(index, 1);
				setFilesData([...temp]);
				onChange([...temp]);
			}).catch((error) => {
				toast.error(error)
			})
		} else {
			let temp = filesData;
				temp.splice(index, 1);
				setFilesData([...temp]);
				onChange([...temp]);
		}
		
	};

	const handleDragOver = (event: any) => {
		event.preventDefault();
	};

	// const handleDragStart = (event) => {
	// 	event.dataTransfer.setData('text/plain', event.target.id);
	// };

	useEffect(() => {
		if (value?.length > 0) {
			setFilesData(value)
		}
	}, [value])

	return (
		<>
			<Container
				xcenter
				onDrop={handleDrop}
				onDragOver={handleDragOver}
				sx={{
					border: '1px solid',
					borderColor: '#D9DEE2',
					borderStyle: 'dashed',
					borderRadius: '8px',
					background: '#FFF',
					padding: '28px',
				}}>
				<Box xcenter column alignItems={'center'}>
					{/* <UploadIcon /> */}
					<AllIcons iconName={"upload"} strokeColor={"#969798"} />
					<Box xcenter column alignItems={'center'} mt={'15px'}>
						<Text variant='h5'>Add Photo</Text>
						<Text variant="caption">
							Drop files directly here or
							<Box
								onClick={onButtonClick}
								component="span"
								sx={{ cursor: 'pointer', fontSize: '14px', fontWeight: 700, color: theme.palette.primary.main }}>
								{' '}
								browse{' '}
							</Box>
							from your device
							<input
								id="file"
								name={name}
								onChange={handleButtonUpload}
								ref={inputFile}
								hidden
								accept="image/*"
								type="file"
								multiple
							/>
						</Text>
					</Box>
					<Text variant="caption" sx={{ color: '#969798' }}>
						Only JPEG,PNG files with max size of 2 MB
					</Text>
				</Box>
			</Container>

			<Grid container direction="row" alignItems="center" mt={3}>
				{filesData.map((file: any, index: number) => (
					<Grid item key={index}>
						{/* {file?.name && file?.name}{' '} */}
						<Image
							// src={file?.url ? file?.url : file && file instanceof Blob || file && file instanceof File  && URL.createObjectURL(file)}
							src={
								file?.url ||
								(file instanceof Blob || file instanceof File
									? URL.createObjectURL(file)
									: undefined)
							}
							width={100}
							height={100}
							alt={'all images'}
						/>
						<IconButton aria-label="Remove" onClick={() => remove(index, file?.id)}>
						<AllIcons iconName={'delete'} strokeColor={'#FF0000'} />
						</IconButton>
					</Grid>
				))}
			</Grid>

			{/* {value?.length > 1 && value.map((file : any, index : number) => (
				<Grid container alignItems="center" key={index}>
					<Grid item xs={10}>
						{file?.name}{' '}
						<Image 
						src={file?.url}
						width={100}
						height={100}
						alt={'edit images'}
						/>
						<IconButton aria-label="Remove" onClick={() => remove(index)}>
							<AllIcons iconName={'close'} strokeColor={'#545F71'}/>
						</IconButton>
					</Grid>
				</Grid>
			))} */}

			{typeof value?.[0] === 'string' && (
				<>
					<Grid container alignItems="center">
						<Grid item xs={10}>
							Image{' '}
							<IconButton
								aria-label="Remove"
								onClick={() => {
									{
										setFilesData([]);
										onChange([]);
									}
								}}>
								{/* <Delete sx={{ fill: '#FF4242' }} /> */}
								<AllIcons iconName={'delete'} strokeColor={'#FF0000'} />
							</IconButton>
						</Grid>
					</Grid>
				</>
			)}
		</>
	);
};

export default DragDropFile;

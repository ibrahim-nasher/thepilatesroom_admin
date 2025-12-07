'use client';

import { createTheme, responsiveFontSizes } from '@mui/material/styles';

declare module '@mui/material/Button' {
	interface ButtonPropsVariantOverrides {
		hover: true;
		danger: true;
		success: true;
		dangerOutlined: true;
	}
}

const initTheme = createTheme();
const colorPalette = {
	primary: {
		light: '#6C8372',
		main: '#6C8372',
		dark: '#47574b',
		contrastText: '#fff',
	},
	secondary: {
		light: '#ff7961',
		main: '#f44336',
		dark: '#ba000d',
		contrastText: '#000',
	},
	custom1: { // white
		light: '#fff',
		main: '#fff',
		dark: '#fff',
		contrastText: '#000',
	},
	custom2: { // black
		light: '#000',
		main: '#000',
		dark: '#000',
		contrastText: '#fff',
	}
}
const theme = responsiveFontSizes(
	createTheme({
		palette: colorPalette,
		typography: {
			fontFamily: 'Montserrat',
		},
		components: {
			MuiButton: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						textTransform: 'capitalize',
						borderRadius: '6px',
						...(ownerState.size === 'small' && {
							fontSize: '12px',
							padding: ownerState.variant === 'outlined' ? '5px 15px' : '6px 16px',
						}),
						...(ownerState.size === 'medium' && {
							fontSize: '16px',
							lineHeight: '19.5px',
							padding: ownerState.variant === 'outlined' ? '13px 18px' : '14px 19px',
						}),
						...(ownerState.size === 'large' && {
							fontSize: '16px',
							padding: ownerState.variant === 'outlined' ? '11xpx 23px' : '12px 24px',
						}),
					}),
				},
				variants: [
					{
						props: { variant: 'contained' },
						style: {
							backgroundColor: 'primary.main',
							color: 'white',
						},
					},
					{
						props: { variant: 'text' },
						style: {
							color: 'primary.main',
							'&:hover': {
								backgroundColor: "rgba(0,0,0,0)",
								textDecoration: 'none'
							},
						},
					},
					{
						props: { variant: 'outlined' },
						style: {
							borderColor: 'primary.main',
							color: 'primary.main',
						},
					},
					{
						props: { variant: 'danger' },
						style: {
							backgroundColor: '#f44336',
							color: 'white',
							'&:hover': {
								backgroundColor: '#d32f2f',
							},
						},
					},
					{
						props: { variant: 'hover' },
						style: {
							color: 'primary.main',
							backgroundColor: 'rgba(0, 142, 165, 0.08)',
							'&:hover': {
								backgroundColor: 'rgba(0, 142, 165, 0.08)',
							},
						},
					},
					{
						props: { variant: 'success' },
						style: {
							backgroundColor: '#4caf50',
							color: 'white',
							'&:hover': {
								backgroundColor: '#388e3c',
							},
						},
					},
					{
						props: { variant: 'dangerOutlined' },
						style: {
							border: '1px solid #FF4242',
							backgroundColor: 'transparent',
							color: '#FF4242',
							'&:hover': {
								borderColor: '#FF4242',
								background: 'rgba( 255, 66, 66, 0.09) ',
							},
						},
					},
				],
			},
			MuiFormLabel: {
				styleOverrides: {
					root: {
						color: '#525451',
						'&.Mui-focused': {
							color: '#525451',
						},
					},
				},
			},
			MuiTypography: {
				styleOverrides: {
					root: {
						// color: colorPalette.primary.main,
					},
				},
				variants: [
					{
						props: { variant: 'h1' },
						style: {
							fontSize: '84px',
							fontWeight: 'bold',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '64px',
							},
						},
					},
					{
						props: { variant: 'h2' },
						style: {
							fontSize: '68px',
							fontWeight: 'bold',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '48px',
							},
						},
					},
					{
						props: { variant: 'h3' },
						style: {
							fontSize: '28px',
							fontWeight: 700,
							lineHeight: '36px',
							letterSpacing: '-0.02em',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '24px',
							},
						},
					},
					{
						props: { variant: 'h4' },
						style: {
							fontSize: '24px',
							fontWeight: 700,
							lineHeight: '28px',
							letterSpacing: '-0.02em',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '20px',
							},
						},
					},
					{
						props: { variant: 'h5' },
						style: {
							fontSize: '24px',
							fontWeight: 'bold',

							[initTheme.breakpoints.down('md')]: {
								fontSize: '24px',
							},
						},
					},
					{
						props: { variant: 'h5' },
						style: {
							fontSize: '24px',
							fontWeight: 'bold',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '18px',
							},
						},
					},
					{
						props: { variant: 'body1' },
						style: {
							display: 'block',
							fontSize: '16px',
							fontWeight: 400,
							[initTheme.breakpoints.down('md')]: {
								fontSize: '14px',
							},
						},
					},
					{
						props: { variant: 'body2' },
						style: {
							display: 'block',
							fontSize: '16px',
							fontWeight: 'bold',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '14px',
							},
						},
					},
					{
						props: { variant: 'subtitle1' },
						style: {
							display: 'block',
							fontSize: '20px',
							fontWeight: '500',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '18px',
							},
						},
					},
					// {
					// 	props: { variant: 'title' },
					// 	style: {
					// 		display: 'block',
					// 		fontSize: '14px',
					// 		fontWeight: 'bold',
					// 		[initTheme.breakpoints.down('md')]: {
					// 			fontSize: '12px',
					// 		},
					// 	},
					// },
					{
						props: { variant: 'caption' },
						style: {
							color: '#525451',
							display: 'block',
							fontSize: '12px',
							[initTheme.breakpoints.down('md')]: {
								fontSize: '10px',
							},
						},
					},
				],
			},
			MuiAppBar: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						backgroundColor: colorPalette.custom1.light,
					}),
				},
			},
			MuiSlider: {
				styleOverrides: {
					valueLabel: ({ ownerState, theme }) => ({
						...(ownerState.orientation === 'vertical' && {
							backgroundColor: 'transparent',
							color: theme.palette.grey[500],
						}),
					}),
				},
			},
			MuiInputBase: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						borderRadius: '8px !important',
						borderColor: '#E3E3E3',
						'& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button':
						{
							display: 'none',
						},
						'& input[type=number]': {
							MozAppearance: 'textfield',
						},
					}),
				},
			},
			MuiAutocomplete: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						paddingTop: 0,
						paddingBottom: 0
					}),
				},
			},
			MuiTabs: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						borderBottom: `1px solid ${theme.palette.divider}`,
					}),
				},
			},
			MuiTab: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						borderBottom: `1px solid ${theme.palette.divider}`,
						color: '#545F71',
						textTransform: 'capitalize'
					}),
				},
			},
			MuiTableContainer: {
				styleOverrides: {
					root: ({ ownerState, theme }) => ({
						boxShadow: '0px 2px 4px 0px #0426520F'
					}),
				},
			},
			MuiAccordion: {
				styleOverrides: {
					root: {
						borderRadius: '8px',
						border: '1px solid #DFDFDF',
						background: '#FFF',
						marginTop: '.5rem'
					},
				},
			},
		},
	}),
);

export default theme;

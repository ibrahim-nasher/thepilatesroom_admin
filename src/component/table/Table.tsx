'use client';

import React, { useState } from 'react';
import { Box, Button, Text } from '@/wrappers';
import { StyledTableRow, StyledTableCell } from '@/wrappers/table-cells';
import Link from 'next/link';
import FilterPopup from './Resources/Components/FilterPopup';
import PaginationWrapper from './Resources/Components/PaginationWrapper';
import PaginatedResourcesTable from './Resources/PaginatedResourceTable';
import DataTable, { headerDataPropsType, sortPropsType } from './Resources/Components/DataTable';
import Search from './Resources/Components/Search';
import TYPES from './dataTypes';
import Image from 'next/image';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import 'bootstrap/dist/css/bootstrap.css';
import 'bootstrap-daterangepicker/daterangepicker.css';
import DateRangePicker from 'react-bootstrap-daterangepicker';

const days = [
	{
		id: 1,
		label: 'Sunday',
		value: 1,
		val: 'Sun'
	},
	{
		id: 2,
		label: 'Monday',
		value: 2,
		val: 'Mon'
	},
	{
		id: 3,
		label: 'Tuesday',
		value: 3,
		val: 'Tue'
	},
	{
		id: 4,
		label: 'Wednesday',
		value: 4,
		val: 'Wed'
	},
	{
		id: 5,
		label: 'Thursday',
		value: 5,
		val: 'Th'
	},
	{
		id: 6,
		label: 'Friday',
		value: 6,
		val: 'Fri'
	},
	{
		id: 7,
		label: 'Saturday',
		value: 7,
		val: 'Sat'
	},
]


export const getPropByString = (obj: any, propString: any, prefix: string | undefined = undefined, sufix: string | undefined = undefined, joinBy: string | undefined = '-') => {
	if (!propString) return obj;
	// propString = ['one.two', 'three']
	var valueArray = []
	for (var i = 0, iLen = propString.length; i < iLen; i++) {
		var candidate = propString[i]; //'one.two'
		var props = candidate.split('.') // ['one','two']
		var prop;
		if (props.length === 1) {
			valueArray.push(obj?.[props[0]])
		} else if (props?.length > 1) {
			for (var j = 0, jLen = props.length - 1; j < jLen; j++) {
				prop = props[j]
				var candidate2 = obj[prop];
				if (candidate2 !== undefined) {
					obj = candidate2
				} else {
					break;
				}
			}
			valueArray.push(obj?.[props?.[props.length - 1]])
		} else {
			break;
		}
	}
	var value = valueArray.join(joinBy);

	if (prefix) {
		value = prefix + " " + value
	}
	if (sufix) {
		value = value + " " + sufix
	}
	if (propString[0] == 'total_booked' && propString[1] == 'package.class_limit') {
		return valueArray[0] + '/' + valueArray[1];
	}
	else {
		return value;
	}
};
export const getdayData = (obj: any, propString: any, prefix: string | undefined = undefined, sufix: string | undefined = undefined) => {
	// var string: string | undefined = ""
	// obj[propString[0]].map((item: any) => {
	// 	const objj = days.find((day) => day?.value === item?.day)
	// 	if (string?.length === 0) {
	// 		string = objj?.val
	// 	} else {
	// 		// string = days[item.day]?.label === undefined ? "" : string +", "+ days[item.day]?.label
	// 		string = string + ", " + objj?.val
	// 	}
	// })
	return moment(obj[propString]).format("DD/MM/YYYY");
};

export const getTimeData = (obj: any, propString: any) => {
	if (obj?.from_time && obj?.to_time) {
		const fromTime = moment(obj?.from_time, "HH:mm").format("hh:mm A");
		const toTime = moment(obj?.to_time, "HH:mm").format("hh:mm A");
		return (fromTime + " - " + toTime)
	}
	else {
		return '-'
	}

}


const getStatus = (obj: any, propString: any) => {

	if (obj?.booking_type) {
		const currentDate = new Date();
		const givenDate = new Date(obj?.package_end_date);
		if (givenDate < currentDate) {
			return (<div className='statusDiv'><span className="inactiveStatus"></span> &nbsp; Expired</div>)
		}
		else if (givenDate > currentDate) {
			return (<div className='statusDiv'><span className="activeStatus"></span> &nbsp;  Active</div>)
		}
		else {
			return '-'
		}
	}
	else {
		if (obj?.status == 'active') {
			return (<div className='statusDiv'><span className="activeStatus"></span> &nbsp;  Active</div>)
		}
		else if (obj?.status == 'inactive') {
			return (<div className='statusDiv'><span className="inactiveStatus"></span> &nbsp; Inactive</div>)
		}
		else if (obj?.status == 'completed') {
			return (<div className='statusDiv'><span className="activeStatus"></span> &nbsp; Paid</div>)
		}
		else if (obj?.status == 'fail') {
			return (<div className='statusDiv'><span className="inactiveStatus"></span> &nbsp; Failed</div>)
		}
		else if (obj?.status == 'pending') {
			return (<div className='statusDiv'><span className="pendingStatus"></span> &nbsp; Pending</div>)
		}
		else {
			return '-'
		}
	}
}


type TableProps = {
	headers: headerDataPropsType[];
	cellsTypes: any;
	data: any;
	loading: boolean;
	search: string;
	earningData?: any;
	handleSearch?: (value: string) => void;
	currentPage: number;
	handlePagination?: (value: number) => void;
	status: number[] | string;
	handleStatusChange?: (value: number[] | string) => void;
	filterValues?: any;
	filter?: string;
	handleFilter?: (value: string) => void;
	sort?: sortPropsType | undefined;
	handleSort?: (value: sortPropsType) => void;
	lastPage: any;
	isSearchShow?: boolean;
	isDateRangeShow?: boolean;
	handleDateRange?: (value: any) => void;
};

export default function Table({
	headers,
	cellsTypes,
	data,
	filterValues,
	loading,
	earningData,
	search,
	handleSearch = () => null,
	currentPage,
	handlePagination = () => null,
	status,
	handleStatusChange = () => null,
	filter,
	handleFilter = () => null,
	sort,
	handleSort = () => null,
	lastPage,
	isSearchShow = true,
	isDateRangeShow = false,
	handleDateRange = () => null,
}: TableProps) {

	const [dates, setDatesState] = useState({
		startDate: moment().subtract(6, 'days'),
		endDate: moment(),
	});

	const ranges = {
		// Today: [moment(), moment()],
		// Yesterday: [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
		'Last 7 Days': [moment().subtract(6, 'days'), moment()],
		'Last 30 Days': [moment().subtract(29, 'days'), moment()],
		'This Month': [moment().startOf('month'), moment().endOf('month')],
		'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1, 'month').endOf('month')],
	};

	const setDates = (e: any, { startDate, endDate }: any) => {
		setDatesState({
			startDate: startDate,
			endDate: endDate,
		});
		handleDateRange({ startDate: startDate.format('YYYY-MM-DD'), endDate: endDate.format('YYYY-MM-DD') });
	};

	const { setValue, control } = useForm();

	const [dateRange, setDateRange] = useState<any>({ startDate: "", endDate: "" });

	const handleDateRangeChange = (e: any) => {
		console.log('e', e, 247);

		setDateRange(e);
		setValue(`duration` as any, e);
	};
	return (
		<Box sx={{}}>
			<PaginatedResourcesTable
				Table={() => (
					<DataTable
						headerData={headers}
						sort={sort}
						earningData={earningData}
						handleSort={handleSort}
						isLoading={loading}
						isEmpty={!data?.length}
						Pagination={() => <PaginationWrapper count={lastPage} page={currentPage} handler={handlePagination} />}
						Filters={() => (
							<>
								{isSearchShow && <Search search={search} handleSearch={handleSearch} />}
								{isDateRangeShow && <Box mb={'20px'} width={{ xs: '100%', md: '35%' }}>
									<DateRangePicker
										onApply={setDates}
										initialSettings={{
											startDate: dates.startDate,
											endDate: dates.endDate,
											ranges: ranges,
										}}>
										<input type="text" value={dates.startDate + ' --- ' + dates.endDate} className="form-control" />
									</DateRangePicker>
								</Box>}
								{handleFilter && filterValues && (
									<FilterPopup
										filtering
										filterValues={filterValues}
										handleFilter={handleFilter}
										status={status}
										setStatus={handleStatusChange}
									/>
								)}
							</>
						)}
					>
						<TableBody data={data} cellsTypes={cellsTypes} getPropByString={getPropByString} />
					</DataTable>
				)}
			/>
		</Box>
	);
}

const TableBody = ({ data, cellsTypes, getPropByString }: any) => (
	<>
		{data?.map((row: any, index: number) => (
			<StyledTableRow key={index}>
				{cellsTypes?.map((c: any, i: number) => (
					<StyledTableCell key={i} align={c?.align}>
						{c.type === TYPES.IMAGE && <>{(c?.dataKey && row?.images) && <Image objectFit='cover' src={row?.images[0]?.url} width={40} height={30} alt='image' />}</>}
						{c.type === TYPES.STRING && <>{(c?.dataKey && capitalizeFirstLetter(getPropByString(row, c?.dataKey, c?.prefix, c?.sufix, c?.joinBy))) || '--'} </>}
						{c.type === TYPES.NUMBER && <>{(c?.dataKey && getPropByString(row, c?.dataKey, c?.prefix, c?.sufix)) || 0} </>}
						{c.type === TYPES.DATE && <>{(c?.dataKey && getdayData(row, c?.dataKey)) || '--'}</>}
						{c.type === TYPES.TIME && <>{(c?.dataKey && getTimeData(row, c?.dataKey)) || '--'}</>}
						{c.type === TYPES.LABEL && (
							<Label status={c?.dataKey && getPropByString(row, c?.dataKey)} labelPalette={c.options?.colorPalette} />
						)}
						{/* {c.type === TYPES.CUSTOM && <>{c?.dataKey && c.options?.render(row)}</>} */}
						{c.type === TYPES.CUSTOM && <span>{c?.dataKey && c?.options?.render(row)}</span>}
						{c.type === TYPES.ENUM_STRING && <>{(c?.dataKey && c.options[getPropByString(row, c?.dataKey)]) || '--'}</>}
						{c.type === TYPES.BUTTON && (
							<Button
								variant={c.options?.variant}
								component={c.options?.isLink ? Link : 'button'}
								// href={c.options?.isLink && `${c.options?.href}${(c.options?.appendID && '/' + row?.id) || ''}`}
								href={c.options?.isLink && `${c.options?.href}${row?.id ? row?.id : ''}`}
								onClick={() => {
									!c.options?.isLink && !c.options?.passParams
										? c.options?.onClick(row)
										: !c.options?.isLink && c.options?.passParams && c.options?.onClick(row?.id, c.options?.title);
								}}
								fullWidth={false}
								sx={{ height: '38px', ...c.options?.sx }}>
								<Text color={c.options?.textColor} sx={{ fontWeight: 'bold' }}>
									{c.options?.title}
								</Text>
							</Button>
						)}
					</StyledTableCell>
				))}
			</StyledTableRow>
		))}
	</>
);

const Label = ({ status, labelPalette }: { status: string; labelPalette: any }) => (
	<span
		style={{
			color: labelPalette?.[status]?.color || labelPalette?.color,
			backgroundColor: labelPalette?.[status]?.bg || labelPalette?.bg,
			borderRadius: 50,
			padding: '10px',
			fontWeight: 500,
		}}>
		<span style={{ textTransform: 'capitalize' }}>{status}</span>
	</span>
);

export function capitalizeFirstLetter(string: any) {
	return string.charAt(0).toUpperCase() + string.slice(1);
}
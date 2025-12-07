import React, { useEffect, useState } from 'react';
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { Checkbox, Divider, FormControlLabel, Grid, IconButton, InputAdornment, TextField } from '@mui/material';
import AllIcons from '../../allIcons/AllIcons';
import "./filterModal.css"
import { Text } from '@/wrappers';
import TextInput from '@/component/forms/TextInput';

interface filterOptionsProps {
    label: string
    value: any;
}

interface inputFieldDataProps {
    label: string
    name: string;
}

interface filterProps {
    id: number
    title: string
    dataKey: string
    filterType: string
    filterOptions?: filterOptionsProps[]
    inputFieldData?: inputFieldDataProps[]
}

interface FilterModalProps {
    handleClose: () => void;
    open: boolean;
    heading: string;
    appliedFilterOptions: [];
    setAppliedFilterOptions: any;
    filter: filterProps[];
}

interface INewObj {
    [key: string]: any;
}



const style = {
    position: 'absolute' as 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '100%',
    maxWidth: '800px',
    bgcolor: 'background.paper',
    boxShadow: 24,
    borderRadius: 4,
};

function filterObject(params: Record<string, any>): string[] {
    const filteredObj = Object.keys(params).reduce((value, key) => {
        if (params[key]) value[key] = params[key];
        return value;
    }, {} as Record<string, any>);
    return Object.keys(filteredObj);
}

function strToInt(params: string | any[]) {
    var array1 = []
    for (let i = 0; i < params.length; i++) {
        array1[i] = parseInt(params[i])
    }
    return array1
}
function arrayToBooleanObject(arr: number[]): { [key: number]: boolean } {
    if (arr.length > 0) {
        return arr.reduce((acc, val) => {
            acc[val] = true;
            return acc;
          }, {} as { [key: number]: boolean });
    }
    return {}
  }
  

const FilterModal = (props: FilterModalProps) => {
    const { heading, open, handleClose, filter, appliedFilterOptions, setAppliedFilterOptions } = props;
    const [selectedFilterOptions, setSelectedFilterOptions] = useState<any>()
    const [activeFilter, setActiveFilter] = useState<number>(0)
    const handleActiveFilter = (id: number) => {
        setActiveFilter(id)
    }
    const handleChange = (event: any, filterData: filterProps) => {
        const dataKey = filterData.dataKey
        const filterType = filterData.filterType
        if (filterType === 'checkbox') {
            setSelectedFilterOptions((prevOptions: any) => {
                const currentFilterOptions = prevOptions[dataKey];
                const updatedFilterOptions = { ...currentFilterOptions, [event.target.name]: event.target.checked };
                return { ...prevOptions, [dataKey]: updatedFilterOptions };
            });
        } else if (filterType === 'range') {
            setSelectedFilterOptions((prevOptions: any) => {
                const currentFilterOptions = prevOptions[dataKey];
                const updatedFilterOptions = { ...currentFilterOptions, [event.target.name]: event.target.value };
                return { ...prevOptions, [dataKey]: updatedFilterOptions };
            });
        }
    }
    useEffect(() => {
        if (open) {
            console.log('hit')

            var newObj: INewObj = {}
            for (const key in appliedFilterOptions) {
                const filterDataaa = filter.find((item) => item.dataKey === key)
                if (filterDataaa?.filterType === 'checkbox') {
                    newObj[key] = arrayToBooleanObject(appliedFilterOptions[key])
                } else if (filterDataaa?.filterType === 'range') {
                    newObj[key] = appliedFilterOptions[key]
                }
            }
            console.log(newObj)
            setSelectedFilterOptions(newObj)
        }
    }, [open])

    const handleSubmit = () => {
        // console.log(filterObject(selectedFilterOptions['session']))
        var newObj: INewObj = {}
        for (const key in selectedFilterOptions) {
            const filterDataaa = filter.find((item) => item.dataKey === key)
            if (filterDataaa?.filterType === 'checkbox') {
                newObj[key] = strToInt(filterObject(selectedFilterOptions[key]))
            } else if (filterDataaa?.filterType === 'range') {
                newObj[key] = selectedFilterOptions[key]
            }
        }
        console.log(newObj)
        setAppliedFilterOptions(newObj)
        handleClose()

    }
    const handleClearAll = () => {
        const outputObject = Object.fromEntries(filter.map(item => [item.dataKey, []]));
        setSelectedFilterOptions(outputObject)
        // handleClose()
    }
    return (
        <Modal
            aria-labelledby="transition-modal-title"
            aria-describedby="transition-modal-description"
            open={open}
            onClose={handleClose}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
                backdrop: {
                    timeout: 500,
                },
            }}
        >
            <Fade in={open}>
                <Box sx={style}>
                    <Grid container padding={2} justifyContent='space-between' alignItems='center'>
                        <Grid item><Typography variant='h5' color='primary'>{heading}</Typography></Grid>
                        <Grid item>
                            <IconButton onClick={handleClose}>
                                <AllIcons iconName='close' />
                            </IconButton>
                        </Grid>
                    </Grid>
                    <Divider className='divider' />
                    <Grid container>
                        <Grid item xs={4}>
                            <Grid container className='filterContainerLeft'>
                                {filter.map(({ id, title }: filterProps) => {
                                    return (
                                        <Grid key={id} item xs={12} sm={12} md={12} onClick={() => handleActiveFilter(id)} className={activeFilter === id ? 'activeFilter' : 'inactiveFilter'}>{title}</Grid>
                                    )
                                })}
                            </Grid>
                        </Grid>
                        <Grid item xs={8} padding={2}>
                            <Grid container spacing={2} alignContent='flex-start' style={{height: '450px', overflow: 'scroll', backgroundColor: 'white' }}>
                                <Grid item xs={12} sm={12} md={12} >
                                    <Typography variant='h5'>{filter[activeFilter].title}</Typography>
                                </Grid>
                                {filter[activeFilter].filterType === "checkbox" ?
                                    filter[activeFilter].filterOptions?.map((option, index) => {
                                        return (
                                            <Grid key={index} item xs={6}>
                                                <FormControlLabel
                                                    control={
                                                        <Checkbox checked={selectedFilterOptions ? selectedFilterOptions[filter[activeFilter].dataKey][option.value] ? selectedFilterOptions[filter[activeFilter].dataKey][option.value] : false : false} style={{ color: 'rgba(0,0,0,0.6)' }} onChange={(e) => handleChange(e, filter[activeFilter])} name={option.value} />
                                                    }
                                                    label={option.label}
                                                />
                                            </Grid>
                                        )
                                    })
                                    : filter[activeFilter].filterType === "range" ?
                                        filter[activeFilter].inputFieldData?.map((field, index) => {
                                            return (
                                                <Grid key={index} item xs={12} sm={6} md={6}>
                                                    <Text variant="caption" className='formLabel' sx={{ float: 'left', mb: '8px' }}>{field.label}</Text>
                                                    <TextInput type='number' value={selectedFilterOptions[filter[activeFilter].dataKey][field.name]} onChange={(e) => handleChange(e, filter[activeFilter])} name={field.name} />
                                                </Grid>
                                            )
                                        })

                                        : null
                                }
                            </Grid>
                        </Grid>
                    </Grid>
                    <Divider />
                    <Grid container alignItems='center' spacing={2} justifyContent='flex-end' style={{ padding: '24px' }}>
                        <Grid item>
                            <Button onClick={handleClearAll} >Clear All</Button>
                        </Grid>
                        <Grid item>
                            <Button onClick={handleSubmit} >Apply</Button>
                        </Grid>
                    </Grid>
                </Box>
            </Fade>
        </Modal>
    )
}

export default FilterModal

{/* <FilterModal open={open} heading="Filter" filter={filter} handleClose={handleClose} appliedFilterOptions={appliedFilterOptions} setAppliedFilterOptions={setAppliedFilterOptions}/> */}

// const filter = [
//     {   
//         id:0,
//         title:'Session',
//         dataKey:'session',
//         filterType:'checkbox',
//         isSearchEnabled:true,
//         filterOptions:[{value:0, label:'label'},{value:1, label:'label1'},{value:2, label:'label2'}],
//     },
//     {   
//         id:1,
//         title:'Category',
//         dataKey:'category',
//         filterType:'checkbox',
//         isSearchEnabled:true,
//         filterOptions:[{value:0, label:'label'},{value:1, label:'label1'},{value:2, label:'label2'}],
//     },
//     {
//         id:2,
//         title:'Amount',
//         dataKey:'amount',
//         filterType:'range',
//         isSearchEnabled:false,
//         inputFieldData:[{label:'Min Amount', name:'min'}, {label:'Max Amount', name:'max'}]
//     },
//     {
//         id:3,
//         title:'Duration',
//         dataKey:'duration',
//         filterType:'range',
//         isSearchEnabled:false,
//         inputFieldData:[{label:'Min Duration', name:'min'}, {label:'Max Duration', name:'max'}]
//     },
//     {
//         id:4,
//         title:'Status',
//         dataKey:'status',
//         filterType:'checkbox',
//         isSearchEnabled:true,
//         filterOptions:[{value:0, label:'active'},{value:1, label:'inactive'}],
//     }
// ]
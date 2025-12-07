import React, { useEffect, useState } from 'react'
import WarningModal from '../../WarningModal'
import { Accordion, AccordionDetails, AccordionSummary, Button, Checkbox, Grid, Radio, Typography } from '@mui/material';
import AllIcons from '../../allIcons/AllIcons';
import RadioGroupController from '../../forms/controlled/RadioGroupController';
import { useFieldArray, useForm } from 'react-hook-form';
import TimePickerController from '../../forms/controlled/TimePickerController';
import { class_scheduleType, class_schedule_form_Type, daysArray, scheduleDataToScheduleForm, schedule_hasValue, timeToHHmm } from './constantsFunctions';
import { toast } from 'react-toastify';
import dayjs from 'dayjs';
import DatePickerController from '@/component/forms/controlled/DatePickerController';

const CustomTimeComponent = ({ indexofDay, control, classDuration, watch, prevClassSchedule }: { indexofDay: number, control: any, classDuration: number, watch: any, prevClassSchedule: any }) => {

    const { fields, append, remove } = useFieldArray({
        control,
        name: `class_schedule[${indexofDay}].timing`
    });
    const addTimePicker = () => {
        append({
            startDate: '',
            endDate: '',
            from_time: '',
            to_time: ''
        })
    };
    if (fields.length < 1) {
        addTimePicker()
    }
    // @ts-ignore
    var to_TimeViewFn = (index: number) => watch(`class_schedule[${indexofDay}].timing[${index}].from_time`) && dayjs(watch(`class_schedule[${indexofDay}].timing[${index}].from_time`)).add(classDuration, 'minute')

    return (
        <Grid container direction="row" justifyContent="center" alignItems="center" spacing={2}>
            {fields.map((timeslot: any, slotIndex: number) => (
                <Grid item xs={12} sm={12} md={12} key={timeslot.id}>
                    <Grid container direction="row" justifyContent="start" alignItems="center" spacing={2} >
                        {slotIndex !== 0 && <div style={{ height: '1px', backgroundColor: '#0000002e', margin: '18px 0 0  1rem', width: '100%' }}></div>}
                        <Grid item xs={12} sm={12} md={5}>
                            <DatePickerController
                                name={`class_schedule[${indexofDay}].timing[${slotIndex}].startDate`}
                                control={control}
                            // label="Start Date"
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={5}>
                            <DatePickerController
                                name={`class_schedule[${indexofDay}].timing[${slotIndex}].endDate`}
                                control={control}
                            // label="End date"
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={2}>
                            {slotIndex !== 0 && (
                                <Button onClick={() => remove(slotIndex)}>
                                    <AllIcons iconName={'delete'} strokeColor={'#FF0000'} />
                                </Button>
                            )}
                        </Grid>
                        <Grid item xs={12} sm={12} md={5}>
                            <TimePickerController
                                control={control}
                                name={`class_schedule[${indexofDay}].timing[${slotIndex}].from_time`}
                                placeholder="Start Time"
                            />
                        </Grid>
                        <Grid item xs={12} sm={12} md={5}>
                            <TimePickerController
                                control={control}
                                disabled
                                value={to_TimeViewFn(slotIndex)}
                                name={`class_schedule[${indexofDay}].timing[${slotIndex}].to_time`}
                                placeholder="End Time"
                            />
                        </Grid>
                    </Grid>
                </Grid>
            ))}
            <Grid item xs={12} sm={12} md={12}>
                <Button onClick={addTimePicker}><AllIcons iconName={'plus'} strokeColor={'#545F71'} /> Add More Time</Button>
            </Grid>
        </Grid>
    )
}

interface propsType {
    openWarningModal: boolean,
    toggleWarningModal: () => void
    classDuration: number
    handleSchedule: (value: any) => void,
    prevClassSchedule: any
}
interface ClassDayTimeFormType {
    selectedDayType: number
    times?: {
        from_time: string,
        to_time: string,
        id?: number
    }[]
    class_schedule?: class_schedule_form_Type[]
}


const ClassDayTimeModal = (props: propsType) => {

    const { openWarningModal, toggleWarningModal, classDuration, handleSchedule, prevClassSchedule } = props;
    const [checkedValues, setCheckedValues] = useState<Array<number>>([])

    const handleCheckboxChange = (value: number, checked: boolean) => {
        if (checked) {
            setCheckedValues((prev) => [...prev, value]);
        } else {
            setCheckedValues((prev) => prev.filter((item) => item !== value));
        }
    };

    const isChecked = (value: number) => {
        const output = checkedValues?.find((item) => item === value)
        return !!output
    }
    const { control, handleSubmit, formState, reset, watch, setValue } = useForm<ClassDayTimeFormType>({
        defaultValues: {
            selectedDayType: 1,
        }
    });

    useEffect(() => {
        if (openWarningModal && prevClassSchedule) {
            const data = scheduleDataToScheduleForm(prevClassSchedule)
            setCheckedValues(prevClassSchedule?.map((item: class_scheduleType) => item.day))
            reset(data)
        }
    }, [openWarningModal, prevClassSchedule, reset])

    const { fields, append, remove } = useFieldArray({
        control,
        name: 'times'
    });

    const addTime = () => {
        append({
            from_time: '',
            to_time: ''
        })
    };
    if (fields.length < 1) {
        addTime()
    }

    const selectedDayType = watch('selectedDayType')

    const selectTypeOptions = [
        // { id: 1, label: 'All Days', value: 0 },
        { id: 2, label: 'Custom Days & Time', value: 1 }
    ]

    const handleSession = (data: any) => {
        var timeArray

        if (selectedDayType == 0) {
            if (data.times.filter((item: any) => item.from_time === "").length > 0) {
                toast.error("Start Time cannot me empty.")
                return
            }
            if (data.times.filter((item: any) => item.startDate === "").length > 0) {
                toast.error("Start Date cannot me empty.")
                return
            }
            timeArray = daysArray.map((item: any) => ({
                day: item.value,
                timing: data.times.map((time: any) => ({
                    ...time,
                    // to_time: dayjs(time.from_time).add(classDuration, 'minute')
                }))
            }))
        } else {
            timeArray = checkedValues?.map((item) => ({
                day: item,
                timing: data.class_schedule[item - 1].timing.map((time: any) => ({
                    ...time,
                    // to_time: dayjs(time.from_time).add(classDuration, 'minute')
                }))
            }))
        }
        if (schedule_hasValue(timeArray)) {
            handleSchedule(timeArray)
        } else {
            toast.error("Please Enter Class Timings.")
        }
    }
    // @ts-ignore
    var to_TimeViewFn = (index: number) => watch(`times[${index}].from_time`) && dayjs(watch(`times[${index}].from_time`))?.add(classDuration, 'minute')

    return (
        <WarningModal
            open={openWarningModal}
            handleOnClose={toggleWarningModal}
        >
            <Grid
                container
                direction="row"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
            >
                <Grid item>
                    <Typography variant="h4" id="modal-modal-title">
                        Set Day & Time
                    </Typography>
                </Grid>
                <Grid item>
                    <Button onClick={() => toggleWarningModal()}><AllIcons iconName={'close'} /></Button>
                </Grid>
            </Grid>
            <form
                onSubmit={handleSubmit(handleSession)}
            >
                <Grid
                    container
                    direction="row"
                    justifyContent="flex-start"
                    alignItems="center"
                    spacing={1}
                >
                    <Grid item xs={12} sm={12} md={12}>
                        <RadioGroupController name="selectedDayType" errors={formState.errors} options={selectTypeOptions} control={control} label={''} />
                    </Grid>
                    <Grid item xs={12} sm={12} md={12}>
                        <Grid
                            container
                            direction="row"
                            // justifyContent="center"
                            // alignItems="center"
                            spacing={1}
                        >
                            <Grid item xs={12} sm={12} md={12}>
                                <Typography variant="subtitle2" >Class Time</Typography>
                            </Grid>
                            <Grid item xs={12} sm={12} md={12}>
                                {selectedDayType == 0 ?
                                    <Grid container>
                                        <Grid item xs={12} sm={12} md={12}>
                                            {fields.map((timePicker, index) => (
                                                <Grid container key={timePicker.id} spacing={1}>
                                                    <Grid item xs={12} sm={12} md={5}>
                                                        <TimePickerController control={control} name={`times[${index}].from_time`} placeholder="Start Time" errors={formState.errors} />
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={5}>
                                                        <TimePickerController disabled value={to_TimeViewFn(index)} control={control} name={`times[${index}].to_time`} placeholder="End Time" errors={formState.errors} />
                                                    </Grid>
                                                    <Grid item xs={12} sm={12} md={2}>
                                                        {index > 0 &&
                                                            <Button onClick={() => remove(index)}><AllIcons iconName={'delete'} strokeColor={'#FF0000'} /></Button>
                                                        }
                                                    </Grid>
                                                </Grid>
                                            ))}
                                        </Grid>
                                        <Grid item xs={12} sm={12} md={12}>
                                            <Button onClick={addTime}><AllIcons iconName={'plus'} strokeColor={'#545F71'} /> Add More Time</Button>
                                        </Grid>
                                    </Grid>
                                    :
                                    <Grid item xs={12} sm={12} md={12}>
                                        <Grid container style={{ maxHeight: '40Vh', overflowY: 'scroll' }}>
                                            {daysArray.map((timePicker: any, index: number) => (
                                                <Grid item xs={12} sm={12} md={12} key={index}>
                                                    <Accordion
                                                        expanded={isChecked(timePicker?.value)}
                                                        elevation={0}
                                                    >
                                                        <AccordionSummary
                                                            aria-controls="panel1a-content"
                                                            id="panel1a-header"
                                                        >
                                                            <Grid item xs={12} sm={12} md={12}>
                                                                <Checkbox checked={isChecked(timePicker?.value)} onChange={(e) => handleCheckboxChange(timePicker?.value, e.target.checked)} /> {timePicker.label}
                                                            </Grid>
                                                        </AccordionSummary>
                                                        <AccordionDetails>
                                                            <CustomTimeComponent indexofDay={index} control={control} classDuration={classDuration} prevClassSchedule={prevClassSchedule} watch={watch} />
                                                        </AccordionDetails>
                                                    </Accordion>
                                                </Grid>
                                            ))
                                            }
                                        </Grid >
                                    </Grid>
                                }
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid item xs={12} sm={12} md={12}>
                        <Button variant="contained" fullWidth className="primaryButton" type='submit'>
                            {"Save"}
                        </Button>
                    </Grid>
                </Grid>
            </form>
        </WarningModal>
    )
}

export default ClassDayTimeModal
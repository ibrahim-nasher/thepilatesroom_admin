import dayjs from "dayjs"

export interface class_schedule_form_Type {
    timing: {
        from_time: string,
        to_time: string,
        id?: number
    }[]
}
export interface class_scheduleType {
    day: number,
    timing: {
        from_time: string,
        to_time: string,
        id?: number
        startDate?: any,
        endDate?: any
    }[]
}

export const daysArray = [
    { id: 1, label: 'Sunday', value: 1, shortLabel: 'Sun' },
    { id: 2, label: 'Monday', value: 2, shortLabel: 'Mon' },
    { id: 3, label: 'Tuesday', value: 3, shortLabel: 'Tue' },
    { id: 4, label: 'Wednesday', value: 4, shortLabel: 'Wed' },
    { id: 5, label: 'Thursday', value: 5, shortLabel: 'Th' },
    { id: 6, label: 'Friday', value: 6, shortLabel: 'Fri' },
    { id: 7, label: 'Saturday', value: 7, shortLabel: 'Sat' },
]



export const isAllDay = (oldArr: class_scheduleType[]) => {
    const arr = oldArr && arrayTimeToHHmm(oldArr)
    const firstTiming = arr[0]?.timing;
    if (arr.length !== 7) {
        return false
    }
    for (let i = 1; i < arr?.length; i++) {
        const timingArray = arr[i]?.timing;
        if (timingArray.length !== firstTiming.length) {
            return false
        }
        for (let j = 0; j < timingArray.length; j++) {
            if (timingArray[j].from_time !== firstTiming[j].from_time || timingArray[j].to_time !== firstTiming[j].to_time) {
                return false;
            }
        }
    }
    return true;
}

export const schedule_hasValue = (arr: class_scheduleType[] | undefined) => {
    if (arr) {
        if (arr.length < 1) {
            return false
        }
        for (let i = 0; i < arr.length; i++) {
            const currentTiming = arr[i]?.timing[0];
            if (currentTiming.from_time == "" || currentTiming.from_time === undefined) {
                return false;
            }
        }
        return true;
    }
    return false
}

export const timeToHHmm = (dateTimeString: string) => dayjs(dateTimeString).format('HH:mm')
export const HHmmTotime = (dateTimeString: string) => dayjs(dateTimeString, 'HH:mm');
export const dateToString = (date: string) => dayjs(date).format('DD-MM-YYYY');
export const stringToDate = (dateString: string) => dayjs(dateString);
export const HHmmTohhmmA = (dateTimeString: string) => {
    const [hourString, minute] = dateTimeString.split(":");
    const hour = +hourString % 24;
    return ((hour % 12) === 0 ? 12 : hour % 12).toString().padStart(2, '0') + ":" + minute + (hour < 12 ? " AM" : " PM");
}

export const arrayTimeToHHmm = (arr: class_scheduleType[]) => {
    return arr.map((item: class_scheduleType) => ({
        ...item,
        timing: item.timing.map((schedule: { from_time: string; to_time: string; }) => ({
            ...schedule,
            from_time: timeToHHmm(schedule?.from_time),
            to_time: timeToHHmm(schedule?.to_time)
        }))
    }))
}

export const arrayHHmmTotime = (arr: class_scheduleType[] | undefined) => {
    return arr && arr.map((item: class_scheduleType) => ({
        ...item,
        timing: item.timing.map((schedule: { from_time: string; to_time: string; startDate?: any; endDate?: any }) => ({
            ...schedule,
            from_time: HHmmTotime(schedule?.from_time),
            to_time: HHmmTotime(schedule?.to_time),
            startDate: schedule?.startDate ? dayjs(schedule?.startDate) : undefined,
            endDate: schedule?.endDate ? dayjs(schedule?.endDate) : undefined
        }))
    }))
}

export const scheduleDataToScheduleForm = (arr: class_scheduleType[]) => {
    var output;
    if (isAllDay(arr)) {
        output = {
            selectedDayType: 0,
            times: arr[0]?.timing,
            class_schedule: daysArray.map((item) => ({ timing: arr[0]?.timing }))
        };
    } else if (schedule_hasValue(arr)) {
        output = {
            selectedDayType: 1,
            class_schedule: daysArray.map((item) => arr.findIndex((ind) => ind.day === item.value) < 0 ? { timing: [] } : { timing: arr[arr.findIndex((ind) => ind.day === item.value)].timing })
        }
    } else {
        output = {
            selectedDayType: 0,
        }
    }
    return output
}

export const phoneNumberToForm = (code: string, number: string) => {
    // console.log(code.slice(1)+number)
    return ({
        value: code.slice(1) + number,
        phone_country_code: {
            // "id": "SA",
            // "name": "SA 966",
            dial_code: code.slice(1)
        },
        phone_number: number
    })
}
export const formtoCodeNumber = (input: any) => {
    return ({
        country_code: '+' + input.phone_country_code.dial_code,
        phone_number: input.phone_number
    })
}

// {
// "value": "9661212312121",
// "phone_country_code": {
//     "id": "SA",
//     "name": "SA 966",
//     "dial_code": "966"
// },
// "phone_number": "1212312121"
// }
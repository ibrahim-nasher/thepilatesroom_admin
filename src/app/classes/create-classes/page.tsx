



"use client";
import ClassDayTimeModal from "@/component/classes/create/ClassDayTimeModal";
import { arrayHHmmTotime, arrayTimeToHHmm, class_scheduleType, daysArray, schedule_hasValue } from "@/component/classes/create/constantsFunctions";
import AutocompleteController from "@/component/forms/controlled/AutocompleteController";
import TextInputController from "@/component/forms/controlled/TextInputController";
import { CATEGORY_LIST, CLASS_BY_ID, GET_PACKAGE_SESSION_OPTIONS, INSTRUCTOR_LIST } from "@/constants/QueryKeys";
import { http } from "@/utils/http";
import { Text } from "@/wrappers";
import { yupResolver } from "@hookform/resolvers/yup";

import { Button, Card, Grid, Typography } from "@mui/material";
import dayjs from "dayjs";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import * as yup from "yup";

interface CreateClassesFormInput {
  class_name: string,
  class_name_ar?: string | null,
  duration: number,
  seat_capacity: number,
  description: string,
  description_ar?: string | null,
  instructor_id: number,
  category_id: number
  session_id: number;
  class_schedule: any[]
}
const schema = yup.object().shape({
  class_name: yup.string().required("Class Name is required."),
  class_name_ar: yup.string().nullable(),
  description_ar: yup.string().nullable(),
  duration: yup
    .number()
    .positive("Class duration must be a positive number")
    .integer("Class duration must be a whole number")
    .required("Class Duration is required")
    .min(1, "Class duration must be greater than 0")
    .test('maxDigits', 'Duration cannot exceed 3 digits', value => {
      if (!value) return true;
      return value.toString().length <= 3;
    }),
  description: yup.string().required("Description is required."),
  seat_capacity: yup
    .number()
    .positive("Seat Capacity must be a positive number")
    .integer("Seat Capacity must be a whole number")
    .required("Seat Capacity is required")
    .min(1, "Seat Capacity must be greater than 0")
    .test('maxDigits', 'Seat Capacity cannot exceed 3 digits', value => {
      if (!value) return true;
      return value.toString().length <= 3;
    }),
  // .max(3, "Seat Capacity must be greater than 0"),
  instructor_id: yup.number().required("Instructor is required."),
  category_id: yup.number().required("Category is required."),
  session_id: yup.number().required("Session is required."),
  class_schedule: yup.array().required("Class Day & Time is required")
});



const CreateClasses: React.FC = () => {
  const { classId } = useParams();
  const router = useRouter();
  const [categoryData, setCategoryData] = useState([]);
  const [sessionOptions, setSessionOptions] = useState([])
  const [instructorData, setInstructorData] = useState([]);
  const [openWarningModal, setOpenWarningModal] = useState<boolean>(false);


  const toggleWarningModal = () => {
    setOpenWarningModal(!openWarningModal);
  };

  const getCategoryList = useQuery(
    CATEGORY_LIST,
    () =>
      http
        .get(`/v1/category?page=1&limit=100`)
        .then((response: any) => {
          // setCategoryData(response.data.categories);
          setCategoryData(response?.data?.categories.map(({ id, category_name }: { id: number, category_name: string }) => ({
            id,
            label: category_name,
            value: category_name,
          })));
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: true,
    }
  );

  const getInstructorList = useQuery(
    INSTRUCTOR_LIST,
    () =>
      http
        .get(`/v1/admin/instructorList`)
        .then((response: any) => {
          // setCategoryData(response.data.categories);
          setInstructorData(response?.data?.instructorList.map(({ id, full_name }: { id: number, full_name: string }) => ({
            id,
            label: full_name,
            value: full_name,
          })));

        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: true,
    }
  );
  const session_list = useQuery(GET_PACKAGE_SESSION_OPTIONS, () =>
    http.get("/v1/package/getPackageSession").then((response) => {
      setSessionOptions(response?.data?.packageSession.map(({ id, package_session }: { id: number, package_session: string }) => ({
        id,
        label: package_session,
        value: package_session,
      })));
    }),
    {
      enabled: true, // Set to true to fetch data on component load
    }
  );

  const { control, handleSubmit, formState, reset, setValue, watch, clearErrors } = useForm<CreateClassesFormInput>({
    resolver: yupResolver(schema),
  });

  const handleSchedule = (value: class_scheduleType[]) => {
    setValue('class_schedule', value);
    clearErrors("class_schedule");
    toggleWarningModal();
  }

  const getClassById = useQuery(
    CLASS_BY_ID,
    () =>
      http
        .get(`/v1/classes/${classId}`)
        .then((response: any) => {
          const classDetails = response.data.classDetail;
          reset({
            class_name: classDetails?.class_name,
            class_name_ar: classDetails?.class_name_ar,
            category_id: classDetails?.category_id,
            session_id: classDetails?.package_session.id,
            duration: Number(classDetails?.duration),
            class_schedule: classDetails.class_schedule.length > 0 ? arrayHHmmTotime(classDetails.class_schedule) : undefined,
            seat_capacity: Number(classDetails?.seat_capacity),
            instructor_id: classDetails?.instructor_id,
            description: classDetails?.description,
            description_ar: classDetails?.description_ar
          })
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: classId ? true : false,
    }
  );

  const classDuration = watch('duration')

  const handleScheduleModalOpen = () => {
    if (classDuration) {
      toggleWarningModal()
    } else {
      toast.error('Please Enter Duration')
    }
  }

  const handleCreate = (payload: any) => {
    http.post("/v1/classes/add", payload).then((response) => {
      toast.success("Class added successfully");
      router.push("/classes");
    })
      .catch((response) => {
        console.log("error : ", response.response.data.error);
        response?.response?.data?.message ? toast.error(response?.response?.data?.message) : toast.error('Please try later.');
      }),
    {
      enabled: true,
    };
  }

  const handleUpdate = (payload: any) => {
    http.patch(`/v1/classes/edit/${classId}`, payload).then((response) => {
      toast.success("Class Updated successfully");
      router.push(`/classes/classes-details/${classId}`);
    })
      .catch((response) => {
        console.log("error : ", response.response.data.error);
        response?.response?.data?.message ? toast.error(response?.response?.data?.message) : toast.error('Please try later.');
      }),
    {
      enabled: true,
    };
  }
  const handleSubmitForm = (data: any) => {
    const classSchedule = data.class_schedule.map((days: any) => ({
      ...days,
      timing: days.timing.map((time: any) => ({
        ...time,
        to_time: dayjs(time.from_time).add(classDuration, 'minute'),
        startDate: dayjs(time.startDate).format('YYYY-MM-DD'),
        endDate: dayjs(time.endDate).format('YYYY-MM-DD'),
      }))
    }))
    const payload = {
      ...data,
      class_schedule: arrayTimeToHHmm(classSchedule),
    };
    // console.log(payload)
    // return
    if (classId) {
      handleUpdate(payload)
    }
    else {
      handleCreate(payload)
    }
  }

  return (
    <Grid container>
      <Grid item xs={12} sm={12} md={12}>
        <Typography variant="h4" color="primary">{classId ? "Update Class Details" : "Create New Classes"}</Typography>
      </Grid>
      <Grid item xs={12} sm={12} md={12}>
        <form
          onSubmit={handleSubmit(handleSubmitForm)}
        >
          <Grid container>
            <Grid item xs={12} sm={8} md={6}>
              <div className="inputFieldDiv">
                <TextInputController
                  name="class_name"
                  control={control}
                  errors={formState.errors}
                  label={"Classes Name"}
                  placeholder="Enter Name"
                />
              </div>
              <div className="inputFieldDiv">
                <TextInputController
                  name="class_name_ar"
                  control={control}
                  errors={formState.errors}
                  label={"Classes Name (Arabic)"}
                  placeholder="Enter Name in arabic"
                />
              </div>
              <div className="inputFieldDiv">
                <AutocompleteController name={"category_id"} placeholder="Select Category" label={"Select Category"} options={categoryData} control={control} errors={formState.errors} />
              </div>
              <div className="inputFieldDiv">
                <AutocompleteController errors={formState.errors} name={"session_id"} placeholder="Select Session" label={"Select Session"} options={sessionOptions} control={control} />
              </div>
              <TextInputController
                name="duration"
                control={control}
                errors={formState.errors}
                label={"Class Duration (Mins)"}
                placeholder="Enter Duration in mins"
              />
              <div className="inputFieldDiv">
                <Typography variant="subtitle2">Class Day & Time</Typography>
              </div>
              {
                watch('class_schedule') && schedule_hasValue(watch('class_schedule')) ?
                  <Card elevation={0} className="upcomingClasesCard">
                    <Grid
                      container
                      direction="column"
                      justifyContent="space-between"
                      alignItems="center"
                      gap={3}
                    >
                      <Grid
                        container
                        justifyContent="space-between"
                        alignItems="center"
                        spacing={5}
                      >
                        <Grid item>
                          <Typography variant="subtitle1">Date & Time</Typography>
                        </Grid>
                        <Grid item>
                          <Button><Typography variant="body1" onClick={() => toggleWarningModal()}>Change</Typography></Button>
                        </Grid>
                      </Grid>
                      <Grid
                        container
                        direction="row"
                        justifyContent="flex-start"
                        alignItems="center"
                      >
                        <Grid item xs={12} sm={12} md={12}>
                          <Typography variant="subtitle2">Selected Days & Time</Typography>
                        </Grid>
                        <Grid item xs={12} sm={12} md={12}>
                          <Typography variant="h6">{watch('class_schedule')?.map((items, index) => `${daysArray[items.day - 1].shortLabel} `)}</Typography>
                        </Grid>
                      </Grid>
                    </Grid>
                  </Card>
                  :
                  <Card elevation={0} className="classScheduleButton" onClick={handleScheduleModalOpen}>
                    <Grid
                      container
                      justifyContent="space-between"
                      alignItems="center"
                      spacing={5}
                    >
                      <Grid item>
                        <Typography variant="subtitle1">Select Day & Time</Typography>
                      </Grid>
                    </Grid>
                  </Card>
              }
              {formState.errors && formState.errors['class_schedule'] && <Text color="error">{`${formState.errors['class_schedule']?.message}`}</Text>}
              <div className="inputFieldDiv">
                <TextInputController
                  name="seat_capacity"
                  control={control}
                  errors={formState.errors}
                  label={"Seats Capacity"}
                  placeholder="Enter Seats"
                />
              </div>
              <div className="inputFieldDiv">
                <AutocompleteController name={"instructor_id"} placeholder="Select Instructor" label={"Select Instructor"} options={instructorData} control={control} errors={formState.errors} />
              </div>
              <div className="inputFieldDiv">
                <TextInputController
                  name="description"
                  multiline
                  rows={4}
                  control={control}
                  label={"Description"}
                  errors={formState.errors}
                  placeholder="Write a description"
                />
              </div>
              <div className="inputFieldDiv">
                <TextInputController
                  name="description_ar"
                  multiline
                  rows={4}
                  control={control}
                  label={"Description (Arabic)"}
                  errors={formState.errors}
                  placeholder="Write a description in arabic"
                />
              </div>
              <Button variant="contained" type="submit" className="primaryButton" fullWidth>
                {classId ? "Update" : "Save"}
              </Button>
            </Grid>
          </Grid>
        </form>
      </Grid>
      <ClassDayTimeModal openWarningModal={openWarningModal} toggleWarningModal={toggleWarningModal} classDuration={classDuration} prevClassSchedule={watch('class_schedule')} handleSchedule={handleSchedule} />
    </Grid>
  )
}

export default CreateClasses;
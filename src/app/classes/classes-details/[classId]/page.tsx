"use client";


import { http } from "@/utils/http";
import { Box, Button, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { CLASS_BY_ID } from "@/constants/QueryKeys";
import { useQuery } from "react-query";
import { Loading } from "@/wrappers";
import OopsPage from "@/component/Oops";
import defaultPic from "../../../../assets/users/default.svg"
import WarningModal, { ButtonActionProps } from "@/component/Modal/WarningModal/WarningModal";
import { HHmmTohhmmA, daysArray } from "@/component/classes/create/constantsFunctions";
import dayjs from "dayjs";

const ClassDetails: React.FC = () => {

  const [classesDetails, setClassesDetails] = useState<any>();
  const [doesnotExist, setDoesnotExist] = useState<boolean>(false);
  const [openStatusUpdateModal, setOpenStatusUpdateModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [status, setStatus] = useState<boolean>(false)
  const [errorText, setErrorText] = useState('');

  const router = useRouter();
  const { classId } = useParams();

  const getClassById = useQuery(
    CLASS_BY_ID,
    () =>
      http
        .get(`/v1/classes/${classId}`)
        .then((response: any) => {
          setClassesDetails(response.data.classDetail);
          setStatus(response.data.classDetail.status === 'active' ? true : false)
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          if (
            response.response.data.error === "Failed to fetch getClassById"
          ) {
            setDoesnotExist(true);
          }
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: true, // Set to true to fetch data on component load
    }
  );

  if (getClassById.isFetching) {
    return <Loading />;
  }

  if (getClassById.isFetched && doesnotExist) {
    return <OopsPage />
  }

  const enrolledUsers = [
    {
      profile: defaultPic,
      name: 'Himanshu Sonkar'
    },
    {
      profile: defaultPic,
      name: 'Himanshu Sonkar'
    },
    {
      profile: defaultPic,
      name: 'Himanshu Sonkar'
    },
    {
      profile: defaultPic,
      name: 'Himanshu Sonkar'
    },
    {
      profile: defaultPic,
      name: 'Himanshu Sonkar'
    },
    {
      profile: defaultPic,
      name: 'Himanshu Sonkar'
    },
  ]

  const toggleDeleteModal = () => {
    setOpenDeleteModal(!openDeleteModal)
  }

  const toggleStatusUpdateModal = () => {
    setOpenStatusUpdateModal(!openStatusUpdateModal)
  }

  const handleUpdateClassStatus = () => {
    const updateData = {
      status: classesDetails?.status === 'active' ? "inactive" : "active"
    };
    http
      .patch(`/v1/classes/edit/${classId}`, updateData)
      .then((res) => {
        if (res) {
          toggleStatusUpdateModal()
          toast.success("Status changed successfully.");
          getClassById.refetch()
        }
      })
      .catch((err) => {
        toast.error("error : ", err);
      });
  };

  const handleDeleteClass = () => {
    http
      .delete(`/v1/classes/delete/${classId}`)
      .then((res) => {
        console.log("resp : ", res?.data?.message);

        toast.success("Class deleted successfully!");
        toggleDeleteModal();
        router.push("/classes");
      })
      .catch((error) => {
        console.log("message : ", error?.code);
        if (error?.code == 'ERR_BAD_REQUEST') {
          setErrorText("Booking already available for this class, can`t delete this class")
          setTimeout(() => {
            setOpenDeleteModal(false);
            setErrorText('')
          }, 5000);
        }
        toast.error(error);
      });
  };

  const deleteModalButtonActions: ButtonActionProps[] = [
    {
      buttonLabel: 'Delete',
      varient: "contained",
      color: "secondary",
      onClick: handleDeleteClass,
      responsive: { xs: 12, sm: 6, md: 6 }
    },
    {
      buttonLabel: 'Cancel',
      varient: "contained",
      color: "primary",
      onClick: toggleDeleteModal,
      responsive: { xs: 12, sm: 6, md: 6 }
    }
  ]

  const statusChangeModalButtonActions: ButtonActionProps[] = [
    {
      buttonLabel: classesDetails.status === 'active' ? "Deactivate" : "Activate",
      varient: "contained",
      color: classesDetails.status === 'active' ? "secondary" : "primary",
      onClick: handleUpdateClassStatus,
      responsive: { xs: 12, sm: 6, md: 6 }
    },
    {
      buttonLabel: 'Cancel',
      varient: "outlined",
      color: "primary",
      onClick: toggleStatusUpdateModal,
      responsive: { xs: 12, sm: 6, md: 6 }
    }
  ]


  return (
    <Box>
      <Grid
        container
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        alignContent="center"
        mb={3}
      >
        <Grid item>
          <Typography variant="h4" color="primary">
            Class details
          </Typography>
        </Grid>
        <Grid item>
          <Button
            variant="outlined"
            color="primary"
            onClick={() => router.push(`/classes/edit-class/${classId}`)}
            sx={{ marginRight: "1rem" }}
          >
            Edit
          </Button>
          &nbsp;
          <Button
            variant="outlined"
            color={status ? "secondary" : "primary"}
            onClick={toggleStatusUpdateModal}
            sx={{ marginRight: "1rem" }}
          >
            {status ? 'Deactivate Class' : "Activate Class"}
          </Button>
          &nbsp;
          <Button
            variant="outlined"
            color="secondary"
            onClick={toggleDeleteModal}
          >
            Delete Class
          </Button>
        </Grid>
      </Grid>

      <Grid container mb={3} >
        <Grid item xs={12} sm={12} md={12}>
          <Typography variant="h5">
            {classesDetails?.class_name} ({classesDetails?.class_name_ar && classesDetails?.class_name_ar})
          </Typography>
        </Grid>
        <Grid item xs={12} sm={12} md={12}>
          <Typography variant="body1">
            {classesDetails?.description}
          </Typography>
          <Typography variant="caption">
            {classesDetails?.description_ar && classesDetails?.description_ar}
          </Typography>
        </Grid>
      </Grid>

      <Grid container alignContent="center" className="customBackground">
        <Grid item xs={12} sm={6} md={7}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={12} md={6}>
              <Grid container direction="column" >
                <Grid item>
                  <Typography variant="body1">
                    Class Duration
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6">
                    {classesDetails?.duration + " " + "mins"}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Grid container direction="column" justifyContent="center">
                <Grid item>
                  <Typography variant="body1">
                    Seats Capacity
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6">
                    {classesDetails?.seat_capacity}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Grid container direction="column" >
                <Grid item>
                  <Typography variant="body1">
                    Instructor
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6">
                    {classesDetails?.instructor?.full_name}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} sm={12} md={6}>
              <Grid container direction="column" >
                <Grid item>
                  <Typography variant="body1">
                    Category
                  </Typography>
                </Grid>
                <Grid item>
                  <Typography variant="h6">
                    {classesDetails?.category?.category_name}
                  </Typography>
                </Grid>
              </Grid>
            </Grid>
            {classesDetails?.package_session?.package_session &&
              <Grid item xs={12} sm={12} md={6}>
                <Grid container direction="column" >
                  <Grid item>
                    <Typography variant="body1">
                      Session
                    </Typography>
                  </Grid>
                  <Grid item>
                    <Typography variant="h6">
                      {classesDetails?.package_session?.package_session}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>}
          </Grid>
        </Grid>
        <Grid item xs={12} sm={6} md={5}>
          <Grid container direction="column" justifyContent="center">
            <Grid item xs={12} sm={12} md={12}>
              <Typography variant="body1">
                Class Time
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Grid container>
                {classesDetails.class_schedule.map((days: any, index: number) => {
                  return (
                    <Grid item xs={12} sm={12} md={12} key={index}>
                      <Grid container>
                        <Grid item xs={3}>
                          {daysArray.find((item) => item.value === days.day)?.label}
                        </Grid>
                        <Grid item xs={5}>
                          {days?.timing?.map((time: any, timeIndex: number) => {
                            return (
                              <Typography variant="body1" key={timeIndex}>{dayjs(time?.startDate).format('DD/MM/YYYY')} - {dayjs(time?.endDate).format('DD/MM/YYYY')}</Typography>
                            )
                          })}
                        </Grid>
                        <Grid item xs={4}>
                          {days?.timing?.map((time: any, timeIndex: number) => {
                            return (
                              <Typography variant="body1" key={timeIndex}>{HHmmTohhmmA(time.from_time) + ' - ' + HHmmTohhmmA(time.to_time)} </Typography>
                            )
                          })}
                        </Grid>
                      </Grid>
                    </Grid>
                  )
                })}
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Grid>

      <Grid
        container
        justifyContent="space-between"
        mt={2}
        mb={2}
      >
        <Grid item>
          <Typography variant="h5" color="primary">
            Enrolled Users
          </Typography>
        </Grid>
      </Grid>

      <Grid container direction="row" mb={5}>
        {
          classesDetails?.user_bookings.map((item: any, index: number) => {
            return (
              <Grid item xs={6} sm={6} md={3} key={index}>
                <Grid
                  container
                  direction="row"
                  justifyContent="flex-start"
                  alignContent="center"
                  alignItems="center"
                  spacing={1}
                >
                  <Grid item>
                    <Image
                      src={item?.profile_image ? item?.profile_image : defaultPic}
                      width={50}
                      height={50}
                      style={{ borderRadius: '50%' }}
                      alt="customer"
                    />
                  </Grid>
                  <Grid item>
                    <Typography variant="h6">{item?.full_name ? item?.full_name : '-'}</Typography>
                  </Grid>
                </Grid>
              </Grid>
            )
          })
        }


      </Grid>
      <WarningModal
        open={openDeleteModal}
        handleClose={toggleDeleteModal}
        buttonActions={errorText ? [] : deleteModalButtonActions}
      >
        <Typography variant="subtitle1" id="modal-modal-title" align="center">
          {
            errorText ? errorText :
              <>
                Are you Sure? <br />
                You want to delete this Class!
              </>
          }
        </Typography>
      </WarningModal>
      <WarningModal
        open={openStatusUpdateModal}
        handleClose={toggleStatusUpdateModal}
        buttonActions={statusChangeModalButtonActions}
      >
        <Grid item xs={12} sm={12} md={12}>
          <Typography variant="subtitle1" id="modal-modal-title" align="center">
            Are you Sure? <br />
            You want to {classesDetails.status === 'active' ? "Deactivate" : "Activate"} this Class!
          </Typography>
        </Grid>
      </WarningModal>
    </Box>
  );
};

export default ClassDetails;

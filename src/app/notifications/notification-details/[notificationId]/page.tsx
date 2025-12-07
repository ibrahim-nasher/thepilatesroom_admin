"use client";

import { http } from "@/utils/http";
import { Box,  Grid, Typography } from "@mui/material";
import { useParams, useRouter } from 'next/navigation';
import {  useState } from "react";
import { toast } from "react-toastify";
import { NOTIFICATION_BY_ID } from "@/constants/QueryKeys";
import { useQuery } from "react-query";
import { Loading } from "@/wrappers";
import OopsPage from "@/component/Oops";

const NotificationDetails: React.FC = () => {

  const [openWarningmodal, setOpenWarningModal] = useState(false);
  const [notificationDetails, setNotificationDetails] = useState<any>();
  const [doesnotExist, setDoesnotExist] = useState<boolean>(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false)

  const toggleDeleteModal = () => {
    setOpenDeleteModal(!openDeleteModal)
  }

  const router = useRouter();
  const { notificationId } = useParams();

  const getNotificationById = useQuery(
    NOTIFICATION_BY_ID,
    () =>
      http
        .get(`/v1/category/${notificationId}`)
        .then((response: any) => {
          setNotificationDetails(response.data.notificationData);
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          if (
            response.response.data.error === "Failed to fetch getNotificationById"
          ) {
            setDoesnotExist(true);
          }
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: true, // Set to true to fetch data on component load
    }
  );
  if (getNotificationById.isFetching) {
    return <Loading />;
  }

  if (getNotificationById.isFetched && doesnotExist) {
    return <OopsPage />
  }

  return (
    <Box>
      <Grid
        container
        direction="row"
        justifyContent="space-between"
        alignItems="center"
        alignContent="center"
        mb={5}
      >
        <Grid item>
          <Typography variant="h4" color="primary">
          Notification details
          </Typography>
        </Grid>
      </Grid>
      {getNotificationById.isFetching ? (
        <Loading />
      ) : (
        <Grid container>
          <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
          </Grid>
          <Grid container direction="row">
            <Grid item xs={12} sm={12} md={12}>
              <Typography variant="h5">
                {notificationDetails && notificationDetails?.notification_name}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Typography variant="body1">
                {notificationDetails && notificationDetails?.description}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default NotificationDetails;

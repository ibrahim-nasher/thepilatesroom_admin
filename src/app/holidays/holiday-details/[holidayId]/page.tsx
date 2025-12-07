"use client";


import { http } from "@/utils/http";
import { Box, Button, Grid, Typography } from "@mui/material";
import Image from "next/image";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import dummy1 from "@/assets/login/dummy.png";
import { CATEGORY_BY_ID } from "@/constants/QueryKeys";
import { useQuery } from "react-query";
import { Loading } from "@/wrappers";
import OopsPage from "@/component/Oops";
import WarningModal, { ButtonActionProps } from "@/component/Modal/WarningModal/WarningModal";
import CustomSimplecarousel from "@/component/CustomSimplecarousel";

const CategoryDetails: React.FC = () => {

  const [openWarningmodal, setOpenWarningModal] = useState(false);
  const [categoryDetails, setCategoryDetails] = useState<any>();
  const [doesnotExist, setDoesnotExist] = useState<boolean>(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false)

  const toggleDeleteModal = () => {
    setOpenDeleteModal(!openDeleteModal)
  }

  const router = useRouter();
  const { holidayId } = useParams();

  const getCategoryById = useQuery(
    CATEGORY_BY_ID,
    () =>
      http
        .get(`/v1/category/${holidayId}`)
        .then((response: any) => {
          setCategoryDetails(response.data.categoryData);
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          if (
            response.response.data.error === "Failed to fetch getCategoryById"
          ) {
            setDoesnotExist(true);
          }
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: true, // Set to true to fetch data on component load
    }
  );



  const handleOnClose = () => {
    setOpenWarningModal(false);
  };

  const handleWarningModal = () => {
    setOpenWarningModal(true);
  };

  const handleDeleteCategory = () => {
    http
      .delete(`/v1/category/delete/${holidayId}`)
      .then((res) => {
        toast.success("Category deleted successfully!");
        toggleDeleteModal();
        router.push("/category");
      })
      .catch((error) => {
        toast.error(error);
        toggleDeleteModal();
      });
  };
  if (getCategoryById.isFetching) {
    return <Loading />;
  }

  if (getCategoryById.isFetched && doesnotExist) {
    return <OopsPage />
  }

  const deleteModalButtonActions: ButtonActionProps[] = [
    {
      buttonLabel: 'Delete',
      varient: "contained",
      color: "secondary",
      onClick: handleDeleteCategory,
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
            History details
          </Typography>
        </Grid>
        <Grid item>
          {/* <Button
            variant="outlined"
            color="primary"
            onClick={() => router.push(`/category/edit-category/${holidayId}`)}
            sx={{ marginRight: "1rem" }}
          >
            Edit
          </Button>
          &nbsp; */}
          <Button
            variant="outlined"
            color="secondary"
            // onClick={() => toggleDeleteModal()}
          >
            Delete History
          </Button>
        </Grid>
      </Grid>
      {getCategoryById.isFetching ? (
        <Loading />
      ) : (
        <Grid container>
          {/* <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Grid item xs={12}>
              <CustomSimplecarousel carouselData={categoryDetails.images} />
            </Grid>
          </Grid> */}
          <Grid container direction="row">
            <Grid item xs={12} sm={12} md={12}>
              <Typography variant="h5">
                {categoryDetails && categoryDetails?.category_name}
              </Typography>
            </Grid>
            <Grid item xs={12} sm={12} md={12}>
              <Typography variant="body1">
                {categoryDetails && categoryDetails?.description}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      )}

      {/* <WarningModal
        open={openWarningmodal}
        handleOnClose={handleOnClose}
        handleDeleteCategory={handleDeleteCategory}
      >
       <Grid item xs={12} sm={12} md={12}>
        <Typography variant="subtitle1" id="modal-modal-title" align="center">
         Are you Sure? <br/>
         You want to delete this category!
        </Typography>
        </Grid>
        <Grid item xs={12} sm={12} md={6}>
        <Button onClick={handleDeleteCategory} fullWidth variant="contained" color="secondary" >
            Confirm
        </Button>
        </Grid>
        <Grid item xs={12} sm={12} md={6}>
        <Button onClick={handleOnClose} fullWidth variant="contained" color="primary" >
          Close
        </Button>
        </Grid>
        </WarningModal> */}
      <WarningModal
        open={openDeleteModal}
        handleClose={toggleDeleteModal}
        buttonActions={deleteModalButtonActions}
      >
        <Typography variant="subtitle1" id="modal-modal-title" align="center">
          Are you Sure? <br />
          You want to delete this category!
        </Typography>
      </WarningModal>
    </Box>
  );
};

export default CategoryDetails;

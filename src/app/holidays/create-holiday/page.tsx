"use client";

import TextInputController from "@/component/forms/controlled/TextInputController";
import { CATEGORY_BY_ID, CLASSES_LIST } from "@/constants/QueryKeys";
import { http, http2 } from "@/utils/http";
import { Button, Grid, Typography } from "@mui/material";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import DragDropController from "@/component/forms/controlled/DragAndDropController";
import * as fs from "fs";
import DatePickerController from "@/component/forms/controlled/DatePickerController";
import AutocompleteController from "@/component/forms/controlled/AutocompleteController";
import RadioGroupController from "@/component/forms/controlled/RadioGroupController";

interface CreateUserFormInput {
  title: string;
  startDate : string;
  endDate : string;
  selectedClassType: number;
  classes?: number;
}


const schema = yup.object().shape({
  title: yup.string().required("Category Name is required."),
  startDate: yup.string().required("Start Date is required."),
  endDate: yup.string().required("End Date is required."),
  selectedClassType: yup.number().required("selectedClassType  is required."),
  classes: yup.number().required("Classes  is required."),
});



// const schema = yup.object().shape({
//   category_name: yup.string().required("Category Name is required."),
//   description: yup.string().required("Description is required."),
// });

// const schema = yup.object().shape({
//   category_name: yup.string().required("Category Name is required."),
//   description: yup.string().required("Description is required."),
//   files: yup.array().min(1, "Please upload at least one file"),
// });

const AddHoliday: React.FC = () => {
  const [categoryDetails, setCategoryDetails] = useState();

  const [classesList,setClassesList] = useState([]);

  const { control, handleSubmit, formState, reset, setValue, watch } =
    useForm<CreateUserFormInput>({
      // resolver: yupResolver(schema),
    });

  const router = useRouter();
  const { holidayId } = useParams();

  const getClassesList = useQuery(
    CLASSES_LIST,
    () =>
      http
        .get(`/v1/admin/classList`)
        .then((response: any) => {
          // setCategoryData(response.data.categories);
          setClassesList(response?.data?.classes.map(({ id, class_name }: { id: number, class_name: string }) => ({
            id,
            label: class_name,
            value: id,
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

  const handleAddCategory = (data: CreateUserFormInput) => {
  
  };

  const handleUpdateCategory = (data: CreateUserFormInput) => {
   
  };



  const selectTypeOptions = [
    { id: 1, label: 'All Classes', value: 0 },
    { id: 2, label: 'Select Class', value: 1 }
]

  return (
    <>
      <Grid container justifyContent="center" alignItems="center">
        <Grid item xs={12} sm={12} md={12}>
          <Typography variant="h4" color="primary">{holidayId ? "Update category details" : "Create Holiday"}</Typography>
        </Grid>
        <Grid item xs={12} sm={12} md={6}>
          <form
            onSubmit={handleSubmit(
              holidayId ? handleUpdateCategory : handleAddCategory
            )}
          >
            <div className="inputFieldDiv">
              <TextInputController
                name="title"
                control={control}
                label={"Title"}
                placeholder="Enter Holiday Title"
              />
              {formState.errors["title"] && (
                <p className="errorText">
                  {formState.errors["title"].message}
                </p>
              )}
            </div>
            <div className="inputFieldDiv">
            <Grid
              container
              justifyContent="center"
              alignItems="center"
              spacing={2}
            >
              <Grid item xs={12} sm={12} md={6}>
                <div className="inputFieldDiv">
                  <DatePickerController name="startDate" control={control} label="" />
                </div>
              </Grid>
              <Grid item xs={12} sm={12} md={6}>
                <div className="inputFieldDiv">
                  <DatePickerController name="endDate" control={control} label="" />
                </div>
              </Grid>
            </Grid>
            </div>
            <div className="inputFieldDiv">
            <RadioGroupController name="selectedClassType" errors={formState.errors} options={selectTypeOptions} control={control} label={''} />
            {
              watch('selectedClassType') == 1 &&
              <AutocompleteController name="classes" placeholder="Select Class" label={"Select Class"} options={classesList} control={control} />   
            }
            </div>
            <Button variant="contained" type="submit" className="primaryButton" fullWidth>
                {"Save"}
              </Button>
          </form>
        </Grid>
        <Grid item md={6}></Grid>
      </Grid>
    </>
  );
};

export default AddHoliday;

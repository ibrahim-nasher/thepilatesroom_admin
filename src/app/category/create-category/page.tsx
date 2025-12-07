"use client";

import TextInputController from "@/component/forms/controlled/TextInputController";
import { CATEGORY_BY_ID } from "@/constants/QueryKeys";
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

interface CreateUserFormInput {
  category_name: string;
  category_name_ar?: any | null;
  description: string;
  description_ar?: any | null;
  files?: any[]; 
}


const schema = yup.object().shape({
  category_name: yup.string().required("Category Name is required."),
  category_name_ar: yup.string().nullable(),
  description_ar: yup.string().nullable(),
  description: yup.string().required("Description is required."),
  files: yup.array().min(1, "Please upload at least one file"),
});

const AddCategory: React.FC = () => {
  const [categoryDetails, setCategoryDetails] = useState();

  const { control, handleSubmit, formState, reset, setValue, watch } =
  useForm<CreateUserFormInput>({
    resolver: yupResolver(schema),
  });

  const router = useRouter();
  const { categoryId } = useParams();

  const handleAddCategory = (data: CreateUserFormInput) => {
    const formData = new FormData();
    formData.append("category_name", data.category_name);
    formData.append("category_name_ar", data.category_name_ar);
    formData.append("description", data.description);
    formData.append("description_ar", data.description_ar);
    const { files } = data;

    files && files.forEach((file, index) => {
      formData.append(`files`, file);
    });

    http2
      .post("/v1/category/add", formData)
      .then((res) => {
        if (res) {
          toast.success("Category added successfully");
          router.push("/category");
        }
      })
      .catch((err) => {
        err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
      });
  };

  const handleUpdateCategory = (data: CreateUserFormInput) => {
    const formData = new FormData();
    formData.append("category_name", data.category_name);
    formData.append("category_name_ar", data.category_name_ar);
    formData.append("description", data.description);
    formData.append("description_ar", data.description_ar);
    const { files } = data;

    files && files.forEach((file, index) => {
      formData.append(`files`, file);
    });

    http2
      .patch(`/v1/category/edit/${categoryId}`, formData)
      .then((res) => {
        if (res) {
          toast.success("Category updated successfully");
          router.push("/category");
        }
      })
      .catch((err) => {
        err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
      });
  };

  const getCategoryById = useQuery(
    CATEGORY_BY_ID,
    () =>
      http
        .get(`/v1/category/${categoryId}`)
        .then((response: any) => {
          setCategoryDetails(response.data.categoryData);
          setValue("files", response.data.categoryData.images);
          reset({
            category_name: response.data.categoryData.category_name,
            category_name_ar: response.data.categoryData.category_name_ar,
            description: response.data.categoryData.description,
            description_ar: response.data.categoryData.description_ar,
            files: response.data.categoryData.images,
          });
        })
        .catch((err) => {
          console.log("error : ", err);
          toast.error("error : ", err);
        }),
    {
      enabled: categoryId ? true : false,
    }
  );

  return (
    <>
      <Grid container justifyContent="center" alignItems="center">
        <Grid item xs={12} sm={12} md={12}>
            <Typography variant="h4" color="primary">{categoryId ? "Update category details" : "Create new category"}</Typography>
        </Grid>
        <Grid item xs={12} sm={12} md={6}>
          <form
            onSubmit={handleSubmit(
              categoryId ? handleUpdateCategory : handleAddCategory
            )}
          >
            <div className="inputFieldDiv">
              <TextInputController
                name="category_name"
                control={control}
                label={"Name"}
                placeholder="Enter category Name"
              />
              {formState.errors["category_name"] && (
                <p className="errorText">
                  {formState.errors["category_name"].message}
                </p>
              )}
            </div>
            <div className="inputFieldDiv">
              <TextInputController
                name="category_name_ar"
                control={control}
                label={"Name (Arabic)"}
                placeholder="Enter category Name in arabic"
              />
            </div>
            <div className="inputFieldDiv">
              <TextInputController
                name="description"
                multiline
                rows={4}
                control={control}
                label={"Description"}
                placeholder="Write a description"
              />
              {formState.errors["description"] && (
                <p className="errorText">
                  {formState.errors["description"].message}
                </p>
              )}
            </div>
            <div className="inputFieldDiv">
              <TextInputController
                name="description_ar"
                multiline
                rows={4}
                control={control}
                label={"Description (Arabic)"}
                placeholder="Write a description in arabic"
              />
            </div>
            <div className="inputFieldDiv">
              <DragDropController name="files" control={control} errors={formState.errors} />
            </div>

            <Button variant="contained" type="submit" className="primaryButton">
              {categoryId ? "Update" : "Save"}
            </Button>
          </form>
        </Grid>
        <Grid item md={6}></Grid>
      </Grid>
    </>
  );
};

export default AddCategory;

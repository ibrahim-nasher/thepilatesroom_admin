"use client";

import AutocompleteController from "@/component/forms/controlled/AutocompleteController";
import RadioGroupController from "@/component/forms/controlled/RadioGroupController";
import SimpleSelectController from "@/component/forms/controlled/SimpleSelectController";
import TextInputController from "@/component/forms/controlled/TextInputController";
import { GET_PACKAGE_CATEGORY_OPTIONS, GET_PACKAGE_SESSION_OPTIONS, PACKAGE_BY_ID } from "@/constants/QueryKeys";
import { http } from "@/utils/http";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button, Grid, Typography } from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import * as yup from "yup";

interface CreateUserFormInput {
  class_limit: number;
  price: number;
  category_id?: Array<any>;
  session_id: number;
  package_name: string;
  package_name_ar?: string | null;
  package_type: number;
  duration: number;
  description: string;
  description_ar?: string | null;
}

const schema = yup.object().shape({
  package_name: yup.string().required("Package Name is required."),
  package_name_ar: yup.string().nullable(),
  description_ar: yup.string().nullable(),
  package_type: yup.number().required("Type is required."),
  session_id: yup.number().required("Session is required."),
  category_id: yup.array().min(1, "Category is required"),
  price: yup.number().min(0).required("Price is required."),
  duration: yup.number().required("Duration is required."),
  description: yup.string().required("Description is required."),
  class_limit: yup.number().integer().positive().min(1).required("Class limit is required.").test('max-class-limit', 'Classes cannot be more than 9 for Drop-In', function (value) {
    if (this.parent.package_type === 1) {
      return value <= 9;
    }
    return true;
  }),
});


const CreatePackage: React.FC = () => {
  const router = useRouter();
  const { packageId } = useParams();
  const [categoryOptions, setCategoryOptions] = useState([])
  const [sessionOptions, setSessionOptions] = useState([])

  const { control, handleSubmit, formState, reset, setValue, watch } = useForm<CreateUserFormInput>({
    defaultValues: {
      category_id: [],
    },
    resolver: yupResolver(schema),
  });

  const getPackageById = useQuery(PACKAGE_BY_ID, () =>
    http.get(`/v1/package/${packageId}`).then((response) => {
      const data = response.data.packageDetail;
      reset({
        package_type: data.package_type,
        package_name: data.package_name,
        package_name_ar: data.package_name_ar,
        session_id: data.session_id,
        category_id: data.category_id,
        duration: data.duration,
        class_limit: data.class_limit,
        price: data.price,
        description: data.description,
        description_ar: data.description_ar,
      })
    })
      .catch((response) => {
        toast.error("error : " + response.response.data.error);
      }),
    {
      enabled: packageId ? true : false, // Set to true to fetch data on component load
    }
  );


  const selectTypeOptions = [
    { id: 1, label: 'Package', value: 0 },
    { id: 2, label: 'Drop-In', value: 1 }
  ]

  const category_list = useQuery(GET_PACKAGE_CATEGORY_OPTIONS, () => {
    http.get("/v1/category?page=1&limit=100").then((response) => {
      setCategoryOptions(response?.data?.categories.map(({ id, category_name }: { id: number, category_name: string }) => ({
        id,
        item: category_name,
        value: id,
      })));
    }),
    {
      enabled: true, // Set to true to fetch data on component load
    }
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

  const durationOptions = [
    { id: 1, label: '1 Month', value: 1 },
    { id: 2, label: '2 Month', value: 2 },
    { id: 3, label: '3 Month', value: 3 },
    { id: 4, label: '4 Month', value: 4 },
    { id: 5, label: '5 Month', value: 5 },
    { id: 6, label: '6 Month', value: 6 },
    { id: 7, label: '7 Month', value: 7 },
    { id: 8, label: '8 Month', value: 8 },
    { id: 9, label: '9 Month', value: 9 },
    { id: 10, label: '10 Month', value: 10 },
    { id: 11, label: '11 Month', value: 11 },
    { id: 12, label: '12 Month', value: 12 },
  ]


  const handleCreatePackage = (data: CreateUserFormInput) => {
    http
      .post("/v1/package/add", data)
      .then((res) => {
        if (res) {
          toast.success("Package added successfully");
          router.push("/packages");
        }
      })
      .catch((err) => {
        err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
      });
  }

  const handleUpdatePackage = (data: CreateUserFormInput) => {
    http
      .patch(`/v1/package/edit/${packageId}`, data)
      .then((res) => {
        if (res) {
          toast.success("Package added successfully");
          router.push(`/packages/package-details/${packageId}`);
        }
      })
      .catch((err) => {
        err?.response?.data?.message ? toast.error(err?.response?.data?.message) : toast.error('Please try later.');
      });
  }

  const handleSubmitFn = (data: CreateUserFormInput) => {
    if (packageId) {
      handleUpdatePackage(data);
      return
    }
    handleCreatePackage(data)
  }



  return (
    <Grid container>
      <Grid item xs={12} sm={12} md={12}>
        <Typography variant="h4" color="primary">{packageId ? "Update Package Details" : "Create New Package"}</Typography>
      </Grid>
      <Grid item xs={12} sm={8} md={6}>
        <form
          onSubmit={handleSubmit(handleSubmitFn)}
        >
          <div className="inputFieldDiv">
            <RadioGroupController name="package_type" errors={formState.errors} label="Select Type" options={selectTypeOptions} control={control} buttonType="button" />
          </div>

          <div className="inputFieldDiv">
            <TextInputController
              name="package_name"
              control={control}
              errors={formState.errors}
              label={"Package Name"}
              placeholder="Enter Name"
            />
          </div>
          <div className="inputFieldDiv">
            <TextInputController
              name="package_name_ar"
              control={control}
              errors={formState.errors}
              label={"Package Name (Arabic)"}
              placeholder="Enter Name in arabic"
            />
          </div>
          <div className="inputFieldDiv">
            <AutocompleteController errors={formState.errors} name={"session_id"} placeholder="Select Session" label={"Select Session"} options={sessionOptions} control={control} />
          </div>
          <div className="inputFieldDiv">
            <SimpleSelectController multiple={true} errors={formState.errors} name={"category_id"} placeholder="Select Category" label={"Category"} items={categoryOptions} control={control} />
          </div>
          <div className="inputFieldDiv">
            <AutocompleteController errors={formState.errors} name={"duration"} placeholder="Select Duration" label={"Add Duration"} options={durationOptions} control={control} />
          </div>
          <div className="inputFieldDiv">
            <TextInputController
              name="class_limit"
              control={control}
              errors={formState.errors}
              label={"Classes"}
              type="number"
              placeholder="Enter Classes"
            />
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
          <div className="inputFieldDiv">
            <TextInputController
              name="price"
              type="number"
              control={control}
              errors={formState.errors}
              label={"Price"}
              placeholder="Enter Amount"
            />
          </div>
          <Button variant="contained" type="submit" className="primaryButton">
            {packageId ? "Update" : "Save"}
          </Button>
        </form>
      </Grid>
    </Grid>
  )
};

export default CreatePackage;

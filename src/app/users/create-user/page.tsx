"use client"
import RadioGroupController from "@/component/forms/controlled/RadioGroupController";
import TextInputController from "@/component/forms/controlled/TextInputController"
import { INSTRUCTOR_DETAILS } from "@/constants/QueryKeys";
import { http, http2 } from "@/utils/http";
import { Button, Grid } from "@mui/material"
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "react-query";
import { toast } from "react-toastify";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import ProfileImageController from "@/component/forms/controlled/ProfileImageController";
import PhoneInputController from "@/component/forms/controlled/PhoneInputController";
import { formtoCodeNumber, phoneNumberToForm } from "@/component/classes/create/constantsFunctions";
import { Loading } from "@/wrappers";

interface CreateUserFormInput {
  full_name: string;
  full_name_ar?: string | null;
  email: string;
  gender: string;
  phone_number: any;
  profile_image?: File | string;
}

const schema = yup.object().shape({
  full_name: yup.string().required("Name is required."),
  full_name_ar: yup.string().nullable(),
  gender: yup.string().required("Gender is required."),
  phone_number: yup.object().shape({
    value: yup.string().required("Phone Number is required"),
    phone_country_code: yup.object().shape({
      dial_code: yup.string().required('Please Select country code'),
    }),
    phone_number: yup.string().required('Phone Number is required'),
  }),
  email: yup.string().email("Invalid email").required("Email is required."),
  // profile_image: yup.array().min(1, "Please upload at least one file"),
})

const CreateUser: React.FC = () => {

  const { control, watch, handleSubmit, reset, formState, setValue } = useForm<CreateUserFormInput>({
    resolver: yupResolver(schema),
    mode: 'onChange'
  });

  const [userDetailsData, setuserDetailsData] = useState<any>();


  const router = useRouter();

  const { userId } = useParams();

  const getUserDetails = useQuery(
    INSTRUCTOR_DETAILS,
    () =>
      http
        .get(`/v1/admin/userDetail/${userId}`)
        .then((response: any) => {
          setuserDetailsData(response.data.userDetails)
          if (response?.data?.userDetails?.profile_image) {
            setValue('profile_image', response?.data?.userDetails?.profile_image)
          }
          reset({
            full_name: response.data.userDetails.full_name,
            full_name_ar: response.data.userDetails.full_name_ar,
            phone_number: phoneNumberToForm(response.data.userDetails.country_code, response.data.userDetails.phone_number),
            email: response.data.userDetails.email,
            gender: response.data.userDetails.gender,
            profile_image: response?.data?.userDetails?.profile_image
          });
        })
        .catch((response: any) => {
          console.log("error : ", response.response.data.error);
          toast.error("error : " + response.response.data.error);
        }),
    {
      enabled: userId ? true : false,
    }
  );

  const handleInstructor = (data: CreateUserFormInput) => {

    const phoneDetails = formtoCodeNumber(data.phone_number)

    const payload = {
      ...data,
      ...phoneDetails
    }

    // console.log(payload)
    // return

    if (userId) {
      const updatePayload = {
        ...payload,
        id: userId
      }
      http2.patch(`/v1/admin/editUserProfile`, updatePayload)
        .then((response) => {
          toast.success("User details updated successfully");
          router.back();
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          toast.error("error : " + response.response.data.error);
        })
    }
    else {
      http2.post(`/v1/admin/addUser`, payload)
        .then((response) => {
          toast.success("User added successfully");
          router.push("/users");
        })
        .catch((response) => {
          console.log("error : ", response.response.data.error);
          toast.error("error : " + response.response.data.error);
        })
    }
  }

  const genderArray = [
    { id: 1, label: 'Male', value: 'male' },
    { id: 2, label: 'Female', value: 'female' }
  ]

  if (getUserDetails.isFetching) {
    return <Loading />;
  }


  return (
    <Grid
      container
    >
      <Grid item xs={12} sm={12} md={12}>
        <h1>{userId ? "Update Users Details" : "Add New User"}</h1>
      </Grid>
      <Grid item xs={12} sm={12} md={6} lg={4}>
        <form onSubmit={handleSubmit(handleInstructor)}>
          <div className="inputFieldDiv">
            {/* <FileUploadController name="profile_image" control={control} label={"label"} /> */}
            <ProfileImageController control={control} setValue={setValue} name={"profile_image"} defaultFile={userDetailsData?.profile_image && userDetailsData?.profile_image} />
          </div>
          <div className="inputFieldDiv">
            <TextInputController name="full_name" errors={formState.errors} control={control} label={'Name'} placeholder="Enter your Name" />
          </div>
          <div className="inputFieldDiv">
            <TextInputController name="full_name_ar" errors={formState.errors} control={control} label={'Name (Arabic)'} placeholder="Enter your Name in arabic" />
          </div>
          <div className="inputFieldDiv">
            <PhoneInputController
              disabled={!!userId}
              name="phone_number" errors={formState.errors} control={control} label={'Phone Number'}
            />
          </div>
          <div className="inputFieldDiv">
            <TextInputController name="email" disabled={!!userId} errors={formState.errors} control={control} label={'Email ID'} placeholder="Enter your Email ID" />
          </div>
          <div className="genderDiv">
            <RadioGroupController name="gender" errors={formState.errors} label="Gender" options={genderArray} control={control} buttonType="button" />
          </div>
          <Button variant="contained" fullWidth type="submit">{userId ? "Update" : "Save"}</Button>
        </form>
      </Grid>
    </Grid>
  )
}

export default CreateUser;
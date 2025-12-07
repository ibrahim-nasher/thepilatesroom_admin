"use client";

import TextInputController from "@/component/forms/controlled/TextInputController";
import { http } from "@/utils/http";
import { Button, Grid, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";

interface CreateUserFormInput {
  title: string;
  body: string;
}


const schema = yup.object().shape({
  title: yup.string().required("Title is required."),
  body: yup.string().required("Description is required."),
});

const AddNotification: React.FC = () => {

  const { control, handleSubmit, formState, reset, setValue, watch } =
  useForm<CreateUserFormInput>({
    resolver: yupResolver(schema),
  });

  const router = useRouter();

  const handleAddNotification = (data: CreateUserFormInput) => {


    http
      .post("/v1/admin/broadcastNotification", data)
      .then((res) => {
        if (res) {
          toast.success("Notification sent successfully");
          router.push("/notifications");
        }
      })
      .catch((err) => {
        toast.error("error : ", err);
      });
  };


  return (
		<>
			<Grid container justifyContent="center" alignItems="center">
				<Grid item xs={12} sm={12} md={12}>
					<Typography variant="h4" color="primary">
						{'Send new notification'}
					</Typography>
				</Grid>
				<Grid item xs={12} sm={12} md={6}>
					<form onSubmit={handleSubmit(handleAddNotification)}>
						<div className="inputFieldDiv">
							<TextInputController
								name="title"
								control={control}
								label={'Title'}
								errors={formState.errors}
								placeholder="Enter notification title"
							/>
						</div>
						<div className="inputFieldDiv">
							<TextInputController
								name="body"
								multiline
								rows={4}
								control={control}
								errors={formState.errors}
								label={'Description'}
								placeholder="Write a description"
							/>
						</div>

						<Button variant="contained" type="submit" className="primaryButton">
							Send{' '}
						</Button>
					</form>
				</Grid>
				<Grid item md={6}></Grid>
			</Grid>
		</>
	);
};

export default AddNotification;

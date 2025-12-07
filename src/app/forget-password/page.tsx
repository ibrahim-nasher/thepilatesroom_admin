'use client';

import { Button, Grid } from "@mui/material";
import { Typography } from "@mui/material/index";
import TextInputController from "@/component/forms/controlled/TextInputController";
import { SubmitHandler, useForm } from "react-hook-form";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { UserAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";

interface ForgetPasswordFormInput {
  email: string;
}

const Login: React.FC = () => {

  const [emailError, setEmailError] = useState<String>("");

  const router = useRouter()
 
  const { control, watch, handleSubmit } = useForm<ForgetPasswordFormInput>();

  const regexEmail = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);
  const { forgotPassword } = UserAuth();
  

  useEffect(() => {

		if (watch('email')) {
			setEmailError("")
		}

	}, [watch('email')])


  const handleForgetPassword: SubmitHandler<ForgetPasswordFormInput> = async (data) => {

    if (!data?.email) {
      setEmailError('Email is required');
    } else if (!regexEmail.test(data?.email)) {
      setEmailError('Please enter a valid email');
    } else {
      setEmailError('');
    }

    try {
      if (!emailError && watch('email')) {
         await forgotPassword(data?.email);
        // console.log('emailSignIn: ', response);
       
        toast.success('Reset link has been sent to your email successfully');
        router.push('/login');
        // console.log('emailSignIn 2: ', response);
        
      }
    } catch (error : any) {
      toast.error(error?.message)
    }
  }

  return (
        <Grid
          container
          direction="column"
          justifyContent="center"
          alignItems="center"
          sx={{ minHeight: '100vh',background: '#E9E9E9' }}
        >
          <div className="loginSection">
            <Grid item>
              <Typography variant="h3">Forgot Password</Typography>
            </Grid>
            <Grid item>
              <p>Please enter your email id we will sent you reset password link on your email ID</p>
            </Grid>
            <Grid item>
            <form onSubmit={handleSubmit(handleForgetPassword)}>
              <div className="emailDiv">
                <TextInputController name="email" control={control} label={'Email ID'} placeholder="Enter your Email ID" />
                <span className="errorText">{emailError}</span>
              </div>
              <Button variant="contained" type="submit" fullWidth className="primaryButton">Send</Button>
              </form>
              <Link href="/login"><p className="forgetPasswordLink">Back to login page</p></Link>
            </Grid>
          </div>
        </Grid>
  );
}


export default Login
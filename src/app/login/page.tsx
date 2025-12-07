'use client';

import { Button, createStyles, Grid, makeStyles, TextField, Theme } from "@mui/material";
import Image from "next/image";
import { Typography } from "@mui/material/index";
import coverImage from "../../assets/login/login.png";
import TextInputController from "@/component/forms/controlled/TextInputController";
import { useForm, SubmitHandler } from "react-hook-form";
import { UserAuth } from "@/contexts/AuthContext";
import { useRouter } from 'next/navigation'
import Link from "next/link";
import { toast, ToastContentProps } from "react-toastify";
import { JSXElementConstructor, PromiseLikeOfReactNode, ReactElement, ReactNode, ReactPortal, useEffect, useMemo, useState } from "react";
import { setTokenInHeaders } from "@/utils/http";

interface LoginFormInput {
  email: string;
  password: string;
}

const Login: React.FC = () => {

  const [emailError, setEmailError] = useState<String>("");
	const [passwordError, setPasswordError] = useState<String>(""); 

  const { emaiSignIn } = UserAuth();
  const router = useRouter()
 
  const { control, watch, handleSubmit } = useForm<LoginFormInput>();

  const regexEmail = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);

  const regexPassword = useMemo(() => /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])(?=.{8,})/, [])


  useEffect(() => {

		if (watch('email')) {
			setEmailError("")
		}
		if (watch('password')) {
			setPasswordError("")
		}
		// if (watch('email') && !(regexEmail.test(watch('email')))) {
		// 	setEmailError("Please enter a valid email")
		// } else {
		// 	setEmailError("")
		// }
		// if (watch('password') && !(regexPassword.test(watch('password')))) {
		// 	setPasswordError("Password must contain 8 letters,one capital letter,one number,one special character")
		// } else {
		// 	setPasswordError("")
		// }

	}, [watch('email'),watch('password')])

  // const handleLoginWithEmail: SubmitHandler<LoginFormInput> = (data) => {
  //   try {
  //    const response = emaiSignIn(data?.email, data?.password);
  //    toast.success('Login successfull');
  //       router.push('/')
  //    console.log("emaiSignIn : ",response);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const handleLoginWithEmail: SubmitHandler<LoginFormInput> = async (data) => {
    if (!data?.email) {
      setEmailError('Email is required');
    } else if (!regexEmail.test(data?.email)) {
      setEmailError('Please enter a valid email');
    } else {
      setEmailError('');
    }
  
    if (!data?.password) {
      setPasswordError('Password is required');
    // } else if (!regexPassword.test(data?.password)) {
    //   setPasswordError(`Password must contain 8 letters, one capital letter, one number, one special character`);
    } else {
      setPasswordError('');
    }
  
    try {
      if (!emailError && !passwordError && watch('email') && watch('password')) {
        const res =  await emaiSignIn(data?.email, data?.password).then((res: { data: { accessToken: string; }; })=>{
          //@ts-ignore
          localStorage.setItem('accessToken', res?.data?.accessToken);
          toast.success('Login successful');
          setTokenInHeaders();
          router.push('/users');
        }).catch((error: any)=>{
          toast.error(error?.response?.data?.message)
        });
       
      
      } else {
        toast.error('Please fill in the required fields correctly');
      }
    } catch (error : any) {
      toast.error(error?.message)
    }
  };
  

  return (
    <Grid container className="screenHeight">
      <Grid item sx={{ display: { xs: 'none', sm: 'block' } }} sm={6} md={7} className="mobileHidden">
        <Grid
          container
          justifyContent="center"
          alignItems="center"
          className="coverImageLogin"
        >
          <Image src={coverImage} alt="logo" width={250} height={300} />
        </Grid>
      </Grid>
      <Grid item xs={12} sm={6} md={5}>
        <Grid
          container
          direction="column"
          justifyContent="center"
          alignItems="center"
          sx={{minHeight: '100vh',background: '#E9E9E9'}}
        >
          <div className="loginSection">
            <Grid item>
              <Typography variant="h3">Welcome to Pilates</Typography>
            </Grid>
            <Grid item>
              <p>Login to your Account</p>
            </Grid>
            <Grid item>
            <form onSubmit={handleSubmit(handleLoginWithEmail)}>
              <div className="emailDiv">
                <TextInputController name="email" control={control} label={'Email ID'} placeholder="Enter your Email ID" />
                <span className="errorText">{emailError}</span>
              </div>
              <div className="passwordDiv">
                <TextInputController name="password" type="password" control={control} label={'Password'} placeholder="Enter your Password" />
                <span className="errorText">{passwordError}</span>
              </div>
              <Button variant="contained" fullWidth type="submit" className="primaryButton">Login</Button>
              </form>
              <Link href='/forget-password'><p className="forgetPasswordLink">Forgot your password?</p></Link>
            </Grid>
          </div>
        </Grid>
      </Grid>
    </Grid>
  );
}


export default Login
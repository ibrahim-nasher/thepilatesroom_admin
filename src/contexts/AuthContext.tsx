'use client'
import { useContext, createContext, useState, useEffect } from "react";
import { auth } from '@/utils/firebase/firebaseConfig'
import { signInWithEmailAndPassword, signInWithPopup, signOut, onAuthStateChanged, GoogleAuthProvider, sendEmailVerification, createUserWithEmailAndPassword, UserCredential, User, sendPasswordResetEmail } from 'firebase/auth'
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { loginReq } from "@/utils/httpServices/auth";
import { setTokenInHeaders } from "@/utils/http";

interface AuthContextProps {
  user: any;
  googleSignIn: () => void;
  emaiSignIn: (email: string, password: string) => any;
  logout: () => void;
  emailSignup: (email: string, password: string) => void;
  forgotPassword: (email: string) => void;
  setUser: (user:any) => void;
}

const AuthContext = createContext<AuthContextProps>({
  user: undefined,
  googleSignIn: () => {},
  emaiSignIn: (email: string, password: string) => {},
  logout: () => {},
  emailSignup: (email: string, password: string) => {},
  forgotPassword: (email: string) => {},
  setUser: (user:any) => {}
});

export const AuthContextProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [user, setUser] = useState<any | null | undefined>()
  const router = useRouter()
  const pathname = usePathname()
  const pathWithoutToken = ['/login', '/forget-password']

  const googleSignIn = () => {
    const provider = new GoogleAuthProvider()
    signInWithPopup(auth, provider)
  }

  const emaiSignIn = async (email: string, password: string) => {
      const body ={
        email,
        password
    }
			const res = await loginReq(body).then((response)=>{
		//@ts-ignore
        localStorage.setItem('accessToken',response?.data?.accessToken);
		//@ts-ignore
        localStorage.setItem('user',JSON.stringify(response?.data?.userDetails));
        setUser(response?.data?.userDetails);
        setTokenInHeaders();
        return response;
      }).catch((err)=>{
        return Promise.reject(err);
      });
      return res;
  }

   const forgotPassword = async (email : string) => {
    return sendPasswordResetEmail(auth, email)
  }

  const emailVerification = (user: User) => {
    sendEmailVerification(user)
  }

  const emailSignup = (email: string, password: string) => {
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential: UserCredential) => {
        emailVerification(userCredential?.user)
      })
  }

  const logout = () => {
    // signOut(auth)
		//@ts-ignore
    localStorage.removeItem('accessToken');
    localStorage.clear();
    setUser(null);
    router.push('/login')
    toast.success('Logout successfull')
  }
  useEffect(() => {
		//@ts-ignore
		const storedUser = localStorage.getItem('user');
		if (storedUser) setUser(JSON.parse(storedUser));
	}, []);

  return (
    <AuthContext.Provider value={{ user, googleSignIn, emaiSignIn, logout, emailSignup, forgotPassword, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const UserAuth = () => {
  return useContext(AuthContext)
}
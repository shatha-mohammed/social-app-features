import { Button, Input, Select, SelectItem } from "@heroui/react";
import { useForm } from "react-hook-form";
import {zodResolver} from '@hookform/resolvers/zod'
import { Scheme} from "../schema/registerSchema";
import { useState } from "react";
import { registerApi } from "../services/authServices";
import { Link } from "react-router-dom";



export default function RegisterPage() {
  const [isLoading,setIsLoading]= useState("")
const [errMsg, setErrMsg] = useState("");
const [successMsg, setSuccessMsg] = useState("");

  
  const { handleSubmit,register,formState: { errors }, }= useForm({
   defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(Scheme)

   
  })

  
  async function handleRegistar(formData) {
  setIsLoading(true);
  setErrMsg("");
  setSuccessMsg(""); 

  try {
    const data = await registerApi(formData);
    console.log("API Success:", data);

 
    setSuccessMsg("Account created successfully!");
    
   
  } catch (error) {
    console.error("API Error:", error);
    setErrMsg(error?.response?.data?.message || "Something went wrong");
  } finally {
    setIsLoading(false);
  }
}


  return (
    <div className="max-w-xl py-10 shadow-xl mx-auto px-4 rounded-xl my-10">
      <form onSubmit={handleSubmit(handleRegistar)}>
        <div className="flex flex-col gap-6">
          <h1 className="text-center text-2xl font-bold text-red-600 mb-4">Register</h1>

          <Input variant="bordered" label="Name" type="text" {...register("name")}
            isInvalid={!!errors.name}
            errorMessage={errors.name?.message} />
          <Input variant="bordered" label="Email" type="email" {...register("email")}
            isInvalid={!!errors.email}
            errorMessage={errors.email?.message}/>
          <Input variant="bordered" label="Password" type="password" {...register("password")}
            isInvalid={!!errors.password}
            errorMessage={errors.password?.message}/>
          <Input variant="bordered" label="Confirm Password" type="password" {...register("rePassword")}
            isInvalid={!!errors.rePassword}
            errorMessage={errors.rePassword?.message} />
          <Input variant="bordered" label="Date Of Birth" type="date"   {...register("dateOfBirth")}
            isInvalid={!!errors.dateOfBirth}
            errorMessage={errors.dateOfBirth?.message} />

          <Select variant="bordered" label="Gender"  {...register("gender")}
            isInvalid={!!errors.gender}
            errorMessage={errors.gender?.message} >
            <SelectItem key="male">Male</SelectItem>
            <SelectItem key="female">Female</SelectItem>
          </Select>

          <Button type="submit" color="primary" variant="bordered" isLoading={isLoading}>
  Register
</Button>

 {errMsg && (
  <p className="text-red-600 bg-red-100 px-4 py-2 rounded mb-4 text-center">
    {errMsg}
  </p>
)}
{successMsg && (
  <p className="text-green-600 bg-green-100 px-4 py-2 rounded mb-4 text-center">
    {successMsg}
  </p>
)}
<p className="text-center text-sm">
  Already have an account?{" "}
  <Link to="/login" className="text-primary">
    Login
  </Link>
</p>

        </div>
      </form>
    </div>
  );
  

}
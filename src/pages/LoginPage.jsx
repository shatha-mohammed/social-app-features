import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Input } from "@heroui/react";
import { useState, useContext } from "react";
import loginApi from "../services/authServices.js";
import { loginSchema } from "../schema/loginSchema.js";
import { authContext } from "../context/authContext.jsx";


export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");
  const navigate = useNavigate();

  const { setIsLoggedIn } = useContext(authContext);      

  const { handleSubmit, register, formState: { errors } } = useForm({
    defaultValues: { email: "", password: "" },
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(formData) {
    setErrMsg("");
    setIsLoading(true);
    try {
     
      const clean = {
        email: formData.email.trim(),
        password: formData.password.trim(),
      };

      const data = await loginApi(clean);
      if (data?.token) {
        localStorage.setItem("token", data.token);
        setIsLoggedIn(true);                                
        navigate("/", { replace: true });                
      }
    } catch (error) {
      setErrMsg(error?.response?.data?.message || "Invalid credentials");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="max-w-xl py-10 px-4 shadow-lg my-10 rounded-lg mx-auto">
      <form onSubmit={handleSubmit(handleLogin)}>
        <div className="flex flex-col gap-6">
          <h1 className="text-center text-2xl font-bold text-red-600 mb-4">Login</h1>

          <Input
            isInvalid={Boolean(errors.email?.message)}
            errorMessage={errors.email?.message}
            variant="bordered"
            label="Email"
            type="email"
            {...register("email")}
          />

          <Input
            isInvalid={Boolean(errors.password?.message)}
            errorMessage={errors.password?.message}
            variant="bordered"
            label="Password"
            type="password"
            {...register("password")}
          />

          <Button
            isLoading={isLoading}
            type="submit"
            color="primary"
            variant="bordered"
          >
            Login
          </Button>

          {errMsg && (
            <p className="p-2 bg-red-200 text-red-700 text-sm text-center capitalize rounded">
              {errMsg}
            </p>
          )}

          <p className="text-center text-sm">
            U don't have an account?{" "}
            <Link to="/register" className="text-primary">
              create account now
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

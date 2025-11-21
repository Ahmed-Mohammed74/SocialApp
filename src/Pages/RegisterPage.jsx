import React, { useState } from 'react'
import { Input } from "@heroui/react";
import { Select, SelectItem } from "@heroui/react";
import { Button } from "@heroui/react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { schema } from '../Schema/register.js';
import { registerAPI } from '../Services/RegisterAuth.js';
import { Link,useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [isloading, setisloading] = useState(false);
  const [errMsg, seterrMsg] = useState("");
  const [successMsg, setsuccessMsg] = useState("");
  const navigate = useNavigate();
  const { handleSubmit, register,formState:{errors},reset } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver:zodResolver(schema),
    mode:"onBlur",
  });
 async function handle(Data) {
    setisloading(true);
    const data = await registerAPI(Data);
    setisloading(false)
    if(data.error) {
      seterrMsg(data);
      setsuccessMsg("");
    }else {
      reset();
      setsuccessMsg(data.message);
      setTimeout(() => {
        navigate( "/login");
      }, 1000);
      seterrMsg("");
    }
  }
  return (
    <div className=" max-w-xl py-2 flex flex-col justify-center shadow-xl  gap-5 p-4 rounded-xl mx-auto ">
      <form onSubmit={handleSubmit(handle)}>
        <h1 className="text-3xl font-bold text-center my-3">Register</h1>
        <div className="flex flex-col gap-6">
          <Input
            isInvalid={Boolean(errors.name?.message)}
            errorMessage={errors.name?.message}
            variant="bordered"
            label="Name"
            type="name"
            {...register("name")}
          />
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
          <Input
            isInvalid={Boolean(errors.rePassword?.message)}
            errorMessage={errors.rePassword?.message}
            variant="bordered"
            label="Confirm Password"
            type="password"
            {...register("rePassword")}
          />
          <Input
            isInvalid={Boolean(errors.dateOfBirth?.message)}
            errorMessage={errors.dateOfBirth?.message}
            variant="bordered"
            label="Data of birth"
            type="date"
            {...register("dateOfBirth")}
          />
          {/* <Input
            isInvalid={Boolean(errors.photo?.message)}
            errorMessage={errors.photo?.message}
            variant="bordered"
            label="Image"
            type="file"
            {...register("photo")}
          /> */}
          <Select
            isInvalid={Boolean(errors.gender?.message)}
            errorMessage={errors.gender?.message}
            variant="bordered"
            className=" "
            label="Select your gender"
            {...register("gender")}
          >
            <SelectItem key={"male"}>Male</SelectItem>
            <SelectItem key={"female"}>Female</SelectItem>
          </Select>
          <Button
            isLoading={isloading}
            type="submit"
            color="primary"
            variant="bordered"
          >
            Register
          </Button>
          <p className=" mb-3">
            Already have an account? 
            <Link to={"/login"} className=" ps-1  text-primary-500">
               Login
            </Link>
          </p>
          {errMsg && (
            <p className="text-red-500 text-center mt-0 bg-red-200 rounded-3xl">
              {errMsg}
            </p>
          )}
          {successMsg && (
            <p className="text-green-500 text-center mt-0  bg-green-200 rounded-3xl">
              {successMsg}
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

export default RegisterPage

"use client";

import ButtonCustom from "@/component/ButtonCustom";
import CustomInput from "@/component/CustomInput";
import { useRouter } from "next/navigation";
import { useState } from "react";

function page() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: "",
  });
  const [apiResponse, setApiResponse] = useState({
    username: "",
    timestampt: "",
    secureWord: "",
  });

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const response = await fetch("api/getSecureWord", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      alert(errorData.error);
      return;
    }

    const data = await response.json();
    setApiResponse(data);
  };

  const handleNext = () => {
    router.push(
      `/password?username=${apiResponse.username}&secureWord=${apiResponse.secureWord}`
    );
  };

  return (
    <>
      <div className="flex justify-center mt-4">
        <form onSubmit={handleSubmit}>
          <CustomInput
            type="text"
            placeholder="Username"
            label="Username"
            name="username"
            onChange={handleOnChange}
          />
          <ButtonCustom text="Login" />
        </form>
      </div>
      {apiResponse.secureWord && (
        <div className="flex flex-col mx-auto mt-6 italic text-gray-400 w-1/2">
          <p className="text-center mb-2">
            This is your secure word. it is valid for 60 seconds.
          </p>
          <p className="text-center font-bold">{apiResponse.secureWord}</p>
          <ButtonCustom text="Next" nextFunc={handleNext} />
        </div>
      )}
    </>
  );
}

export default page;

"use client";

import ButtonCustom from "@/component/ButtonCustom";
import CustomInput from "@/component/CustomInput";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";
import CryptoJS from "crypto-js";

function page() {
  const searchParams = useSearchParams();
  const secureWord = searchParams.get("secureWord");
  const username = searchParams.get("username");
  const router = useRouter();

  const [formData, setFormData] = React.useState({
    password: "",
  });

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const response = await fetch("api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        hashedPassword: CryptoJS.SHA256(formData.password).toString(),
        secureWord: secureWord,
        username: username,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      alert(errorData.error);
      return;
    }

    const data = await response.json();
    alert(data.message);
    router.push(`/mfa?username=${username}`);
  };

  return (
    <div className="flex justify-center mt-4">
      <form onSubmit={handleSubmit}>
        <CustomInput
          type="password"
          placeholder="Password"
          label="Password"
          name="password"
          onChange={handleOnChange}
        />
        <ButtonCustom text="Login" />
      </form>
    </div>
  );
}

export default page;

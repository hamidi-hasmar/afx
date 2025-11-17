"use client";

import ButtonCustom from "@/component/ButtonCustom";
import CustomInput from "@/component/CustomInput";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

function page() {
  const searchParams = useSearchParams();
  const username = searchParams.get("username");
  const [inputCode, setInputCode] = React.useState("");
  const [mfaCode, setMfaCode] = React.useState("");

  const handleGenerateMfa = async () => {
    const res = await fetch("/api/generateMfa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username }),
    });
    const data = await res.json();
    setMfaCode(data.mfaCode); // show for demo
  };

  React.useEffect(() => {
    if (username) handleGenerateMfa();
  }, [username]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const response = await fetch("api/verifyMfa", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username: username,
        code: inputCode,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      alert(errorData.error);
      return;
    }

    const data = await response.json();
    alert(data.message);
    window.location.href = "/dashboard";
  };

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    if (/^\d*$/.test(value) && value.length <= 6) {
      setInputCode(value);
    }
  };

  return (
    <>
      <p className="text-center mt-4">Code (for demo): {mfaCode}</p>
      <div className="flex justify-center mt-4">
        <form onSubmit={handleSubmit}>
          <CustomInput
            type="text"
            placeholder="MFA code"
            label="MFA Code"
            name="mfa"
            onChange={handleOnChange}
            value={inputCode}
          />
          <ButtonCustom text="Submit" />
        </form>
      </div>
    </>
  );
}

export default page;

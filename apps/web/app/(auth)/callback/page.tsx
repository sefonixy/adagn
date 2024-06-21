"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import Sdk from "casdoor-js-sdk";
// import { SdkConfig } from "@adagn/config";

const SdkConfig = {
  serverUrl: 'http://localhost:8000',
  clientId: '88ee9a439e053eb8da9e',
  organizationName: 'hiyawlabs',
  appName: 'adagn',
  redirectPath: '/callback'
};

const AuthCallback = () => {
  const router = useRouter();

  useEffect(() => {
    const CasdoorSDK = new Sdk(SdkConfig);

    CasdoorSDK.exchangeForAccessToken()
      .then((res: { access_token: string; error_description?: string }) => {
        if (res && res.access_token) {
          return CasdoorSDK.getUserInfo(res.access_token);
        } else {
          throw new Error(res.error_description);
        }
      })
      .then((res) => {
        const casdoorUserInfo = res;
        Cookies.set("casdoorUser", JSON.stringify(casdoorUserInfo));
        router.push("/dashboard");
      })
      .catch((error) => {
        console.error("Failed to get access_token:", error);
        router.push("/");
      });
  }, []);

  return <></>;
};

export default AuthCallback;

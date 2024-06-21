"use client";
import { useEffect } from "react";
import Sdk from "casdoor-js-sdk";
// import { SdkConfig  } from "@adagn/config";

const SdkConfig = {
  serverUrl: 'http://localhost:8000',
  clientId: '88ee9a439e053eb8da9e',
  organizationName: 'hiyawlabs',
  appName: 'adagn',
  redirectPath: '/callback'
};

const Login = () => {
  const CasdoorSDK = new Sdk(SdkConfig);
  useEffect(() => {
    CasdoorSDK.signin_redirect();
  }, []);

  return <></>;
};

export default Login;




import { Amplify } from "aws-amplify";
import type { ResourcesConfig } from "aws-amplify";
import type { AuthConfig } from "@aws-amplify/core";

const identityPoolId = process.env.NEXT_PUBLIC_IDENTITY_POOL_ID;

const authConfig: AuthConfig = identityPoolId
  ? {
      Cognito: {
        userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID ?? "",
        userPoolClientId:
          process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID ?? "",
        identityPoolId,
        loginWith: {
          email: true,
          username: false,
          phone: false,
        },
      },
    }
  : {
      Cognito: {
        userPoolId: process.env.NEXT_PUBLIC_COGNITO_USER_POOL_ID ?? "",
        userPoolClientId:
          process.env.NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID ?? "",
        loginWith: {
          email: true,
          username: false,
          phone: false,
        },
      },
    };

const amplifyConfig: ResourcesConfig = {
  Auth: authConfig,
};

let configured = false;
let warned = false;

export function configureAmplify() {
  if (configured) {
    return;
  }

  if (!amplifyConfig.Auth?.Cognito?.userPoolId) {
    if (!warned) {
      console.warn(
        "Amplify is not configured. Provide NEXT_PUBLIC_COGNITO_USER_POOL_ID and NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID env vars."
      );
      warned = true;
    }
    return;
  }

  Amplify.configure(amplifyConfig);
  configured = true;
}

import {
  CognitoIdentityProviderClient,
  SignUpCommand,
  ConfirmSignUpCommand,
  InitiateAuthCommand,
  ForgotPasswordCommand,
  ConfirmForgotPasswordCommand,
  GetUserCommand,
  type AuthFlowType,
} from "@aws-sdk/client-cognito-identity-provider";

const client = new CognitoIdentityProviderClient({
  region: process.env.AWS_REGION ?? "ap-south-1",
});

const CLIENT_ID = process.env.COGNITO_CLIENT_ID!;

// ─── Sign Up ───
export async function signUp(email: string, password: string, name: string) {
  return client.send(
    new SignUpCommand({
      ClientId: CLIENT_ID,
      Username: email,
      Password: password,
      UserAttributes: [
        { Name: "email", Value: email },
        { Name: "name", Value: name },
      ],
    }),
  );
}

// ─── Confirm Sign Up (OTP) ───
export async function confirmSignUp(email: string, code: string) {
  return client.send(
    new ConfirmSignUpCommand({
      ClientId: CLIENT_ID,
      Username: email,
      ConfirmationCode: code,
    }),
  );
}

// ─── Sign In ───
export async function signIn(email: string, password: string) {
  return client.send(
    new InitiateAuthCommand({
      ClientId: CLIENT_ID,
      AuthFlow: "USER_PASSWORD_AUTH" as AuthFlowType,
      AuthParameters: {
        USERNAME: email,
        PASSWORD: password,
      },
    }),
  );
}

// ─── Forgot Password ───
export async function forgotPassword(email: string) {
  return client.send(
    new ForgotPasswordCommand({
      ClientId: CLIENT_ID,
      Username: email,
    }),
  );
}

// ─── Confirm Forgot Password ───
export async function confirmForgotPassword(
  email: string,
  code: string,
  newPassword: string,
) {
  return client.send(
    new ConfirmForgotPasswordCommand({
      ClientId: CLIENT_ID,
      Username: email,
      ConfirmationCode: code,
      Password: newPassword,
    }),
  );
}

// ─── Get User (from access token) ───
export async function getUser(accessToken: string) {
  return client.send(
    new GetUserCommand({ AccessToken: accessToken }),
  );
}

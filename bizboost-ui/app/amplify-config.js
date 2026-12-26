import { Amplify } from 'aws-amplify';

const cognitoDomain = process.env.NEXT_PUBLIC_COGNITO_DOMAIN || '';
const appUrl =
  typeof window !== 'undefined'
    ? window.location.origin
    : process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';

const loginWithConfig = {
  email: true,
};

if (cognitoDomain) {
  loginWithConfig.oauth = {
    domain: cognitoDomain,
    scopes: ['email', 'openid', 'profile', 'aws.cognito.signin.user.admin'],
    redirectSignIn: [`${appUrl}/dashboard`],
    redirectSignOut: [appUrl],
    responseType: 'code',
  };
}

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId: process.env.NEXT_PUBLIC_USER_POOL_ID || 'us-east-1_placeholder',
      userPoolClientId: process.env.NEXT_PUBLIC_USER_POOL_CLIENT_ID || 'placeholder_client_id',
      loginWith: loginWithConfig,
    },
  },
});

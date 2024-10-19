import React from 'react';
import { useAuth0 } from '@auth0/auth0-react';

console.log('loginbutton');

const LoginButton = () => {
  const { loginWithRedirect } = useAuth0();

  return (
    <button onClick={() => loginWithRedirect()}>
      Iniciar sesión
    </button>
  );
};

export default LoginButton;

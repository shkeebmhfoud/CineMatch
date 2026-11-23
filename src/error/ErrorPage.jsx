import React, { useEffect } from "react";
import { useRouteError } from "react-router";

const ErrorPage = () => {
  const error = useRouteError();

  return (
    <div className="w-full h-full flex items-center justify-center bg-surface-container-low">
      <h1>{error.code}</h1>
      <p>{error.message}</p>
    </div>
  );
};

export default ErrorPage;

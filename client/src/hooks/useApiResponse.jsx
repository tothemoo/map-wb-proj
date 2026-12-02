import { useState } from "react";

const useApiResponse = () => {
  const [responseState, setResponseState] = useState({
    data: "",
    loading: false,
    error: null,
  });

  const apiResponse = async ({ url }) => {
    setResponseState({
      data: "",
      loading: true,
      error: null,
    });

    try {
      const response = await fetch(url);

      if (!response.ok) {
        throw new Error("Failed to fetch district boundaries");
      }

      const data = await response.json();

      setResponseState({
        data,
        loading: false,
        error: null,
      });
    } catch (error) {
      setResponseState({
        data: "",
        loading: false,
        error: error.message,
      });
    }
  };

  return {
    ...responseState,
    apiResponse,
  };
};

export default useApiResponse;

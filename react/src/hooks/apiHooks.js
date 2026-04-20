import { useEffect, useState } from "react";
import { fetchData } from "../utils/fetchData";

const useMedia = (loadMedia = true) => {
  const [mediaArray, setMediaArray] = useState([]);
  useEffect(() => {
    const getMedia = async () => {
      try {
        // hae mediat
        const mediaItems = await fetchData(
          import.meta.env.VITE_MEDIA_API + "/media",
        );
        // hae medioihin käyttäjätiedot
        const mediaWithUsers = await Promise.all(
          mediaItems.map(async (item) => {
            const user = await fetchData(
              import.meta.env.VITE_AUTH_API + "/users/" + item.user_id,
            );
            item.username = user.username;
            return item;
          }),
        );

        console.log(mediaWithUsers);

        setMediaArray(mediaWithUsers);
      } catch (error) {
        console.error("fetchData: " + error.message);
      }
    };
    if (loadMedia) {
      getMedia();
    }
  }, []);
  return { mediaArray };
};

const useUser = () => {
  const postUser = async (inputs) => {
    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(inputs),
    };

    return await fetchData(import.meta.env.VITE_AUTH_API + "/users", options);
  };
  const checkUser = async (username) => {
    return await fetchData(
      import.meta.env.VITE_AUTH_API + "/users/username/" + username,
    );
  };

  const getUserByToken = async (token) => {
    const options = {
      headers: {
        'Authorization': "Bearer " + token,
      },
    };
    return await fetchData(
      import.meta.env.VITE_AUTH_API + "/users/token",
      options,
    );
  };

  const checkEmail = async (email) => {
    return await fetchData(
      import.meta.env.VITE_AUTH_API + "/users/email/" + email,
    );
  };
  return { postUser, checkUser, getUserByToken, checkEmail };
};

const useAuthentication = () => {
  const postLogin = async (inputs) => {
    const fetchOptions = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(inputs),
    };
    const loginResult = await fetchData(
      import.meta.env.VITE_AUTH_API + "/auth/login",
      fetchOptions,
    );
    return loginResult;
  };
  return { postLogin };
};

export { useMedia, useUser, useAuthentication };

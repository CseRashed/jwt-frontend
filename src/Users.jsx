import React, { useEffect, useState } from 'react';

export default function Users() {
  const [user, setUser] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL;
  useEffect(() => {
    const fetchUser = async () => {
      // step:1 get Token to localStorage
      let token = localStorage.getItem('token');
        setUser('')
        //step:2 get user with token
      let res = await fetch(`${API_URL}/user`, {
        method: 'GET',
        headers: {
          authorization: `Bearer ${token}`,
        },
        credentials: 'include',
      });

      // step:3 if access token expire (403)
      if (res.status === 403) {
       // step:4 hit the refreshToken route
        const refreshRes = await fetch(`${API_URL}/refreshToken`, {
          method: 'POST',
          credentials: 'include', //use for send cookie to backend
        });

        // step:5 refresh token expired → logout
        if (refreshRes.status === 403 || refreshRes.status === 401) {
          localStorage.removeItem('token');
          setUser('Session expired. Please login again.');
          return;
        }

        const nesAccessToken = await refreshRes.json(); //catch the newAccessToken

        token = nesAccessToken.token;
        if(token){ //step:6 if new access Token and set the localStorage
            localStorage.setItem('token', token);
        }

        // step:7 again request with new Access token
        res = await fetch(`${API_URL}/user`, {
          method: 'GET',
          headers: {
            authorization: `Bearer ${token}`,
          },
          credentials: 'include',
        });
      }

      const data = await res.json();
      //store the data 
      setUser(data.message);
    };
 //infinite loop
    fetchUser();

  }, []);

  return (
    <div>
      <h1>{user}</h1>
    </div>
  );
}

import { useResource } from "../api";
import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = () => {
  const { data, loading, error } = useResource("/me");
  if (loading) return <p>Checking session...</p>;
  if (error || !data?.user) {
    return <p role="alert">Unable to verify session. Please reload.</p>;
  }

  return (
    <>
      <TopBar user={data.user} />
      <Dashboard user={data.user} />
    </>
  );
};

export default Home;

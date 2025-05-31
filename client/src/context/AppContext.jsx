import React, { useEffect, useState } from "react";
import { createContext } from "react";
import { jobsData } from "../assets/assets";

export const AppContext = createContext();
export const AppContextProvider = ({ children }) => {
  const [searchFilter, setSearchFilter] = React.useState({
    title: "",
    location: "",
  });

  const [isSearched, setIsSearched] = React.useState(false);

  const [jobs, setJobs] = React.useState([]);

  const [showRecruiterLogin, setShowRecruiterLogin] = useState(false);

  const fetchJobs = async () => {
    setJobs(jobsData);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const Value = {
    // Define any state or functions you want to provide to the context
    searchFilter,
    setSearchFilter,
    isSearched,
    setIsSearched,
    jobs,
    setJobs,
    showRecruiterLogin,
    setShowRecruiterLogin,
  };

  return <AppContext.Provider value={Value}>{children}</AppContext.Provider>;
};

import { useState } from "react";

import Auth from "./Auth";

import ResumeAnalyzer from "./ResumeAnalyzer";


function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return (

    <div>

      {isLoggedIn ? (

        <ResumeAnalyzer />

      ) : (

        <Auth setIsLoggedIn={setIsLoggedIn} />

      )}

    </div>
  );
}

export default App;
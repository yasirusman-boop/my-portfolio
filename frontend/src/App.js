import React, { useEffect, useState } from "react";

function App() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/profile/")
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error("Error fetching profile:", err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>My Portfolio</h1>
      {profile ? (
        <>
          <h2>{profile.name}</h2>
          <p>{profile.role}</p>
          <p>{profile.bio}</p>
        </>
      ) : (
        <p>Loading profile...</p>
      )}
    </div>
  );
}

export default App;

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config/api";

function GoogleSuccess() {
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/auth/home`, {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Not authenticated");
        return res.json();
      })
      .then((data) => {
        const user = {
          ...data.user,
          username: data.user.username || data.user.email,
        };
        sessionStorage.setItem("user", JSON.stringify(user));

        window.dispatchEvent(new Event("user-login"));
        navigate("/home", { replace: true });
      })
      .catch(() => {
        navigate("/login?error=google", { replace: true });
      });
  }, []);

  return <div>Logging in with Google...</div>;
}

export default GoogleSuccess;

import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { useAuthStore } from "@/features/auth/store/authStore";

export default function OAuthSuccessPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const token = params.get("token");

    if (!token) {
      navigate("/signin");
      return;
    }

    localStorage.setItem("jwt_token", token);

    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/auth/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data);

        navigate("/dashboard/home");
      } catch (err) {
        navigate("/signin");
      }
    };

    fetchUser();
  }, []);

  return <p>Signing you in...</p>;
}
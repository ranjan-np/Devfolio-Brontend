import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "@/features/auth/services/auth.service";
import { useAuthStore } from "@/features/auth/store/authStore";
import { GitBranch } from "lucide-react";

const SignInPage = () => {
  useEffect(() => {
    document.title = "Sign In";
  }, []);

  const [_, setToast] = useState({ show: false, message: "" });

  const setUser = useAuthStore((s) => s.setUser);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigateTo = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.email || !formData.password) return;

    try {
      const response = await login(formData.email, formData.password);
      localStorage.setItem("user", JSON.stringify(response.data.user));
      setUser(response.data.user);
      const { token, message } = response.data;
      localStorage.setItem("jwt_token", token);
      console.log(message);
      setToast({show: true, message: message})
      navigateTo("/dashboard/home", {
        state: { userName: formData.email, toast: message },
      });
    } catch (error) {
      console.log(error);
    }
    // finally {
    //   setShow(false)
    // }
  };

  return (
    <>
      <div className="flex h-[99vh] items-center justify-center">
        <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-lg">
          <h2 className="text-primary-light-800 mb-6 text-center text-2xl font-semibold">
            Sign In
          </h2>

          <button
            onClick={() =>
              (window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/github`)
            }
            className="bg-surface-2-base-light dark:bg-surface-2-base-dark dark:hover:bg-background-base-dark hover:bg-secondary-base-light shadow-secondary-base-light border-muted-base-light/50 mb-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-2 transition-all duration-200"
          >
            <span>
              <GitBranch size={16} />
            </span>
            <span>Continue with github</span>
          </button>

          <div className="flex justify-center">- or -</div>

          <form>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="text-primary-light-600 block text-sm font-medium"
              >
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="border-primary-light-300 focus:ring-primary-light-700 mt-2 w-full rounded-md border px-4 py-2 text-black focus:ring-2 focus:outline-none"
                placeholder="your-email.com"
              />
            </div>

            <div className="mb-6">
              <label
                htmlFor="password"
                className="text-primary-light-600 block text-sm font-medium"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="border-primary-light-300 focus:ring-primary-light-700 mt-2 w-full rounded-md border px-4 py-2 text-black focus:ring-2 focus:outline-none"
                placeholder="••••••••"
              />
            </div>

            <button
              onClick={handleSubmit}
              type="submit"
              className="bg-primary-light-600 hover:bg-primary-light-700 w-full cursor-pointer rounded-md px-4 py-2 text-white transition-all duration-200"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-primary-light-600 text-sm">
              Don't have an account?&nbsp;
              <Link
                to={"/signup"}
                className="text-primary-light-700 hover:text-primary-light-700 hover:underline"
              >
                Sign Up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignInPage;

import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { register } from "@/features/auth/services/auth.service";

const SignupPage = () => {
  useEffect(() => {
    document.title = "Signup";
  }, []);

  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });

  const navigateTo = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    console.log(formData);

    if (!formData.email || !formData.username || !formData.password) return;

    try {
      const response = await register(
        formData.email,
        formData.username,
        formData.password,
      );
      console.log(response.data.message);
      navigateTo("/signin");
    } catch (error) {
      console.error(error.response?.data);
    }
  };

  return (
    <>
      <div className="flex h-[99vh] items-center justify-center">
        <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-lg">
          <h2 className="text-primary-light-800 mb-6 text-center text-2xl font-semibold">
            Signup
          </h2>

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
                className="border-primary-light-300 focus:ring-primary-light-700 mt-2 w-full rounded-md border px-4 py-2 text-black focus:ring-2 focus:outline-none"
                placeholder="your-email.com"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="username"
                className="text-primary-light-600 block text-sm font-medium"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                className="border-primary-light-300 focus:ring-primary-light-700 mt-2 w-full rounded-md border px-4 py-2 text-black focus:ring-2 focus:outline-none"
                placeholder="username"
                required
                value={formData.username}
                onChange={(e) =>
                  setFormData({ ...formData, username: e.target.value })
                }
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="password"
                className="text-primary-light-600 block text-sm font-medium"
              >
                Password
              </label>
              <input
                type="password"
                id="password"
                className="border-primary-light-300 focus:ring-primary-light-700 mt-2 w-full rounded-md border px-4 py-2 text-black focus:ring-2 focus:outline-none"
                placeholder="••••••••"
                required
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
              />
            </div>

            <button
              onClick={handleSubmit}
              className="bg-primary-light-700 hover:bg-primary-light-700 w-full cursor-pointer rounded-md px-4 py-2 text-white focus:outline-none"
            >
              Sign up
            </button>
          </form>

          <div className="mt-4 text-center">
            <p className="text-primary-light-600 text-sm">
              Don't have an account?&nbsp;
              <Link
                to={"/signin"}
                className="text-primary-light-700 hover:text-primary-light-700"
              >
                log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default SignupPage;

//React
import { useState } from "react";

//RTK Query
import { useLoginMutation } from "@/redux/services/admin/authApi";

//React Router
import { useNavigate } from "react-router";


//Toast
import toast from "react-hot-toast";

export const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginMutation] = useLoginMutation();

  const handleSubmit = async () => {
    if (!email.trim() || !password.trim()) {
      toast.error("All fields are required");
      return;
    }

    try {
      const res = await loginMutation({
        email, password
      }).unwrap();

      localStorage.setItem("token", res.token);
      navigate("/admin", {replace:true});

    } catch (error) {
      console.log(error);
      toast.error(error?.data?.message);
    }

  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Admin Login</h1>
          <p className="text-gray-500 mt-2">
            Admin panelə daxil olmaq üçün hesab məlumatlarınızı yazın
          </p>
        </div>

        <form className="mt-8 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              onInput={({ target }) => setEmail(target.value)}
              type="email"
              placeholder="admin@example.com"
              className="w-full h-12 px-4 rounded-xl border border-gray-300 outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              onInput={({ target }) => setPassword(target.value)}
              type="password"
              placeholder="••••••••"
              className="w-full h-12 px-4 rounded-xl border border-gray-300 outline-none focus:border-red-400 focus:ring-4 focus:ring-red-100 transition"
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input type="checkbox" className="accent-red-500" />
              Remember me
            </label>

            <button
              type="button"
              className="text-red-500 hover:text-red-600 transition"
            >
              Forgot password?
            </button>
          </div>

          <button
            onClick={handleSubmit}
            type="button"
            className="w-full h-12 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition shadow-md"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          Only authorized admins can access this panel.
        </div>
      </div>
    </div>
  );
};
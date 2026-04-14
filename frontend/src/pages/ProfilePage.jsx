import { useEffect, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import API from "../api/client";

function ProfilePage() {
  const [profileForm, setProfileForm] = useState({
    username: "",
    email: "",
    bank_name: "",
    branch_name: "",
  });

  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    new_password: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await API.get("/auth/me");
        setProfileForm({
          username: res.data.username,
          email: res.data.email,
          bank_name: res.data.bank_name,
          branch_name: res.data.branch_name,
        });
      } catch (error) {
        console.log(error);
      }
    };

    loadProfile();
  }, []);

  const handleProfileChange = (e) => {
    setProfileForm({
      ...profileForm,
      [e.target.name]: e.target.value,
    });
  };

  const handlePasswordChange = (e) => {
    setPasswordForm({
      ...passwordForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put("/auth/profile", profileForm);

      localStorage.setItem("admin_email", res.data.email);
      localStorage.setItem("admin_username", res.data.username);
      localStorage.setItem("bank_name", res.data.bank_name);
      localStorage.setItem("branch_name", res.data.branch_name);

      alert("Profile updated successfully");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.detail || "Profile update failed");
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put("/auth/change-password", passwordForm);
      alert(res.data.message);
      setPasswordForm({
        current_password: "",
        new_password: "",
      });
    } catch (error) {
      alert(error.response?.data?.detail || "Password update failed");
    }
  };

  return (
    <AppLayout
      title="Profile and Settings"
      subtitle="Manage your admin details, bank information, branch details, and password settings."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Edit Profile</h3>

          <form className="mt-6 space-y-5" onSubmit={handleProfileSubmit}>
            <input
              name="username"
              value={profileForm.username}
              onChange={handleProfileChange}
              placeholder="Username"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
            />

            <input
              name="email"
              value={profileForm.email}
              onChange={handleProfileChange}
              placeholder="Email"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
            />

            <input
              name="bank_name"
              value={profileForm.bank_name}
              onChange={handleProfileChange}
              placeholder="Bank Name"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
            />

            <input
              name="branch_name"
              value={profileForm.branch_name}
              onChange={handleProfileChange}
              placeholder="Branch Name"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
            />

            <button className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-black">
              Save Profile
            </button>
          </form>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Change Password</h3>

          <form className="mt-6 space-y-5" onSubmit={handlePasswordSubmit}>
            <input
              name="current_password"
              type="password"
              value={passwordForm.current_password}
              onChange={handlePasswordChange}
              placeholder="Current Password"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
            />

            <input
              name="new_password"
              type="password"
              value={passwordForm.new_password}
              onChange={handlePasswordChange}
              placeholder="New Password"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
            />

            <button className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-black">
              Update Password
            </button>
          </form>
        </div>
      </div>
    </AppLayout>
  );
}

export default ProfilePage;
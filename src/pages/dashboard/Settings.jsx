import { useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import "./dashboard.css";

export default function Settings() {
  const [profile, setProfile] = useState({ name: "John Doe", email: "john@example.com" });
  const [savedProfile, setSavedProfile] = useState(profile);
  const [avatar, setAvatar] = useState(null);
  const fileRef = useRef(null);

  const dirty = profile.name !== savedProfile.name || profile.email !== savedProfile.email;

  const onAvatar = (e) => {
    const file = e.target.files?.[0];
    if (file) setAvatar(URL.createObjectURL(file));
  };

  return (
    <div className="dash-shell d-flex">
      <Sidebar />

      <main className="dash-main flex-grow-1">
        <Topbar />

        <div className="mt-4">
          <h1 className="dash-title">Settings</h1>
          <p className="dash-subtitle mb-0">Manage your account and system preferences</p>
        </div>

        <div className="card p-4 mt-4">
          <h6 className="mb-3">Profile Settings</h6>
          <div className="row g-4 align-items-center">
            <div className="col-12 col-md-auto d-flex align-items-center gap-3">
              {avatar ? (
                <img
                  src={avatar}
                  alt="Avatar"
                  className="rounded-circle object-fit-cover"
                  style={{ width: 80, height: 80 }}
                />
              ) : (
                <div
                  className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center fs-2 fw-semibold"
                  style={{ width: 80, height: 80 }}
                >
                  {(profile.name.trim()[0] || "U").toUpperCase()}
                </div>
              )}
              <button className="btn btn-outline-primary btn-sm" onClick={() => fileRef.current.click()}>
                Change Avatar
              </button>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={onAvatar} />
            </div>

            <div className="col">
              <div className="mb-3">
                <label className="form-label small mb-1" htmlFor="fullName">Full Name</label>
                <input
                  id="fullName"
                  className="form-control form-control-sm"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label small mb-1" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  className="form-control form-control-sm"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                />
              </div>
              <div className="text-end">
                <button
                  className="btn btn-primary btn-sm"
                  disabled={!dirty}
                  onClick={() => setSavedProfile(profile)}
                >
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
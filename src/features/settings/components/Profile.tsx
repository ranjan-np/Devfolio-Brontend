import { BookOpen, Palette, Save } from "lucide-react";
import React from "react";

function Profile() {
  return (
    <div>
      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark mb-5 rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="mb-4">
          <div className="text-2xl font-semibold">Profile Information</div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Update your profile information and avatar
          </p>
        </div>

        <div className="mb-4 flex items-center">
          <div className="mr-5 h-20 w-20">
            <img
              src="https://images.unsplash.com/photo-1756894256833-934a85a42df9?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt=""
              className="h-full w-full min-w-15 rounded-full object-cover object-top"
            />
          </div>
          <div>
            <div>
              <input type="file" />
            </div>
            <div className="text-sm">JPG, PNG or GIF. Max size 2MB.</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="mb-2 grid grid-cols-2 gap-5">
            <div>
              <label htmlFor="">Full Name</label>
              <input
                type="text"
                placeholder="Nexus Twixy"
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
            <div>
              <label htmlFor="">Email</label>
              <input
                type="text"
                placeholder="nexus69twixy@gmail.com"
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
          </div>
          <div>
            <div>
              <label htmlFor="">Bio</label>
              <input
                type="text"
                placeholder="Simple Introduction..."
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
          </div>
        </div>

        <div>
          <button className="bg-accent-2-base-light dark:bg-accent-2-base-dark text-text-base-dark dark:text-text-base-light shadow-accent-2-base-dark dark:shadow-accent-2-base-light hover:border-cream-base-light dark:hover:border-cream-base-dark flex items-center gap-2.5 rounded border border-transparent px-5 py-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <span>
              <Save size={20} />
            </span>
            <span>Save Changes</span>
          </button>
        </div>
      </div>

      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="mb-4">
          <div className="text-2xl font-semibold">Appearance</div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Customize the appearance of your workspace
          </p>
        </div>

        <div className="flex items-center justify-between transition-all duration-200">
          <div>
            <div className="text-sm font-semibold">Theme</div>
            <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
              Choose your preferred theme
            </div>
          </div>
          <div>
            <Palette />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

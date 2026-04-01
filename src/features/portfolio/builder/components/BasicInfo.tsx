import React from "react";

function BasicInfo({ profile, setProfile }) {
  if (!profile || !profile.profileInfo || !profile.contactAndSocialLinks) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
          <div className="mb-4">
            <div className="text-2xl font-semibold">Profile Information</div>
            <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
              Basic information that will appear on your public profile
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
                <label htmlFor="changeAvatar" className="">
                  Change Avatar
                </label>
                {/* <input
                  id="changeAvatar"
                  type="file"
                  value={profile.profileInfo.profileImg}
                  placeholder="hello"
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      profileInfo: {
                        ...prev.profileInfo,
                        profileImg: e.target.value,
                      },
                    }))
                  }
                  className="hidden"
                /> */}
              </div>
              <div className="text-sm">JPG, PNG or GIF. Max size 2MB.</div>
            </div>
          </div>

          <div>
            <div className="mb-4 grid grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullname">Full Name</label>
                <input
                  type="text"
                  value={profile.profileInfo.fullName}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      profileInfo: {
                        ...prev.profileInfo,
                        fullName: e.target.value,
                      },
                    }))
                  }
                  className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
                />
              </div>
              <div>
                <label htmlFor="professionaltitle">Professional Title</label>
                <input
                  type="text"
                  value={profile.profileInfo.professionalTitle}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      profileInfo: {
                        ...prev.profileInfo,
                        professionalTitle: e.target.value,
                      },
                    }))
                  }
                  className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
                />
              </div>
            </div>
            <div>
              <div className="mb-4">
                <label htmlFor="bio">Bio</label>
                <textarea
                  value={profile.profileInfo.bio}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      profileInfo: {
                        ...prev.profileInfo,
                        bio: e.target.value,
                      },
                    }))
                  }
                  name=""
                  id=""
                  className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
                />
              </div>
            </div>
            <div>
              <div>
                <label htmlFor="location">Location</label>
                <input
                  type="text"
                  value={profile.profileInfo.location}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      profileInfo: {
                        ...prev.profileInfo,
                        location: e.target.value,
                      },
                    }))
                  }
                  className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
          <div className="mb-4">
            <div className="text-2xl font-semibold">Contact & Social Links</div>
            <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
              Add your contact information and social media profiles
            </p>
          </div>

          <div>
            <div className="mb-4">
              <label htmlFor="email">Email</label>
              <input
                type="text"
                value={profile.contactAndSocialLinks.email}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    contactAndSocialLinks: {
                      ...prev.contactAndSocialLinks,
                      email: e.target.value,
                    },
                  }))
                }
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="website">Website</label>
              <input
                type="text"
                value={profile.contactAndSocialLinks.website}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    contactAndSocialLinks: {
                      ...prev.contactAndSocialLinks,
                      website: e.target.value,
                    },
                  }))
                }
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="github">Github</label>
              <input
                type="text"
                value={profile.contactAndSocialLinks.github}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    contactAndSocialLinks: {
                      ...prev.contactAndSocialLinks,
                      github: e.target.value,
                    },
                  }))
                }
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="linkedin">LinkedIn</label>
              <input
                type="text"
                value={profile.contactAndSocialLinks.linkedIn}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    contactAndSocialLinks: {
                      ...prev.contactAndSocialLinks,
                      linkedIn: e.target.value,
                    },
                  }))
                }
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
            <div className="mb-4">
              <label htmlFor="twitter">Twitter</label>
              <input
                type="text"
                value={profile.contactAndSocialLinks.twitter}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    contactAndSocialLinks: {
                      ...prev.contactAndSocialLinks,
                      twitter: e.target.value,
                    },
                  }))
                }
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BasicInfo;

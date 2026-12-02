import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Profile",
};

const ProfilePage = () => {
  return (
    <div className="flex justify-center items-center text-center min-h-screen">
      Profile - All right!
    </div>
  );
};

export default ProfilePage;

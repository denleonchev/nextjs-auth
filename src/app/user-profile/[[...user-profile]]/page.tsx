import { UserProfile } from "@clerk/nextjs";
import Image from "next/image";

export default function UserProfilePage() {
  return (
    <div className="flex align-items-center justify-center">
      <UserProfile />
    </div>
  );
}

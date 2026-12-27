import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-dvh justify-center px-7 py-20 sm:items-center sm:px-8">
      <div className="w-full max-w-sm">
        <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-12 flex flex-col gap-5">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard id={link.id} title={link.title} url={link.url} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

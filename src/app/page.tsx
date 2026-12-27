import LinkCard from "@/components/LinkCard";
import ProfileHeader from "@/components/ProfileHeader";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="relative w-full max-w-sm rounded-3xl border-2 border-stone-800 bg-white px-6 pb-12 pt-16 dark:border-stone-600 dark:bg-stone-900">
        <div className="absolute right-3 top-3">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-10 flex flex-col gap-6">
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

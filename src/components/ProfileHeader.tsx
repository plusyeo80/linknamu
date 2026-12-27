import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={176}
          height={176}
          priority
          className="h-44 w-44 rounded-2xl object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-44 w-44 items-center justify-center rounded-2xl bg-emerald-700 text-5xl font-bold text-white"
        >
          {Array.from(name)[0]}
        </div>
      )}
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-2 break-keep text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}

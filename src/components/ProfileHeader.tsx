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
          width={144}
          height={144}
          priority
          className="profile-photo h-36 w-36 rounded-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="profile-photo flex h-36 w-36 items-center justify-center rounded-full bg-orange-800 text-5xl font-semibold text-white"
        >
          {Array.from(name)[0]}
        </div>
      )}
      <h1 className="mt-7 text-[1.75rem] font-bold leading-tight tracking-tight">{name}</h1>
      <p className="mt-3 break-keep text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-300">{bio}</p>
    </header>
  );
}

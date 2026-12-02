import Link from "next/link";
import Image from "next/image";
import { PAGES } from "@/config/pages.config";
import type { ITweet } from "@/shared/tweet.interface";

interface Props {
  tweet: ITweet;
}

const Tweet = ({ tweet }: Props) => {
  return (
    <div className="border border-white/12 rounded-xl p-4 bg-black text-white/80 shadow-md">
      <div className="flex items-center gap-3 mb-2">
        <Image
          src="/icons/x-twitter.svg"
          alt="X logo"
          width={24}
          height={24}
          priority
        />

        {/* <Link href="/profile/" className="font-semibold"> */}
        <Link href={PAGES.PROFILE(tweet.author)} className="font-semibold">
          @{tweet.author}
        </Link>
        <p className="text-white/70">{tweet.text}</p>
      </div>
    </div>
  );
};

export default Tweet;

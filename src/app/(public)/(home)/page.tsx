import { TWEETS } from "@/shared/data/tweets.data";
import Tweet from "./Tweet";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center px-4 py-8 dark:bg-black">
      {/* <main className="w-full max-w-xl"> */}
      <div className="w-full max-w-xl">
        <div className="space-y-6">
          {TWEETS.map((tweet) => (
            <Tweet key={`${tweet.id}${tweet.author}`} tweet={tweet} />
          ))}
        </div>
      </div>
      {/* </main> */}
    </div>
  );
}
// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center dark:bg-black">
//       <main className="">
//         <Tweet tweet={{ author: "Sammy", text: "All rights!" }} />
//       </main>
//     </div>
//   );
// }

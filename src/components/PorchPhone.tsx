import Image from "next/image";

type PorchPhoneScreen = "discover" | "feed" | "compose";

const discoverCircles = [
  {
    name: "The Front Porch",
    note: "General conversation and check-ins",
    image: "/images/porch/circle-front-porch.jpg",
  },
  {
    name: "Young Adults",
    note: "School, work, and figuring things out",
    image: "/images/porch/circle-young-adults.jpg",
  },
  {
    name: "Student Athletes",
    note: "A circle for student-athletes",
    image: "/images/porch/circle-student-athletes.jpg",
  },
] as const;

const feedPosts = [
  {
    circle: "The Front Porch",
    name: "Oak & Ivy",
    body: "Checking in after a long week. Glad this space is here.",
  },
  {
    circle: "Wins This Week — The Porch",
    name: "BlueJay42",
    body: "Small win: I took a walk before dinner.",
  },
  {
    circle: "Young Adults",
    name: "NorthStar",
    body: "Anyone else balancing school and a first job?",
  },
] as const;

export function PorchPhone({
  screen,
  className = "",
  priority = false,
}: {
  screen: PorchPhoneScreen;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border-[8px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_28px_60px_rgba(4,34,104,0.22)] ${className}`}
    >
      <div className="absolute left-1/2 top-0 z-10 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#1a1a1a]" />
      <div className="min-h-[28rem] bg-[#F4F8FF] pt-6">
        {screen === "discover" ? <DiscoverScreen priority={priority} /> : null}
        {screen === "feed" ? <FeedScreen /> : null}
        {screen === "compose" ? <ComposeScreen /> : null}
      </div>
    </div>
  );
}

function DiscoverScreen({ priority }: { priority: boolean }) {
  return (
    <div className="px-3 pb-4">
      <div className="-mx-3 -mt-6 mb-3 bg-navy px-3 pb-3 pt-2 text-white">
        <p className="text-center text-[11px] font-semibold">The Porch</p>
      </div>
      <div className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-navy/5">
        <Image
          src="/images/porch/porch-icon.png"
          alt=""
          width={36}
          height={36}
          priority={priority}
          className="h-8 w-8 rounded-lg"
        />
        <div>
          <p className="font-display text-sm text-navy-deep">The Porch</p>
          <p className="text-[10px] text-navy/60">LoveJoy&apos;s peer community space</p>
        </div>
      </div>
      <div className="mt-2 rounded-full bg-white px-3 py-1.5 text-[10px] text-navy/45 ring-1 ring-navy/5">
        Search circles, topics, or posts...
      </div>
      <div className="mt-3 flex gap-1.5">
        {["Discover", "For You", "My Circles"].map((tab, index) => (
          <span
            key={tab}
            className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              index === 0 ? "bg-navy text-white" : "bg-white text-navy/70"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="mt-2 flex items-center justify-between rounded-full bg-navy px-3 py-1.5">
        <span className="text-[10px] text-white/80">What&apos;s on your mind?</span>
        <span className="rounded-full bg-gold px-2 py-0.5 text-[9px] font-semibold text-navy-deep">
          Create post
        </span>
      </div>
      <p className="mt-4 text-[11px] font-semibold text-navy-deep">
        Featured Circles
      </p>
      <div className="mt-2 space-y-2">
        {discoverCircles.map((circle) => (
          <div
            key={circle.name}
            className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-navy/5"
          >
            <Image
              src={circle.image}
              alt=""
              width={48}
              height={48}
              className="h-11 w-11 rounded-xl object-cover"
            />
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-navy-deep">
                {circle.name}
              </p>
              <p className="truncate text-[10px] text-navy/60">{circle.note}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[9px] text-navy/45">
        Demonstration of the Porch app
      </p>
    </div>
  );
}

function FeedScreen() {
  return (
    <div className="px-3 pb-4">
      <p className="font-display text-sm text-navy-deep">For You</p>
      <div className="mt-2 rounded-2xl bg-white px-3 py-2 text-[11px] text-navy/55 ring-1 ring-navy/5">
        What&apos;s on your mind?
      </div>
      <div className="mt-3 space-y-2">
        {feedPosts.map((post) => (
          <article
            key={post.name}
            className="rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-navy/5"
          >
            <p className="text-[9px] font-semibold uppercase tracking-[0.12em] text-navy/45">
              {post.circle}
            </p>
            <p className="mt-1 text-[11px] font-semibold text-navy-deep">
              {post.name}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-navy/80">
              {post.body}
            </p>
          </article>
        ))}
      </div>
      <p className="mt-3 text-center text-[9px] text-navy/45">
        Fictional demonstration posts
      </p>
    </div>
  );
}

function ComposeScreen() {
  return (
    <div className="px-3 pb-4">
      <p className="font-display text-sm text-navy-deep">New post</p>
      <p className="mt-3 text-[10px] font-semibold text-navy/55">Posting in</p>
      <div className="mt-1 rounded-xl bg-white px-3 py-2 text-[11px] font-semibold text-navy-deep ring-1 ring-navy/5">
        The Front Porch
      </div>
      <div className="mt-3 min-h-[9rem] rounded-2xl bg-white px-3 py-3 text-[12px] text-navy/45 ring-1 ring-navy/5">
        What&apos;s on your mind?
        <p className="mt-8 text-center text-[10px] text-navy/40">
          Share as much or as little as you feel comfortable.
        </p>
      </div>
      <div className="mt-4 rounded-full bg-gold px-3 py-2 text-center text-[11px] font-semibold text-navy-deep">
        Post
      </div>
      <p className="mt-3 text-center text-[9px] text-navy/45">
        Demonstration of post creation
      </p>
    </div>
  );
}

// Replace with your email address
const email = "hello@notasalaryman.com";

const socials = [
  { name: "Instagram", url: "https://instagram.com/notasalaryman" },
  { name: "TikTok", url: "https://tiktok.com/@notasalaryman" },
  { name: "YouTube", url: "https://youtube.com/@notasalaryman" },
];

const button =
  "rounded-full border border-white/30 px-6 py-3 text-sm backdrop-blur-md transition-colors hover:bg-white hover:text-black";

export default function Home() {
  return (
    <main
      className="relative flex min-h-screen items-center justify-center bg-cover bg-center px-6"
      style={{ backgroundImage: "url('/default-bg.jpg')" }}
    >
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 flex w-full max-w-xs flex-col text-center text-white">
        <h1 className="mb-10 text-3xl font-medium tracking-tight sm:text-4xl">
          not a salaryman
        </h1>

        <nav aria-label="Social media" className="flex flex-col gap-3">
          {socials.map((social) => (
            <a key={social.name} href={social.url} className={`${button} bg-white/10`}>
              {social.name}
            </a>
          ))}
        </nav>

        <a href={`mailto:${email}`} className="mt-8 text-sm text-white/80 underline underline-offset-4 hover:text-white">
          Contact me
        </a>
      </div>
    </main>
  );
}

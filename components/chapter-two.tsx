import Image from "next/image";

export function ChapterTwo() {
  return (
    <section aria-labelledby="chapter-two-title" className="px-4 py-6 sm:px-6">
      <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-gold/30 bg-black shadow-[0_0_40px_rgba(212,175,55,0.12)]">
        <Image
          src="/images/chapter-02-rising.webp"
          alt="Three shadow Yodhas rising in smoke around a glowing gada"
          width={1200}
          height={768}
          className="h-64 w-full object-cover object-center opacity-90 sm:h-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-center sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.35em] text-gold">
            Chapter 02
          </p>
          <h2
            id="chapter-two-title"
            className="mt-2 text-2xl font-black uppercase tracking-wide text-white sm:text-3xl"
          >
            More Yodhas are rising
          </h2>
          <p className="mt-2 text-sm text-white/75">Coming soon</p>
        </div>
      </div>
    </section>
  );
}

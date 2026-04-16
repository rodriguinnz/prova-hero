import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      <div className="relative mx-auto max-w-7xl min-h-screen flex items-center overflow-hidden">

        <div className="w-1/2 p-12 z-20"> 
          <div className="inline-block ">
            <h1 className="leading-[0.82] text-5xl md:text-6xl lg:text-9xl font-bold">
                No Pain
              <br />
                No Gain
            </h1>
          </div>

          <p className="mt-6 max-w-md text-zinc-400">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          <div className="mt-10 flex gap-4">
            <a
              className="inline-flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-md font-medium shadow"
              
            >
              Saiba mais
            </a>
            <a
              className="inline-flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 text-zinc-100 px-6 py-3 rounded-md border border-zinc-700 font-medium"
              
            >
              Planos
            </a>
          </div>
        </div>

        <div className="w-1/2 relative h-screen">
          <Image
            src="/Hero.png"
            alt="Hero"
            fill
            className="relative z-10 w-full md:w-[80%] lg:w-[100%]"
          />
          <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
}

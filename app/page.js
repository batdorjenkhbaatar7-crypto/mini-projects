import Counter from "./components/Counter";
import Light from "./components/Light";
import SecretMessage from "./components/SecretMessage";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f3f4fa] px-5 py-12">
      <h2 className="mb-10 text-center text-3xl font-bold text-slate-800">
        useState
      </h2>

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
        <Counter />

        <Light />

        <SecretMessage />
      </div>
    </main>
  );
}

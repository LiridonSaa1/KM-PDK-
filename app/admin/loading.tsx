/* Shfaqet menjëherë sa klikohet një faqe e panelit, derisa të vijnë të dhënat */
export default function Loading() {
  return (
    <main className="w-full space-y-6 px-4 py-6 sm:px-6 md:py-8 lg:px-8 xl:px-10" aria-busy="true" aria-label="Duke u ngarkuar">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-line" />
      <div className="h-4 w-96 max-w-full animate-pulse rounded bg-line/70" />
      <div className="h-64 animate-pulse rounded-2xl border border-line bg-white" />
    </main>
  );
}

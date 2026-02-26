export default function Loading() {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-void">
      <div className="space-y-4 text-center">
        <p className="font-heading text-3xl text-silk tracking-wide">
          HAVEN <span className="text-gold">&</span> CO.
        </p>
        <div className="flex gap-1 justify-center">
          <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse" />
          <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse [animation-delay:0.2s]" />
          <span className="w-1.5 h-1.5 bg-gold rounded-full animate-pulse [animation-delay:0.4s]" />
        </div>
      </div>
    </div>
  );
}

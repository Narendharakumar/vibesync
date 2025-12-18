
export default function ButterflyBG() {
  return (
    <div className="fixed inset-0 -z-10 bg-gradient-to-br from-black via-blue-950 to-black">
      <div className="absolute inset-0 flex items-center justify-center opacity-20">
        <img src="/logo.svg" className="w-96" />
      </div>
    </div>
  )
}

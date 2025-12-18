
export default function Navbar() {
  return (
    <nav className="flex justify-between px-8 py-4 border-b border-blue-900">
      <h1 className="text-2xl text-blue-500 font-bold">VibeSync</h1>
      <div className="space-x-4">
        <a href="/feed">Feed</a>
        <a href="/chat">Chat</a>
        <a href="/rooms">Rooms</a>
        <a href="/auth/login" className="text-blue-400">Login</a>
      </div>
    </nav>
  )
}

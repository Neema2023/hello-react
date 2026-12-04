export default function ProfileHeader({ name, role, city, bio, photo }) {
  return (
    <header className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
      <img
        src={photo}
        alt={`Portrait of ${name}`}
        className="h-24 w-24 rounded-full object-cover"
      />
      <div className="space-y-1">
        <h1 className="text-3xl font-bold text-slate-900">{name}</h1>
        <p className="text-lg text-slate-600">{role}</p>
        <p className="text-sm text-slate-500">{city}</p>
        <p className="pt-2 text-slate-700">{bio}</p>
      </div>
    </header>
  );
}
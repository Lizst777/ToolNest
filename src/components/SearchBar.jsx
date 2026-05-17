export function SearchBar({ value, onChange }) {
  return (
    <label className="relative block w-full lg:max-w-md">
      <span className="sr-only">搜索工具</span>
      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
        /
      </span>
      <input
        className="h-12 w-full rounded-2xl border border-zinc-200 bg-zinc-50 pl-10 pr-4 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:ring-4 focus:ring-zinc-100"
        onChange={(event) => onChange(event.target.value)}
        placeholder="搜索名称、标签或简介"
        type="search"
        value={value}
      />
    </label>
  )
}

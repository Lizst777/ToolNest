export function Navbar({ favoriteCount }) {
  return (
    <header className="sticky top-0 z-20 border-b border-zinc-200/70 bg-white/85 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="/" className="flex items-center gap-3" aria-label="ToolNest">
          <span className="grid size-9 place-items-center rounded-2xl border border-zinc-200 bg-zinc-950 text-sm font-semibold text-white shadow-sm">
            TN
          </span>
          <span className="text-base font-semibold tracking-tight">
            ToolNest
          </span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-zinc-500 sm:flex">
          <a className="transition hover:text-zinc-950" href="#tools">
            工具库
          </a>
          <a className="transition hover:text-zinc-950" href="#categories">
            分类
          </a>
          <a className="transition hover:text-zinc-950" href="#favorites">
            收藏
          </a>
        </div>

        <div
          className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm text-zinc-600 shadow-sm"
          id="favorites"
        >
          已收藏 {favoriteCount}
        </div>
      </nav>
    </header>
  )
}

export function ToolCard({ isFavorite, onToggleFavorite, tool }) {
  return (
    <article className="group flex min-h-80 flex-col rounded-[1.75rem] border border-zinc-200 bg-white p-6 shadow-[0_18px_50px_rgba(24,24,27,0.06)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(24,24,27,0.1)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-500">{tool.category}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950">
            {tool.name}
          </h3>
        </div>
        <button
          aria-pressed={isFavorite}
          className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
            isFavorite
              ? 'border-amber-200 bg-amber-50 text-amber-700'
              : 'border-zinc-200 bg-white text-zinc-500 hover:border-zinc-300 hover:text-zinc-950'
          }`}
          onClick={() => onToggleFavorite(tool.id)}
          type="button"
        >
          {isFavorite ? '已收藏' : '收藏'}
        </button>
      </div>

      <p className="mt-5 flex-1 leading-7 text-zinc-600">{tool.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tool.tags.map((tag) => (
          <span
            className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-500"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-zinc-100 pt-5">
        <div>
          <p className="text-xs text-zinc-400">推荐指数</p>
          <p className="mt-1 text-lg font-semibold text-zinc-950">
            {tool.rating.toFixed(1)}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-zinc-400">价格</p>
          <p className="mt-1 text-sm font-medium text-zinc-700">
            {tool.isFree ? '免费可用' : '付费工具'}
          </p>
        </div>
      </div>

      <a
        className="mt-5 inline-flex h-11 items-center justify-center rounded-2xl bg-zinc-950 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 focus:outline-none focus:ring-4 focus:ring-zinc-200"
        href={tool.website}
        rel="noreferrer"
        target="_blank"
      >
        访问官网
      </a>
    </article>
  )
}

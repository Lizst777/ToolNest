import { ToolCard } from './ToolCard.jsx'

export function ToolGrid({ favorites, onToggleFavorite, tools }) {
  if (tools.length === 0) {
    return (
      <section
        className="rounded-[2rem] border border-dashed border-zinc-300 bg-white px-6 py-16 text-center"
        id="tools"
      >
        <h2 className="text-2xl font-semibold tracking-tight">没有找到工具</h2>
        <p className="mt-3 text-zinc-500">换一个关键词或分类试试看。</p>
      </section>
    )
  }

  return (
    <section id="tools">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-zinc-500">Tools</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight">
            精选工具列表
          </h2>
        </div>
        <p className="text-sm text-zinc-500">共 {tools.length} 个结果</p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard
            isFavorite={favorites.includes(tool.id)}
            key={tool.id}
            onToggleFavorite={onToggleFavorite}
            tool={tool}
          />
        ))}
      </div>
    </section>
  )
}

export function Hero() {
  return (
    <section className="grid gap-10 py-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:py-16">
      <div className="max-w-3xl">
        <p className="mb-5 inline-flex rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-500 shadow-sm">
          精选数字工具导航
        </p>
        <h1 className="text-5xl font-semibold tracking-tight text-zinc-950 sm:text-6xl lg:text-7xl">
          把好工具安静地收进一个巢里。
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-600">
          ToolNest 帮你快速发现、筛选和收藏值得长期使用的网站工具，从 AI、设计到知识管理，都保持清爽可查。
        </p>
      </div>

      <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-[0_24px_80px_rgba(24,24,27,0.08)]">
        <div className="flex items-center justify-between border-b border-zinc-100 pb-5">
          <div>
            <p className="text-sm text-zinc-500">本周精选</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight">
              8 个高质量工具
            </h2>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
            Updated
          </span>
        </div>

        <div className="grid gap-3 pt-5">
          {['AI 搜索', '团队协作', '知识管理'].map((item) => (
            <div
              className="flex items-center justify-between rounded-2xl border border-zinc-100 bg-zinc-50 px-4 py-3"
              key={item}
            >
              <span className="font-medium">{item}</span>
              <span className="text-sm text-zinc-500">精选收录</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-slate-900">DeskFlow</h1>

          <p className="mt-1 text-sm text-slate-500">
            Hệ thống quản lý yêu cầu hỗ trợ nội bộ
          </p>
        </header>

        <section className="grid grid-cols-3 gap-3">
          {[
            { label: "Chờ nhận", count: 2 },
            { label: "Đang làm", count: 1 },
            { label: "Chờ xác nhận", count: 1 },
          ].map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center justify-between
                         gap-2 rounded-xl border border-slate-200
                         bg-white px-3 py-3 sm:flex-row sm:px-5"
            >
              <span className="text-center text-xs text-slate-600 sm:text-sm">
                {item.label}
              </span>

              <span className="text-xl font-bold text-slate-900">
                {item.count}
              </span>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

export default App;

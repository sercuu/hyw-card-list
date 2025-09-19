const CardLoading = () => {
  return (
    <section className="card-layout">
      {Array(10)
        .fill(0)
        .map((_, idx) => (
          <div
            key={idx}
            className="flex flex-col gap-2 bg-white rounded-lg shadow-md p-4 min-h-[400px] overflow-hidden relative"
          >
            <header>
              <div className="h-7 bg-gray-200 rounded w-3/4 animate-pulse"></div>
            </header>

            <div className="flex flex-wrap gap-2">
              <span className="h-6 w-16 bg-gray-200 rounded-full animate-pulse"></span>
              <span className="h-6 w-20 bg-gray-200 rounded-full animate-pulse"></span>
              <span className="h-6 w-12 bg-gray-200 rounded-full animate-pulse"></span>
            </div>

            <div className="flex-1 space-y-3">
              <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-5/6 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-4/5 animate-pulse"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse"></div>
            </div>

            <footer className="text-sm">
              <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
            </footer>
          </div>
        ))}
    </section>
  );
};

const SelectLoading = () => {
  return (
    <div className="mb-4 flex justify-end items-center gap-4">
      <div className="h-4 w-20 bg-gray-200 rounded animate-pulse"></div>
      <div className="h-8 w-32 bg-gray-200 rounded animate-pulse"></div>
    </div>
  );
};

const FilterTagsLoading = () => {
  return (
    <div className="mt-4 mb-8">
      <div className="h-6 w-32 bg-gray-200 rounded animate-pulse mb-4"></div>
      <div className="flex flex-col gap-3">
        <hr />
        <div className="flex gap-3 max-w-md">
          {Array(4)
            .fill(0)
            .map((_, idx) => (
              <div
                key={idx}
                className="h-10 w-16 bg-gray-200 rounded-lg animate-pulse"
              ></div>
            ))}
          <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
        <div className="flex gap-3 max-w-md">
          {Array(4)
            .fill(0)
            .map((_, idx) => (
              <div
                key={idx}
                className="h-10 w-16 bg-gray-200 rounded-lg animate-pulse"
              ></div>
            ))}
          <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

const FakeResultPageLoading = () => {
  return (
    <main id="layout" className="layout">
      <SelectLoading />
      <FilterTagsLoading />
      <CardLoading />
    </main>
  );
};

export default FakeResultPageLoading;

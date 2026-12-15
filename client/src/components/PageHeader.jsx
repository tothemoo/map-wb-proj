const PageHeader = () => {
    return (
        <header className="border-b-2 border-teal-500 pb-3 mb-5">
            <div className="flex flex-wrap items-center gap-3">
                <div className="w-2 h-9 bg-teal-700 rounded-r-md" />

                <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-800">
                    Districts of Bengal
                </h1>

                <span className="text-teal-700 font-bold">
                    »
                </span>

                <p className="text-sm text-slate-600">
                    Interactive District and Office Explorer
                </p>
            </div>
        </header>
    )
}

export default PageHeader
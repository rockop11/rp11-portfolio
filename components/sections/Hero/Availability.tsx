export const Availability = ({ label }: { label: string }) => {
    return (
        <div className="flex items-center gap-3">
            <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>

            <span className="font-mono text-xs tracking-wider text-accent">
                {label.toUpperCase()}
            </span>
        </div>
    )
}

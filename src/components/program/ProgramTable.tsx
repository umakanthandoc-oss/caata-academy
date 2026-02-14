interface ProgramTableProps {
    rows: { label: string; value: string }[];
}

export default function ProgramTable({ rows }: ProgramTableProps) {
    return (
        <table className="w-full border-collapse text-sm">
            <tbody>
                {rows.map((row) => (
                    <tr key={row.label} className="border-b border-gray-200">
                        <td className="py-3 pr-4 font-medium text-brand-navy">
                            {row.label}
                        </td>
                        <td className="py-3 text-brand-navy/70">{row.value}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

interface Props {
  status: "Paid" | "Unpaid" | "New" | "Migrated";
}

export default function TokenStatusBadge({ status }: Props) {
  const classes: Record<Props["status"], string> = {
    Paid: "bg-green-600/20 text-green-400",
    Unpaid: "bg-red-600/20 text-red-400",
    New: "bg-yellow-600/20 text-yellow-400",
    Migrated: "bg-blue-600/20 text-blue-400",
  };

  return (
    <span className={`px-2 py-1 text-xs rounded-md ${classes[status]}`}>
      {status}
    </span>
  );
}

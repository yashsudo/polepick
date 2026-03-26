import { Driver } from "../app/lib/drivers";

type Props = {
  driver: Driver;
  selected: boolean;
  onSelect: (id: number) => void;
};

export default function DriverCard({ driver, selected, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(driver.id)}
      className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all
        ${selected
          ? "border-red-500 bg-red-50 text-red-700 font-semibold"
          : "border-gray-200 bg-white hover:border-gray-400 text-gray-800"
        }`}
    >
      <span className="font-medium">{driver.name}</span>
      <span className="ml-2 text-sm text-gray-500">— {driver.team}</span>
    </button>
  );
}
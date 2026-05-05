import { FILTER_STATUS, PRIORITIES } from "../utils/constants";

const Select = ({ value, onChange, options, disabled = false }) => (
  <select
    value={value}
    onChange={(event) => onChange(event.target.value)}
    disabled={disabled}
    className="min-w-[10rem] rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 disabled:cursor-not-allowed disabled:bg-slate-900"
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

const FilterBar = ({
  categories,
  filterStatus,
  setFilterStatus,
  filterPriority,
  setFilterPriority,
  filterCategory,
  setFilterCategory,
  disableStatus = false,
}) => (
  <div className="mb-4 flex flex-wrap gap-3 rounded-[1.75rem] border border-white/10 bg-slate-950/90 p-4 shadow-inner shadow-slate-950/20">
    <Select
      value={filterStatus}
      onChange={setFilterStatus}
      disabled={disableStatus}
      options={FILTER_STATUS.map((status) => ({
        value: status,
        label: `Status: ${status}`,
      }))}
    />
    <Select
      value={filterPriority}
      onChange={setFilterPriority}
      options={[
        { value: "all", label: "Priority: all" },
        ...PRIORITIES.map((p) => ({ value: p, label: `Priority: ${p}` })),
      ]}
    />
    <Select
      value={filterCategory}
      onChange={setFilterCategory}
      options={[
        { value: "all", label: "Category: all" },
        ...categories.map((category) => ({
          value: category,
          label: `Category: ${category}`,
        })),
      ]}
    />
  </div>
);

export default FilterBar;

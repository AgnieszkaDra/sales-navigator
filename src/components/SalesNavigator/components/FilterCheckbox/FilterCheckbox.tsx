import { memo } from "react";
import * as Checkbox from "@radix-ui/react-checkbox";
import type { DraftFilters } from "../../schemas/filters";

interface FilterCheckboxProps {
  filterKey: keyof DraftFilters;
  label: string;
  checked: boolean;
  updateDraft: <T extends keyof DraftFilters>(
    key: T,
    value: DraftFilters[T]
  ) => void;
}

const FilterCheckbox = ({
  filterKey,
  label,
  checked,
  updateDraft,
}: FilterCheckboxProps) => {
  return (
    <label className="checkbox input-font-size text-font-light">
      <Checkbox.Root
        className="checkbox__input"
        checked={checked}
        onCheckedChange={(value) =>
          updateDraft(filterKey, value === true)
        }
      >
        <Checkbox.Indicator className="checkbox__indicator">
          ✓
        </Checkbox.Indicator>
      </Checkbox.Root>

      <span>{label}</span>
    </label>
  );
};

export default memo(FilterCheckbox);
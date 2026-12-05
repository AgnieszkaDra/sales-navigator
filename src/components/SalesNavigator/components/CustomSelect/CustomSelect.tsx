import { memo } from "react";
import * as Select from "@radix-ui/react-select";
import type { DraftFilters } from "../../schemas/filters";

type SelectOption<T extends string> = {
  value: T;
  label: string;
};

type CustomSelectProps<K extends keyof DraftFilters> = {
  filterKey: K;
  value: DraftFilters[K];
  updateDraft: <T extends keyof DraftFilters>(
    key: T,
    value: DraftFilters[T]
  ) => void;
  options: SelectOption<Extract<DraftFilters[K], string>>[];
};

function CustomSelect<K extends keyof DraftFilters>({
  filterKey,
  value,
  updateDraft,
  options,
}: CustomSelectProps<K>) {
  const selected = options.find((option) => option.value === value);

  return (
    <div className="custom-select">
      <Select.Root
        value={typeof value === "string" ? value : undefined}
        onValueChange={(newValue) =>
          updateDraft(filterKey, newValue as DraftFilters[K])
        }
      >
        <Select.Trigger
          className="custom-select__trigger text-font-light btn"
        >
          <span
            className="
              custom-select__value
              font-input-family
              h5-input
              padding-item
            "
          >
            {selected
              ? `— ${selected.label} —`
              : "Wybierz opcję"}
          </span>

          <span
            className="custom-select__icon padding-item"
            aria-hidden="true"
          />
        </Select.Trigger>

        <Select.Portal>
          <Select.Content
            className="custom-select__menu"
            position="popper"
            sideOffset={0}
            align="start"
          >
            <Select.Viewport>
              {options.map((option, index) => (
                <Select.Item
                  key={option.value}
                  value={option.value}
                  className="custom-select__option input-text"
                >
                  <Select.ItemText>
                    <span
                      className="custom-select__option-text"
                      data-first-option={index === 0 || undefined}
                    >
                      {option.label}
                    </span>
                  </Select.ItemText>
                </Select.Item>
              ))}
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  );
}

export default memo(CustomSelect) as typeof CustomSelect;
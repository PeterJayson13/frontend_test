"use client";
import Select from "react-select";

type Option = { label: string; value: string };

type ControlsProps = {
  sortField: string;
  sortDirection: string;
  onFieldChange: (value: string) => void;
  onDirectionChange: (value: string) => void;
};

const Controls = ({
  sortField,
  sortDirection,
  onFieldChange,
  onDirectionChange,
}: ControlsProps) => {
  const fieldOptions: Option[] = [
    { label: "Name", value: "name" },
    { label: "Company", value: "company" },
    { label: "Email", value: "email" },
  ];

  const directionOptions: Option[] = [
    { label: "Ascending", value: "asc" },
    { label: "Descending", value: "desc" },
  ];

  return (
    <div className="gallery-controls controls">
      <div className="form-group group">
        <label htmlFor="sort-field" className="label">
          Sort Field
        </label>
        <Select
          options={fieldOptions}
          inputId="sort-field"
          className="input"
          value={fieldOptions.find((o) => o.value === sortField)}
          onChange={(opt) => opt && onFieldChange(opt.value)}
        />
      </div>
      <div className="form-group group">
        <label htmlFor="sort-direction" className="label">
          Sort Direction
        </label>
        <Select
          options={directionOptions}
          inputId="sort-direction"
          className="input"
          value={directionOptions.find((o) => o.value === sortDirection)}
          onChange={(opt) => opt && onDirectionChange(opt.value)}
        />
      </div>
    </div>
  );
};

export default Controls;

type LabelOption = {
  value: string;
  label: string;
};

export const getLabel = <T extends LabelOption>(
  value: string | undefined | null,
  options: T[]
): string => {
  return (
    options.find((option) => option.value === value?.toLowerCase())?.label ||
    value ||
    ""
  );
};

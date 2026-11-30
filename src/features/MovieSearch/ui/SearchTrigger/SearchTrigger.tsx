import { SearchIcon } from "lucide-react";

type Props = {
  className?: string;
  onClick: () => void;
};

export const SearchTrigger = ({ className, onClick }: Props) => {
  return (
    <button className={className} type="button" onClick={onClick}>
      <SearchIcon />
      <span>Поиск</span>
    </button>
  );
};

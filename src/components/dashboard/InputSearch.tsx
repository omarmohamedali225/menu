import { Input } from "antd";
import { memo } from "react";

export default memo(function InputSearch({
  onSearch,
}: {
  onSearch: (s: string) => void;
}) {
  return (
    <Input
      placeholder="بحث باسم الصنف"
      className="w-50!"
      onChange={(e) => {
        onSearch(e.currentTarget.value)}}
    />
  );
});

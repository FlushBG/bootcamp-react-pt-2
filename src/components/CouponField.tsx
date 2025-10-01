import { memo } from "react";

type CouponFieldProps = {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const CouponFieldPlain = ({ value, onChange }: CouponFieldProps) => {
  console.log("CouponField rerenders!");
  return (
    <label>
      Coupon code
      <input value={value} onChange={onChange} />
    </label>
  );
};

export const CouponField = memo(CouponFieldPlain);

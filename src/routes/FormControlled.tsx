import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import "../styles/Form.scss";

const prices = {
  apples: 1.5,
  oranges: 2.99,
} as const;

const randomId = () => crypto.randomUUID().toUpperCase().split("-")[0];

export const FormControlled = () => {
  const navigate = useNavigate();

  const [apples, setApples] = useState<number>(0);
  const [oranges, setOranges] = useState<number>(0);
  const [terms, setTerms] = useState<boolean>(false);

  const onApplesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) setApples(value);
  };

  const onOrangesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) setOranges(value);
  };

  const total = useMemo(() => {
    return apples * prices.apples + oranges * prices.oranges;
  }, [apples, oranges]);

  const onSubmit = () => {
    const queryString = `apples=${apples}&oranges=${oranges}&total=${total}`;
    navigate(`/order/${randomId()}?${queryString}`);
  };

  return (
    <div className="card">
      <label htmlFor="id">
        Apples (${prices.apples.toFixed(2)})
        <input
          id="id"
          name="apples"
          type="number"
          value={apples}
          onChange={onApplesChange}
          min={0}
        />
      </label>
      <label>
        Oranges (${prices.oranges.toFixed(2)})
        <input
          name="oranges"
          type="number"
          value={oranges}
          onChange={onOrangesChange}
          min={0}
        />
      </label>
      <label>
        <input
          name="terms"
          type="checkbox"
          checked={terms}
          onChange={(e) => {
            setTerms(e.target.checked);
          }}
        />
        I agree to the terms and conditions
      </label>
      <div className="summary">
        <h4>Total</h4>
        <p>${total.toFixed(2)}</p>
      </div>
      <button onClick={onSubmit} disabled={!terms}>
        Checkout
      </button>
    </div>
  );
};

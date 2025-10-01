import { useCallback, useMemo, useReducer } from "react";
import { useNavigate } from "react-router";
import { CouponField } from "../components/CouponField";
import "../styles/Form.scss";

const coupons = [
  { code: "BOOTCAMP2025", discount: 0.5 },
  { code: "REACT2025", discount: 0.1 },
];

const prices = {
  apples: 1.5,
  oranges: 2.99,
} as const;

const randomId = () => crypto.randomUUID().toUpperCase().split("-")[0];

const applyDiscount = (value: number, discount: number) => {
  return value - value * discount;
};

type State = {
  apples: number;
  oranges: number;
  couponCode: string;
  terms: boolean;
};

type Action =
  | { type: "SET_APPLES"; payload: number }
  | { type: "SET_ORANGES"; payload: number }
  | { type: "SET_COUPON"; payload: string }
  | { type: "SET_TERMS"; payload: boolean };

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_APPLES":
      return { ...state, apples: action.payload };
    case "SET_ORANGES":
      return { ...state, oranges: action.payload };
    case "SET_COUPON":
      return { ...state, couponCode: action.payload };
    case "SET_TERMS":
      return { ...state, terms: action.payload };
    default:
      return state;
  }
};

export const FormReducer = () => {
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(reducer, {
    apples: 0,
    oranges: 0,
    couponCode: "",
    terms: false,
  });

  const onApplesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) dispatch({ type: "SET_APPLES", payload: value });
  };

  const onOrangesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value)) dispatch({ type: "SET_ORANGES", payload: value });
  };

  const onCouponCodeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      dispatch({ type: "SET_COUPON", payload: e.target.value });
    },
    []
  );

  const total = useMemo(() => {
    const subtotal =
      state.apples * prices.apples + state.oranges * prices.oranges;
    const coupon = coupons.find((c) => c.code === state.couponCode);

    return coupon ? applyDiscount(subtotal, coupon.discount) : subtotal;
  }, [state.apples, state.oranges, state.couponCode]);

  const onSubmit = () => {
    const queryString = `apples=${state.apples}&oranges=${state.oranges}&total=${total}`;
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
          value={state.apples}
          onChange={onApplesChange}
          min={0}
        />
      </label>
      <label>
        Oranges (${prices.oranges.toFixed(2)})
        <input
          name="oranges"
          type="number"
          value={state.oranges}
          onChange={onOrangesChange}
          min={0}
        />
      </label>
      <CouponField value={state.couponCode} onChange={onCouponCodeChange} />
      <label>
        <input
          name="terms"
          type="checkbox"
          checked={state.terms}
          onChange={(e) => {
            dispatch({ type: "SET_TERMS", payload: e.target.checked });
          }}
        />
        I agree to the terms and conditions
      </label>
      <div className="summary">
        <h4>Total</h4>
        <p>${total.toFixed(2)}</p>
      </div>
      <button onClick={onSubmit} disabled={!state.terms}>
        Checkout
      </button>
    </div>
  );
};

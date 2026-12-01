import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../../shared/store/reducers/counterReducer.ts";
import { getCounterValue } from "../../shared/store/reducers/getCounterValue/getCounterValue.ts";

const Counter = () => {
  const dispatch = useDispatch();
  const value = useSelector(getCounterValue);

  const onIncrement = () => {
    dispatch(increment());
  };

  const onDecrement = () => {
    dispatch(decrement());
  };

  return (
    <div>
      <h1 data-testid='value-title'>{value}</h1>
      <button data-testid='increment-btn' onClick={onIncrement}>increment</button>
      <button data-testid='decrement-btn' onClick={onDecrement}>decrement</button>
    </div>
  );
};

export default Counter;

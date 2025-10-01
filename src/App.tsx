import { useState } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./routes/Layout";
import { Protected } from "./routes/Protected";
import { Forbidden } from "./routes/Forbidden";
import { NotFound } from "./routes/NotFound";
import { OrderSummary } from "./routes/OrderSummary";
import { Counter } from "./counter/Counter";
import { ProtectedRoute } from "./components/ProtectedRoute";
//import { FormUncontrolled } from "./routes/FormUncontrolled";
//import { FormControlled } from "./routes/FormControlled";
import { FormReducer } from "./routes/FormReducer";

export type User = {
  id: number;
  name: string;
};

function App() {
  const [user, setUser] = useState<User | null>(null);

  return (
    <Routes>
      <Route path="/" element={<Layout user={user} setUser={setUser} />}>
        {/* <Route index element={<FormUncontrolled />} /> */}
        {/* <Route index element={<FormControlled />} /> */}
        <Route index element={<FormReducer />} />
        <Route path="/order/:orderId" element={<OrderSummary />} />
        <Route path="/forbidden" element={<Forbidden />} />
        <Route
          path="/protected"
          element={
            <ProtectedRoute user={user}>
              <Protected />
            </ProtectedRoute>
          }
        />
      </Route>
      <Route path="/counter" element={<Counter />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;

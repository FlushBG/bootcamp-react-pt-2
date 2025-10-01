# React Component Architecture & Design - Part 2

A comprehensive live coding example demonstrating advanced React concepts and patterns. This project showcases controlled vs uncontrolled components, useReducer, Error Boundaries, React Router basics, and React Testing Library fundamentals.

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Run tests with coverage
pnpm test:coverage
```

## 📚 Learning Topics Covered

### 1. Controlled vs Uncontrolled Components

This project demonstrates both patterns through various form elements. To check a specific approach replace the index route in `App.tsx` to `FormControlled` or `FormUncontrolled`.

**Uncontrolled Component**

- Form inputs in `src/routes/FormUncontrolled.tsx` - All values are retrieved on submit using `FormData`

**Controlled Components**

- Form inputs in `src/routes/FormControlled.tsx` - All inputs are controlled by React state

### 2. useReducer Hook

The `FormReducer.tsx` component demonstrates `useReducer` for complex state management:

```tsx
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
    // ... other cases
  }
};
```

**Benefits of useReducer:**

- Better for complex state logic
- Predictable state updates
- Easier to test
- Better performance for multiple state updates

### 3. Error Boundaries

Error boundaries are implemented using the `react-error-boundary` library:

**Files:**

- `src/components/BoundaryDemo.tsx` - Demonstrates error throwing and recovery
- `src/routes/Layout.tsx` - Shows error boundary implementation

```tsx
<ErrorBoundary
  fallbackRender={({ error, resetErrorBoundary }) => (
    <ErrorFallback error={error} resetErrorBoundary={resetErrorBoundary} />
  )}
>
  <BoundaryDemo />
</ErrorBoundary>
```

**Key Features:**

- Catches JavaScript errors in component tree
- Provides fallback UI
- Allows error recovery
- Prevents entire app crashes

### 4. React Router Basics

The application demonstrates React Router v7 features:

**Routing Structure:**

- `/` - Main layout with nested routes
- `/order/:orderId` - Dynamic route with parameters
- `/protected` - Protected route requiring authentication
- `/forbidden` - Access denied page
- `/counter` - Standalone counter component
- `*` - Catch-all route for 404 errors

**Key Components:**

- `Routes` and `Route` for route definition
- `Outlet` for nested route rendering
- `Navigate` for programmatic navigation
- `Link` for navigation links
- `useNavigate` hook for programmatic navigation

```tsx
<Routes>
  <Route path="/" element={<Layout user={user} setUser={setUser} />}>
    <Route index element={<FormReducer />} />
    <Route path="/order/:orderId" element={<OrderSummary />} />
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
```

### 5. React Testing Library Basics

The project includes introduction to tests demonstrating RTL practices:

**Test File:** `src/counter/Counter.spec.tsx`

```tsx
it("should increment counter when plus button is clicked", async () => {
  const user = userEvent.setup();
  const { getByRole } = render(<Counter />);

  const count = getByRole("heading", { level: 3 });
  expect(count).toHaveTextContent("0");

  const button = getByRole("button", { name: "Increment" });
  await user.click(button);

  expect(count).toHaveTextContent("1");
});
```

## 🧪 Testing

The project uses Jest and React Testing Library for testing:

```bash
# Run all tests
pnpm test

# Run tests in watch mode
pnpm test:watch

# Generate coverage report
pnpm test:coverage
```

**Testing Philosophy:**

- Test user behavior, not implementation details
- Use semantic queries (roles, labels, text)
- Test accessibility features
- Focus on user interactions

## 🤝 Contributing

This is a learning project. Feel free to add more test cases, experiment with different patterns, or otherwise play around with it.
here. To work with this project locally:

1. **Fork the repository** on GitHub by clicking the "Fork" button
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/junior-bootcamp-react.git
   cd junior-bootcamp-react
   ```

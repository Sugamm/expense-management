import { render, screen } from @testing-library/react
import { QueryClient, QueryClientProvider } from @tanstack/react-query
import { BrowserRouter } from react-router-dom
import Dashboard from ../../src/pages/Dashboard

vi.mock(../../src/lib/query, () => ({
  useMonthlySummary: () => ({ data: { monthlyTotal: 1000, byCategory: [{ _id:1, category:Food, total: 600 }, { _id:2, category:Rent, total: 400 }] } })
}))

const wrap = (ui: React.ReactNode) => (
  <QueryClientProvider client={new QueryClient()}>
    <BrowserRouter>{ui}</BrowserRouter>
  </QueryClientProvider>
)

describe(Dashboard, () => {
  it(shows

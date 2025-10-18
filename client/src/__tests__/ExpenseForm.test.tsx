import { render, screen, fireEvent } from @testing-library/react
import ExpenseForm from ../../src/components/ExpenseForm

vi.mock(../../src/lib/query, () => ({ useCategories: () => ({ data: [{ _id:1, name:Food }] }) }))

describe(ExpenseForm, () => {
  it(submits

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import api from './api'

export function useCategories() {
  return useQuery({ queryKey: ['categories'], queryFn: async () => (await api.get('/api/categories')).data })
}

export function useCategoryNameMap() {
  const { data = [] } = useCategories() as any
  const map: Record<string, string> = {}
  for (const c of data) map[c._id] = c.name
  return map
}

export function useExpenses(page = 1, limit = 20) {
  return useQuery({ queryKey: ['expenses', page, limit], queryFn: async () => (await api.get(`/api/expenses?page=${page}&limit=${limit}`)).data })
}

export function useMonthlySummary(year: number, month: number) {
  return useQuery({ queryKey: ['summary', year, month], queryFn: async () => (await api.get(`/api/summary/month?year=${year}&month=${month}`)).data })
}

export function useCreateExpense() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (payload: any) => (await api.post('/api/expenses', payload)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['expenses'] })
      queryClient.invalidateQueries({ queryKey: ['summary'] })
    }
  })
}

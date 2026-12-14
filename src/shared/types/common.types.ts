/**
 * Shared async state wrapper useful for API loading/error states.
 */
export interface AsyncState<T> {
  data: T
  isLoading: boolean
  error: string | null
}

export interface SelectOption<T extends string = string> {
  label: string
  value: T
}

export interface Intake {
  businessName: string
  businessType: string
  businessDescription: string
  city: string
  state: string
  radius: number
  audience: string
  ageRange: string
  incomeRange: string
  startupBudget: string
  teamSize: string
  timeline: string
}

export const defaultIntake: Intake = {
  businessName: '',
  businessType: 'Coffee Shop',
  businessDescription: '',
  city: '',
  state: '',
  radius: 5,
  audience: '',
  ageRange: '25-45',
  incomeRange: '$50k-$100k',
  startupBudget: '$100,000',
  teamSize: '2-5',
  timeline: '3 months',
}

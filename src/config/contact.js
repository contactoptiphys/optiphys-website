import { automations } from './automations.js'

export const contactEmail = 'contact.optiphys@gmail.com'
export const contactPhone = '+91 78423 63232'
export const contactPhoneHref = 'tel:+917842363232'
export const emptyContact = { name: '', email: '', phone: '', company: '', service: '' }
export const contactLimits = { name: 100, email: 254, phone: 30, company: 150 }

export function validateContact(input) {
  const data = Object.fromEntries(
    Object.keys(emptyContact).map((field) => [
      field,
      typeof input?.[field] === 'string' ? input[field].trim() : '',
    ]),
  )
  const errors = {}

  if (!data.name) errors.name = 'Name is required'
  if (!data.email) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (data.phone && !/^\+?(?:[()\s-]*\d){7,15}[()\s-]*$/.test(data.phone)) {
    errors.phone = 'Enter a valid phone number'
  }
  if (!automations.some(({ id }) => id === data.service)) {
    errors.service = 'Please select a service'
  }

  for (const [field, limit] of Object.entries(contactLimits)) {
    if (data[field].length > limit) errors[field] = `Use at most ${limit} characters`
  }

  return { data, errors }
}

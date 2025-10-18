import mongoose from 'mongoose'
import { getEnv } from '../config/env.js'
import { connectToDatabase } from '../db/mongoose.js'
import { User } from '../modules/users/user.model.js'
import { Category } from '../modules/categories/category.model.js'

async function main() {
  const email = process.argv[2]
  if (!email) {
    // eslint-disable-next-line no-console
    console.error('Usage: tsx src/scripts/seedCategories.ts <userEmail>')
    process.exit(1)
  }

  const env = getEnv()
  await connectToDatabase(env.MONGO_URI)

  const user = await User.findOne({ email })
  if (!user) {
    // eslint-disable-next-line no-console
    console.error(`User not found for email: ${email}`)
    process.exit(1)
  }

  const defaults = ['Food', 'Rent', 'Transport', 'Utilities', 'Misc']
  const existing = await Category.find({ userId: user._id })
  const existingNames = new Set(existing.map((c) => c.name.toLowerCase()))

  const toCreate = defaults.filter((name) => !existingNames.has(name.toLowerCase()))
  if (toCreate.length === 0) {
    // eslint-disable-next-line no-console
    console.log('All default categories already exist for this user.')
    await mongoose.disconnect()
    return
  }

  await Category.insertMany(toCreate.map((name) => ({ name, userId: user._id })))
  // eslint-disable-next-line no-console
  console.log(`Inserted categories for ${email}: ${toCreate.join(', ')}`)
  await mongoose.disconnect()
}

main().catch(async (err) => {
  // eslint-disable-next-line no-console
  console.error('Seed error:', err)
  try { await mongoose.disconnect() } catch {}
  process.exit(1)
})

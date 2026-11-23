
import { useState } from 'react'
import { X, Receipt, IndianRupee } from 'lucide-react'

type ExpenseModalProps = {
  isOpen: boolean
  onClose: () => void
}

type SplitType = 'equal' | 'exact' | 'percentage'

function ExpenseModal({ isOpen, onClose }: ExpenseModalProps) {
  const members = ['Student', 'Rahul', 'Ananya', 'Karan', 'Priya']

  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')
  const [group, setGroup] = useState('Weekend Trip')
  const [paidBy, setPaidBy] = useState('Student')
  const [splitType, setSplitType] = useState<SplitType>('equal')
  const [splitMembers, setSplitMembers] = useState<string[]>(members)
  const [customValues, setCustomValues] = useState<Record<string, string>>({})

  if (!isOpen) return null

  const totalAmount = Number(amount) || 0

  const toggleMember = (member: string) => {
    setSplitMembers((prev) =>
      prev.includes(member)
        ? prev.filter((m) => m !== member)
        : [...prev, member],
    )
  }

  const updateCustomValue = (member: string, value: string) => {
    setCustomValues((prev) => ({
      ...prev,
      [member]: value,
    }))
  }

  const equalAmount =
    splitMembers.length > 0
      ? totalAmount / splitMembers.length
      : 0

  const customTotal = splitMembers.reduce(
    (sum, member) => sum + (Number(customValues[member]) || 0),
    0,
  )

  const percentageTotal = splitMembers.reduce(
    (sum, member) => sum + (Number(customValues[member]) || 0),
    0,
  )

  const percentageAmount = (member: string) =>
    (totalAmount * (Number(customValues[member]) || 0)) / 100

  const isSplitValid =
    splitType === 'equal'
      ? splitMembers.length > 0
      : splitType === 'exact'
        ? Math.abs(customTotal - totalAmount) < 0.01
        : Math.abs(percentageTotal - 100) < 0.01

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !description.trim() ||
      totalAmount <= 0 ||
      splitMembers.length === 0 ||
      !isSplitValid
    ) {
      return
    }

    let splitDetails = ''

    if (splitType === 'equal') {
      splitDetails = splitMembers
        .map((member) => `${member}: ₹${equalAmount.toFixed(2)}`)
        .join('\n')
    } else if (splitType === 'exact') {
      splitDetails = splitMembers
        .map(
          (member) =>
            `${member}: ₹${(Number(customValues[member]) || 0).toFixed(2)}`,
        )
        .join('\n')
    } else {
      splitDetails = splitMembers
        .map(
          (member) =>
            `${member}: ${customValues[member] || 0}% (₹${percentageAmount(member).toFixed(2)})`,
        )
        .join('\n')
    }

    alert(
      `Expense "${description}" added!\n\nTotal: ₹${amount}\nGroup: ${group}\nPaid by: ${paidBy}\n\nSplit:\n${splitDetails}`,
    )

    setDescription('')
    setAmount('')
    setGroup('Weekend Trip')
    setPaidBy('Student')
    setSplitType('equal')
    setSplitMembers(members)
    setCustomValues({})
    onClose()
  }

  const handleSplitTypeChange = (type: SplitType) => {
    setSplitType(type)
    setCustomValues({})
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <Receipt size={20} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Add Expense
              </h2>
              <p className="text-sm text-slate-500">
                Record a shared expense
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6">
          {/* Description */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Expense Name
            </label>

            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Dinner, Groceries, Cab"
              required
              maxLength={100}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {/* Amount */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Amount
            </label>

            <div className="relative">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                <IndianRupee size={18} />
              </div>

              <input
                type="number"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value)
                  setCustomValues({})
                }}
                placeholder="0.00"
                min="0.01"
                step="0.01"
                required
                className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-lg font-semibold outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
          </div>

          {/* Group */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Group
            </label>

            <select
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              <option>Weekend Trip</option>
              <option>Flat Expenses</option>
              <option>College Friends</option>
            </select>
          </div>

          {/* Paid By */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Paid By
            </label>

            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            >
              {members.map((member) => (
                <option key={member} value={member}>
                  {member}
                </option>
              ))}
            </select>
          </div>

          {/* Split Type */}
          <div>
            <label className="mb-3 block text-sm font-medium text-slate-700">
              Split Type
            </label>

            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'equal', label: 'Equal' },
                { id: 'exact', label: 'Exact' },
                { id: 'percentage', label: '%' },
              ] as const).map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => handleSplitTypeChange(type.id)}
                  className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                    splitType === type.id
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-sm'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>

            <p className="mt-2 text-xs text-slate-500">
              {splitType === 'equal'
                ? 'Divide the expense equally among selected members.'
                : splitType === 'exact'
                  ? 'Enter the exact amount each member owes.'
                  : 'Assign a percentage of the expense to each member.'}
            </p>
          </div>

          {/* Split Between */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <label className="text-sm font-medium text-slate-700">
                  Split Between
                </label>
                <p className="mt-1 text-xs text-slate-500">
                  Select members sharing this expense
                </p>
              </div>

              <span className="text-xs font-medium text-indigo-600">
                {splitMembers.length} selected
              </span>
            </div>

            <div className="space-y-2">
              {members.map((member) => {
                const isSelected = splitMembers.includes(member)

                return (
                  <div
                    key={member}
                    className={`rounded-xl border p-3 transition ${
                      isSelected
                        ? 'border-indigo-200 bg-indigo-50'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <label className="flex flex-1 cursor-pointer items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold ${
                            isSelected
                              ? 'bg-indigo-100 text-indigo-700'
                              : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {member.charAt(0)}
                        </div>

                        <span className="text-sm font-medium text-slate-800">
                          {member}
                        </span>
                      </label>

                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleMember(member)}
                        className="h-4 w-4 accent-indigo-600"
                      />
                    </div>

                    {isSelected && splitType !== 'equal' && (
                      <div className="mt-3">
                        <label className="mb-1 block text-xs font-medium text-slate-500">
                          {splitType === 'exact'
                            ? 'Amount owed'
                            : 'Percentage'}
                        </label>

                        <div className="relative">
                          {splitType === 'exact' && (
                            <IndianRupee
                              size={16}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                            />
                          )}

                          <input
                            type="number"
                            min="0"
                            step={splitType === 'exact' ? '0.01' : '0.01'}
                            max={
                              splitType === 'percentage'
                                ? '100'
                                : undefined
                            }
                            value={customValues[member] || ''}
                            onChange={(e) =>
                              updateCustomValue(member, e.target.value)
                            }
                            placeholder={
                              splitType === 'exact' ? '0.00' : '0%'
                            }
                            className={`w-full rounded-lg border border-slate-200 bg-white py-2 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${
                              splitType === 'exact'
                                ? 'pl-9 pr-3'
                                : 'px-3'
                            }`}
                          />

                          {splitType === 'percentage' && (
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                              %
                            </span>
                          )}
                        </div>

                        {splitType === 'percentage' &&
                          customValues[member] && (
                            <p className="mt-1 text-xs text-slate-500">
                              ₹
                              {percentageAmount(member).toFixed(2)}
                            </p>
                          )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Split Summary */}
          <div className="rounded-xl bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Split Summary
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {splitMembers.length} people sharing
                </p>
              </div>
            </div>

            {splitType === 'equal' && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">
                  Per person
                </span>
                <span className="text-lg font-bold text-indigo-600">
                  ₹{equalAmount.toFixed(2)}
                </span>
              </div>
            )}

            {splitType === 'exact' && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">
                  Assigned / Total
                </span>
                <span
                  className={`text-sm font-bold ${
                    isSplitValid
                      ? 'text-emerald-600'
                      : 'text-amber-600'
                  }`}
                >
                  ₹{customTotal.toFixed(2)} / ₹{totalAmount.toFixed(2)}
                </span>
              </div>
            )}

            {splitType === 'percentage' && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">
                  Assigned percentage
                </span>
                <span
                  className={`text-sm font-bold ${
                    isSplitValid
                      ? 'text-emerald-600'
                      : 'text-amber-600'
                  }`}
                >
                  {percentageTotal.toFixed(2)}% / 100%
                </span>
              </div>
            )}

            {splitType !== 'equal' && (
              <p
                className={`mt-2 text-xs ${
                  isSplitValid
                    ? 'text-emerald-600'
                    : 'text-amber-600'
                }`}
              >
                {isSplitValid
                  ? 'Split matches the total.'
                  : splitType === 'exact'
                    ? 'The assigned amounts must equal the total expense.'
                    : 'The percentages must add up to exactly 100%.'}
              </p>
            )}
          </div>

          {/* Footer */}
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={
                !description.trim() ||
                totalAmount <= 0 ||
                splitMembers.length === 0 ||
                !isSplitValid
              }
              className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save Expense
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ExpenseModal

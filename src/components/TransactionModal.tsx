import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, RotateCcw, Wallet } from 'lucide-react';
import type { CompletedBlockRecord, SavingsDay } from '../types/savings';
import { formatDateReadable, formatINR } from '../utils/savings';
import { EmblemIcon } from './SavingsGrid';
import { ModalDialog } from './ModalDialog';

interface TransactionModalProps {
  day: SavingsDay | null;
  existingRecord: CompletedBlockRecord | undefined;
  onClose: () => void;
  onSave: (day: SavingsDay, actualAmount: number) => void;
  onUndo: (dayNumber: number) => void;
}

export const TransactionModal: React.FC<TransactionModalProps> = ({
  day,
  existingRecord,
  onClose,
  onSave,
  onUndo,
}) => {
  const [amountInput, setAmountInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmUndo, setConfirmUndo] = useState(false);

  useEffect(() => {
    if (day) {
      setAmountInput(
        existingRecord ? String(existingRecord.actualAmount) : String(day.targetAmount)
      );
      setError(null);
      setConfirmUndo(false);
    }
  }, [day, existingRecord]);

  if (!day) return null;

  const isEditing = Boolean(existingRecord);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Number(amountInput);
    if (!amountInput.trim() || !Number.isFinite(parsed) || parsed <= 0) {
      setError('Please enter a valid amount greater than ₹0.');
      return;
    }
    if (parsed > 1_000_000) {
      setError('Amount looks too large. Please enter up to ₹10,00,000.');
      return;
    }
    onSave(day, Math.round(parsed * 100) / 100);
  };

  return (
    <ModalDialog
      open={Boolean(day)}
      onClose={onClose}
      labelledBy="tx-modal-title"
      title={isEditing ? `Day ${day.dayNumber} — Saved` : `Complete Day ${day.dayNumber}`}
      subtitle={formatDateReadable(day.dateISO)}
    >
      <div className="space-y-5">
        {/* Target & Status Summary */}
        <div className="flex items-center justify-between rounded-2xl border border-[#E5E3D8] bg-[#F8F7F2] p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFFFFF] text-[#244C3A] shadow-2xs">
              {existingRecord ? (
                <EmblemIcon emblem={existingRecord.emblem} className="h-5 w-5" />
              ) : (
                <Wallet className="h-5 w-5" />
              )}
            </span>
            <div>
              <p className="text-xs font-medium text-[#858A82]">Day Target</p>
              <p className="text-lg font-bold text-[#242824]">
                {formatINR(day.targetAmount)}
              </p>
            </div>
          </div>

          {existingRecord && (
            <div className="text-right">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#DCEAD9] px-2.5 py-0.5 text-xs font-semibold text-[#1E4031]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Completed
              </span>
              <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-[#858A82]">
                <Calendar className="h-3 w-3" />
                {formatDateReadable(existingRecord.completedDateKey)}
              </p>
            </div>
          )}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="actual-amount-input"
              className="block text-sm font-semibold text-[#242824]"
            >
              Actual amount saved (₹)
            </label>
            <p className="mt-0.5 text-xs text-[#858A82]">
              Defaults to today’s target. You can record more or less if needed.
            </p>
            <div className="relative mt-2">
              <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-base font-semibold text-[#858A82]">
                ₹
              </span>
              <input
                id="actual-amount-input"
                type="number"
                inputMode="decimal"
                step="any"
                min="1"
                autoFocus
                value={amountInput}
                onChange={(e) => {
                  setAmountInput(e.target.value);
                  if (error) setError(null);
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'tx-amount-error' : undefined}
                className="w-full rounded-xl border border-[#E5E3D8] bg-[#F8F7F2] py-3 pr-4 pl-9 text-lg font-bold text-[#242824] focus:border-[#244C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#A9BEA8]/40"
              />
            </div>
            {error && (
              <p id="tx-amount-error" className="mt-1.5 text-xs font-medium text-red-600">
                {error}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#244C3A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1B3B2D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#244C3A]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isEditing ? 'Update Saved Amount' : 'Confirm & Mark Completed'}</span>
            </button>

            {isEditing && !confirmUndo && (
              <button
                type="button"
                onClick={() => setConfirmUndo(true)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E5E3D8] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#858A82] transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-700"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Undo completion</span>
              </button>
            )}

            {isEditing && confirmUndo && (
              <div className="flex items-center justify-between gap-2 rounded-xl border border-red-200 bg-red-50 p-3">
                <span className="text-xs font-medium text-red-800">
                  Mark Day {day.dayNumber} as pending again?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmUndo(false)}
                    className="rounded-lg px-2.5 py-1 text-xs font-semibold text-[#242824] hover:bg-white"
                  >
                    Keep
                  </button>
                  <button
                    type="button"
                    onClick={() => onUndo(day.dayNumber)}
                    className="rounded-lg bg-red-600 px-3 py-1 text-xs font-semibold text-white hover:bg-red-700"
                  >
                    Undo
                  </button>
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
    </ModalDialog>
  );
};

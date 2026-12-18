"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { SubmitButton } from "@/components/Button";

const stages = [
  "Private – Series B or earlier",
  "Private – Series C or later",
  "Pre-IPO (within 18 months)",
  "Public",
  "Recently acquired",
] as const;

const holdings = [
  "RSUs",
  "ISOs",
  "NSOs",
  "ESPP",
  "Founder shares",
  "Not sure",
] as const;

const fieldLabel =
  "block font-mono text-[11.5px] tracking-[0.06em] text-dim uppercase";

const fieldControl =
  "block w-full rounded-none border-0 border-b border-rule bg-transparent pt-2.5 pb-3 font-sans text-[17px] text-txt outline-none placeholder:text-footer focus:border-amber focus:outline-none";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const holdingsId = useId();

  useEffect(() => {
    if (sent) {
      statusRef.current?.focus();
    }
  }, [sent]);

  if (sent) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="mt-5 border border-amber p-[30px] outline-none"
      >
        <h3 className="mb-2 text-[26px]">Received.</h3>
        <p className="text-dim">
          One of our advisors will email you within one business day with times
          for an intro call. If you have an exercise deadline within two weeks,
          call us at (650) 473-1908.
        </p>
      </div>
    );
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 gap-x-6 min-[601px]:grid-cols-2">
        <label className="block pt-[22px]">
          <span className={fieldLabel}>Name</span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            className={fieldControl}
          />
        </label>
        <label className="block pt-[22px]">
          <span className={fieldLabel}>Work or personal email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            className={fieldControl}
          />
        </label>
        <label className="block pt-[22px]">
          <span className={fieldLabel}>Company</span>
          <input
            type="text"
            name="company"
            autoComplete="organization"
            className={fieldControl}
          />
        </label>
        <label className="block pt-[22px]">
          <span className={fieldLabel}>Company stage</span>
          <select
            name="stage"
            defaultValue={stages[0]}
            className={fieldControl}
          >
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>
        </label>
        <div className="col-span-full pt-[22px]">
          <p id={holdingsId} className={fieldLabel}>
            What do you hold?
          </p>
          <div
            role="group"
            aria-labelledby={holdingsId}
            className="mt-3 flex flex-wrap gap-2"
          >
            {holdings.map((item) => (
              <label key={item} className="relative p-0">
                <input
                  type="checkbox"
                  name="holdings"
                  value={item}
                  className="peer sr-only focus:outline-none"
                />
                <span className="inline-block cursor-pointer border border-rule px-3.5 py-2 text-[12.5px] text-txt peer-checked:border-amber peer-checked:bg-amber peer-checked:text-[#111] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-amber">
                  {item}
                </span>
              </label>
            ))}
          </div>
        </div>
        <label className="col-span-full block pt-[22px]">
          <span className={fieldLabel}>Anything time-sensitive?</span>
          <textarea
            name="notes"
            rows={2}
            placeholder="e.g. options expire 90 days after I leave in March"
            className={fieldControl}
          />
        </label>
      </div>
      <SubmitButton type="submit" className="mt-8">
        Request Intro Call →
      </SubmitButton>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";

type EnvironmentVariable = { id: number; key: string; value: string };

export function EnvironmentVariableTable() {
  const [variables, setVariables] = useState<EnvironmentVariable[]>([]);
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function addVariable(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalizedKey = key.trim();
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(normalizedKey)) {
      setError("Use a valid variable name, such as API_URL or DATABASE_URL.");
      return;
    }
    if (variables.some((variable) => variable.key === normalizedKey)) {
      setError("A variable with this name already exists.");
      return;
    }
    setVariables((current) => [...current, { id: Date.now(), key: normalizedKey, value }]);
    setKey("");
    setValue("");
    setError("");
  }

  return (
    <div className="space-y-5">
      <form onSubmit={addVariable} className="grid gap-3 rounded-md border border-neutral-200 p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
        <label className="block text-sm font-medium">Key
          <input value={key} onChange={(event) => setKey(event.target.value)} placeholder="DATABASE_URL" autoComplete="off" className="mt-1 block h-10 w-full rounded-md border border-neutral-300 bg-white px-3 font-mono text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" />
        </label>
        <label className="block text-sm font-medium">Value
          <input value={value} onChange={(event) => setValue(event.target.value)} placeholder="Enter a value" autoComplete="off" className="mt-1 block h-10 w-full rounded-md border border-neutral-300 bg-white px-3 font-mono text-sm outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" />
        </label>
        <button type="submit" className="h-10 rounded-md bg-indigo-700 px-4 text-sm font-medium text-white hover:bg-indigo-800">Add variable</button>
        {error && <p className="text-sm text-red-700 sm:col-span-3" role="alert">{error}</p>}
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-120 text-left text-sm">
          <thead className="border-b border-neutral-200 text-xs text-neutral-600"><tr><th className="py-2 pr-4 font-medium">Key</th><th className="py-2 pr-4 font-medium">Value</th><th className="py-2 font-medium"><span className="sr-only">Actions</span></th></tr></thead>
          <tbody>
            {variables.length === 0 ? <tr><td colSpan={3} className="py-6 text-center text-neutral-600">No environment variables added yet.</td></tr> : variables.map((variable) => <tr key={variable.id} className="border-b border-neutral-100 last:border-0"><td className="py-3 pr-4 font-mono">{variable.key}</td><td className="max-w-sm truncate py-3 pr-4 font-mono" title="Value is hidden">••••••••</td><td className="py-3 text-right"><button type="button" onClick={() => setVariables((current) => current.filter((item) => item.id !== variable.id))} className="text-sm text-red-700 hover:underline">Remove<span className="sr-only"> {variable.key}</span></button></td></tr>)}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-neutral-600">Values are hidden after adding. These entries are temporary and are not saved to a deployment environment.</p>
    </div>
  );
}

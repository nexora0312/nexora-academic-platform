"use client";

import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  AlertCircle,
  Eye,
  Pencil,
  Plus,
  Search,
  UsersRound,
  X,
} from "lucide-react";
import {
  entityConfigs,
  mockEntities,
  type AdminEntity,
  type EntityField,
  type EntityRecord,
} from "./admin-mock-data";

type DialogMode = "add" | "edit" | "view" | null;

export function EntityManagement({ entity }: { entity: AdminEntity }) {
  const config = entityConfigs[entity];
  const [records, setRecords] = useState<EntityRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("all");
  const [dialogMode, setDialogMode] = useState<DialogMode>(null);
  const [selectedRecord, setSelectedRecord] = useState<EntityRecord | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    let cancelled = false;
    Promise.resolve()
      .then(() => {
        if (!cancelled) {
          setRecords(mockEntities[entity].map((record) => ({ ...record })));
          setLoadError(null);
          setIsLoading(false);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLoadError(
            error instanceof Error ? error.message : `Unable to load ${config.title.toLowerCase()}.`,
          );
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [config.title, entity, retryCount]);

  const departments = useMemo(
    () =>
      Array.from(
        new Set(records.map((record) => record.department).filter(Boolean)),
      ).sort(),
    [records],
  );
  const filteredRecords = useMemo(() => {
    const query = search.trim().toLowerCase();
    return records.filter((record) => {
      const matchesSearch =
        !query || Object.values(record).some((value) => value.toLowerCase().includes(query));
      const matchesDepartment =
        !config.filterField ||
        department === "all" ||
        record[config.filterField] === department;
      return matchesSearch && matchesDepartment;
    });
  }, [config.filterField, department, records, search]);

  function openDialog(mode: Exclude<DialogMode, null>, record?: EntityRecord) {
    setSuccessMessage("");
    setSelectedRecord(record ? { ...record } : null);
    setDialogMode(mode);
  }

  function closeDialog() {
    setDialogMode(null);
    setSelectedRecord(null);
  }

  function saveRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formValues = Object.fromEntries(
      config.fields.map((field) => [field.key, String(formData.get(field.key) ?? "").trim()]),
    );

    if (dialogMode === "edit" && selectedRecord) {
      const updatedRecord = { ...selectedRecord, ...formValues };
      setRecords((current) =>
        current.map((record) =>
          recordIdentity(record) === recordIdentity(selectedRecord)
            ? updatedRecord
            : record,
        ),
      );
      setSuccessMessage(`${capitalize(config.singular)} details updated.`);
    } else {
      setRecords((current) => [formValues, ...current]);
      setSuccessMessage(`${capitalize(config.singular)} added successfully.`);
    }
    closeDialog();
  }

  return (
    <div className="space-y-7">
      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-[#8e6d13]">Campus administration</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#241917] sm:text-[30px]">
            {config.title}
          </h1>
          <p className="mt-2 text-sm leading-6 text-[#806d69]">{config.description}</p>
        </div>
        <button
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#570005] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#7a1214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#570005]"
          onClick={() => openDialog("add")}
          type="button"
        >
          <Plus aria-hidden="true" className="size-4" />
          Add {config.singular}
        </button>
      </header>

      {successMessage && (
        <p
          className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          role="status"
        >
          {successMessage}
        </p>
      )}

      <section
        aria-busy={isLoading}
        className="overflow-hidden rounded-2xl border border-[#ecd7d5] bg-white"
      >
        <div className="flex flex-col gap-4 border-b border-[#f1e4e2] p-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="font-semibold text-[#241917]">All {config.title.toLowerCase()}</h2>
            <p aria-live="polite" className="mt-1 text-xs text-[#947f79]">
              Showing {filteredRecords.length} of {records.length} records
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <label className="relative block sm:w-64">
              <span className="sr-only">{config.searchLabel}</span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#a28e89]"
              />
              <input
                className="h-10 w-full rounded-xl border border-[#ecd7d5] bg-[#fffdfc] pl-9 pr-3 text-sm text-[#241917] outline-none placeholder:text-[#a28e89] focus:border-[#a65254] focus:ring-2 focus:ring-[#570005]/10"
                onChange={(event) => setSearch(event.target.value)}
                placeholder={config.searchPlaceholder}
                type="search"
                value={search}
              />
            </label>
            {config.filterField && (
              <label>
                <span className="sr-only">Filter by department</span>
                <select
                  className="h-10 w-full rounded-xl border border-[#ecd7d5] bg-[#fffdfc] px-3 text-sm text-[#58413f] outline-none focus:border-[#a65254] focus:ring-2 focus:ring-[#570005]/10 sm:w-48"
                  onChange={(event) => setDepartment(event.target.value)}
                  value={department}
                >
                  <option value="all">{config.filterLabel}</option>
                  {departments.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>

        {isLoading ? (
          <div className="px-5 py-16 text-center" role="status">
            <span className="mx-auto block size-6 animate-spin rounded-full border-2 border-[#ecd7d5] border-t-[#570005]" />
            <p className="mt-3 text-sm text-[#806d69]">Loading {config.title.toLowerCase()}...</p>
          </div>
        ) : loadError ? (
          <div className="px-5 py-14 text-center">
            <AlertCircle aria-hidden="true" className="mx-auto size-9 text-[#ba1a1a]" />
            <h3 className="mt-3 font-semibold text-[#241917]">
              Could not load {config.title.toLowerCase()}
            </h3>
            <p className="mt-1 text-sm text-[#ba1a1a]" role="alert">
              {loadError}
            </p>
            <button
              className="mt-4 rounded-xl border border-[#ecd7d5] px-4 py-2 text-sm font-semibold text-[#58413f] hover:bg-[#fff8f7]"
              onClick={() => {
                setLoadError(null);
                setIsLoading(true);
                setRetryCount((current) => current + 1);
              }}
              type="button"
            >
              Try again
            </button>
          </div>
        ) : filteredRecords.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#fff0ef] text-[#7a1214]">
              {search || department !== "all" ? (
                <AlertCircle aria-hidden="true" className="size-5" />
              ) : (
                <UsersRound aria-hidden="true" className="size-5" />
              )}
            </span>
            <h3 className="mt-4 text-sm font-semibold text-[#241917]">
              {search || department !== "all"
                ? `No ${config.title.toLowerCase()} match those filters`
                : `No ${config.title.toLowerCase()} yet`}
            </h3>
            <p className="mt-1 text-sm text-[#947f79]">
              {search || department !== "all"
                ? "Try another search or change the department filter."
                : `Add a ${config.singular} to get started.`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-190 text-left text-sm">
              <thead className="bg-[#fffdfc] text-[11px] font-semibold uppercase tracking-wide text-[#947f79]">
                <tr>
                  <th className="px-6 py-3.5">Name</th>
                  {config.columns.map((column) => (
                    <th className="px-4 py-3.5" key={column.key}>
                      {column.label}
                    </th>
                  ))}
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f5eeec]">
                {filteredRecords.map((record, index) => (
                  <tr className="transition hover:bg-[#fffdfc]" key={recordKey(record, index)}>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className={`flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarTone(index)}`}>
                          {initials(record.name)}
                        </span>
                        <div>
                          <p className="font-semibold text-[#332724]">{record.name}</p>
                          <p className="mt-0.5 text-xs text-[#947f79]">
                            {record.email ?? record.index ?? record.code ?? record.program ?? ""}
                          </p>
                        </div>
                      </div>
                    </td>
                    {config.columns.map(({ key }) => (
                      <td className="max-w-56 truncate px-4 py-4 text-[#705c55]" key={key}>
                        {key === "status" ? (
                          <StatusBadge status={record[key]} />
                        ) : (
                          record[key] || "—"
                        )}
                      </td>
                    ))}
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <ActionButton
                          label={`View ${record.name}`}
                          onClick={() => openDialog("view", record)}
                        >
                          <Eye aria-hidden="true" className="size-4" />
                        </ActionButton>
                        <ActionButton
                          label={`Edit ${record.name}`}
                          onClick={() => openDialog("edit", record)}
                        >
                          <Pencil aria-hidden="true" className="size-4" />
                        </ActionButton>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {filteredRecords.length > 0 && (
          <div className="border-t border-[#f1e4e2] px-5 py-3 text-xs text-[#947f79] sm:px-6">
            Sample data · Changes are stored in this session only.
          </div>
        )}
      </section>

      {dialogMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#241917]/45 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            aria-labelledby="entity-dialog-title"
            aria-modal="true"
            className="my-auto max-h-[calc(100vh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            role="dialog"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#f1e4e2] px-6 py-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8e6d13]">
                  {config.title}
                </p>
                <h2 className="mt-1 text-lg font-bold text-[#241917]" id="entity-dialog-title">
                  {dialogMode === "view"
                    ? `${config.singular} details`
                    : dialogMode === "edit"
                      ? `Edit ${config.singular}`
                      : `Add ${config.singular}`}
                </h2>
              </div>
              <button
                aria-label="Close dialog"
                className="rounded-lg p-2 text-[#806d69] hover:bg-[#fff0ef] hover:text-[#570005]"
                onClick={closeDialog}
                type="button"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
            {dialogMode === "view" && selectedRecord ? (
              <div className="grid gap-4 px-6 py-6 sm:grid-cols-2">
                {config.fields.map((field) => (
                  <div className="rounded-xl bg-[#fff8f7] p-3.5" key={field.key}>
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[#947f79]">
                      {field.label}
                    </p>
                    <p className="mt-1.5 wrap-break-word text-sm font-medium text-[#332724]">
                      {selectedRecord[field.key] || "—"}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <form className="space-y-5 px-6 py-6" onSubmit={saveRecord}>
                <div className="grid gap-4 sm:grid-cols-2">
                  {config.fields.map((field) => (
                    <EntityInput
                      field={field}
                      key={field.key}
                      value={selectedRecord?.[field.key] ?? ""}
                    />
                  ))}
                </div>
                <div className="flex justify-end gap-2 border-t border-[#f1e4e2] pt-4">
                  <button
                    className="rounded-xl border border-[#ecd7d5] px-4 py-2.5 text-sm font-semibold text-[#58413f] hover:bg-[#fff8f7]"
                    onClick={closeDialog}
                    type="button"
                  >
                    Cancel
                  </button>
                  <button
                    className="rounded-xl bg-[#570005] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#7a1214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#570005]"
                    type="submit"
                  >
                    {dialogMode === "edit" ? "Save changes" : `Add ${config.singular}`}
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function EntityInput({ field, value }: { field: EntityField; value: string }) {
  const inputClass =
    "mt-1.5 h-10 w-full rounded-xl border border-[#ecd7d5] bg-white px-3 text-sm text-[#241917] outline-none placeholder:text-[#a28e89] focus:border-[#a65254] focus:ring-2 focus:ring-[#570005]/10";
  return (
    <label className="block text-xs font-semibold text-[#58413f]">
      {field.label}
      {field.type === "select" ? (
        <select
          className={inputClass}
          defaultValue={value || ""}
          name={field.key}
          required
        >
          <option disabled value="">
            Select {field.label.toLowerCase()}
          </option>
          {field.options?.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          autoComplete="off"
          className={inputClass}
          defaultValue={value}
          name={field.key}
          placeholder={field.placeholder}
          required
          type={field.type ?? "text"}
        />
      )}
    </label>
  );
}

function ActionButton({
  children,
  label,
  onClick,
}: {
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={label}
      className="flex size-8 items-center justify-center rounded-lg text-[#806d69] hover:bg-[#fff0ef] hover:text-[#570005] focus-visible:outline-2 focus-visible:outline-[#570005]"
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function StatusBadge({ status }: { status?: string }) {
  const tone =
    status === "Active"
      ? "bg-[#eaf4ed] text-[#34714b]"
      : status === "On leave" || status === "Draft"
        ? "bg-[#fff4df] text-[#8e6d13]"
        : "bg-[#f5e7e5] text-[#7a1214]";
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${tone}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {status || "Unknown"}
    </span>
  );
}

function initials(name?: string) {
  return (
    name
      ?.split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() ?? "—"
  );
}

function avatarTone(index: number) {
  const tones = [
    "bg-[#f4dfe0] text-[#7a1214]",
    "bg-[#ffefd4] text-[#8e6d13]",
    "bg-[#e4efe8] text-[#34714b]",
    "bg-[#e7e9f4] text-[#48558c]",
  ];
  return tones[index % tones.length];
}

function recordKey(record: EntityRecord, index: number) {
  return `${record.index ?? record.code ?? record.email ?? record.name}-${index}`;
}

function recordIdentity(record: EntityRecord) {
  return record.index ?? record.code ?? record.email ?? record.name;
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

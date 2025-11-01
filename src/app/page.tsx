"use client";

import { useRouter } from "next/router";
import { useEffect, useState, useRef } from "react";
//TODO: infer type from schema
type Advocate = {
  firstName: string;
  lastName: string;
  city: string;
  degree: string;
  specialties: string[];
  yearsOfExperience: number;
  phoneNumber: number;
};

export default function Home() {
  const [advocates, setAdvocates] = useState<Advocate[]>([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const debounceRef = useRef<number | null>(null);

  const fetchAdvocates = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query) params.set("q", query);
      params.set("page", String(page));
      params.set("limit", String(limit));

      const res = await fetch(`/api/advocates?${params.toString()}`);
      const json = await res.json();
      setAdvocates(json.data ?? []);
    } catch (err: any) {
      console.error(err);
      setError(err.error);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdvocates();
  }, []);

  // Debounced search when query changes
  useEffect(() => {
    if (debounceRef.current) window.clearTimeout(debounceRef.current);
    debounceRef.current = window.setTimeout(() => {
      setPage(1); // reset to first page on new query
      fetchAdvocates();
    }, 300);
    return () => {
      if (debounceRef.current) window.clearTimeout(debounceRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  // page change
  useEffect(() => {
    fetchAdvocates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, limit]);

  const resetSearch = () => {
    setQuery("");
    setPage(1);
  };

  return (
    <>
      <header className="my-6 p-6 max-w-6xl mx-auto rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-green-800">Solace</h1>
        <p className="text-gray-600 mt-1 text-gray-600">
          Find an advocate for your needs.
        </p>
      </header>
      <main className="p-6 max-w-6xl mx-auto">
        <section className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div className="md:col-span-2">
            <label htmlFor="search" className="sr-only">
              Search advocates
            </label>
            <input
              id="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, city, degree, experience..."
              className="w-full px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-50"
            />
          </div>

          <div className="flex gap-2 items-center">
            <button
              onClick={resetSearch}
              className="px-5 py-2 rounded-lg bg-green-800 hover:bg-green-800 text-white shadow-sm"
              aria-label="Reset search"
            >
              Reset search
            </button>
            <div className="ml-auto text-sm text-gray-600">
              {loading ? "Searching..." : `Showing ${advocates.length}`}
            </div>
          </div>
        </section>
        {loading ? (
          <div className="text-xl text-center font-bold">
            Searching our records...
          </div>
        ) : error ? (
          <div className="text-xl text-center font-bold">{error}</div>
        ) : (
          <section>
            <div className="overflow-x-auto rounded shadow">
              <table className="min-w-full table-auto">
                <thead className="bg-green-800 text-white">
                  <tr>
                    <th className="text-left p-3">Name</th>
                    <th className="text-left p-3">City</th>
                    <th className="text-left p-3">Degree</th>
                    <th className="text-left p-3">Specialties</th>
                    <th className="text-left p-3">Years</th>
                    <th className="text-left p-3">Phone</th>
                  </tr>
                </thead>
                <tbody>
                  {advocates.map((a, idx) => (
                    <tr
                      key={`${a.phoneNumber ?? idx}-${idx}`}
                      className="odd:bg-white even:bg-slate-50"
                    >
                      <td className="p-3">
                        <div className="font-medium">
                          {a.firstName} {a.lastName}
                        </div>
                      </td>
                      <td className="p-3">{a.city}</td>
                      <td className="p-3">{a.degree}</td>
                      <td className="p-3">
                        <div className="flex flex-wrap gap-2">
                          {a.specialties.slice(0, 4).map((s, i) => (
                            <span
                              key={i}
                              className="text-xs bg-green-50 px-2 py-1 rounded"
                            >
                              {s}
                            </span>
                          ))}
                          {a.specialties.length > 4 && (
                            <span className="text-xs text-gray-500">
                              +{a.specialties.length - 4} more
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3">{a.yearsOfExperience}</td>
                      <td className="p-3">{a.phoneNumber}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-gray-600">Page {page}</div>
              <div className="flex gap-2 items-center">
                <p className="text-sm text-gray-600">Items per page:</p>
                <select
                  className="border rounded p-1 bg-white"
                  onChange={(e) => setLimit(e.target.value)}
                  value={limit}
                >
                  <option value="5">5</option>
                  <option value="10">10</option>
                  <option value="20">20</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 bg-white border rounded hover:bg-slate-50"
                  disabled={page === 1}
                >
                  Prev
                </button>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1 bg-white border rounded hover:bg-slate-50"
                >
                  Next
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  );
}

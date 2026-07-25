import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { FaPlus } from "react-icons/fa";
import MainLayout from "../layouts/MainLayout";
import CrimeFilter from "../components/crime/CrimeFilter";
import CrimeTable from "../components/crime/CrimeTable";
import CrimeForm from "../components/crime/CrimeForm";
import CrimeDetail from "../components/crime/CrimeDetail";
import { getFilteredCrimes } from "../services/crimeService";

const PAGE_SIZE = 10;

function CrimeDetails() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allCrimes, setAllCrimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [showForm, setShowForm] = useState(searchParams.get("add") === "true");
  const [selectedCrimeId, setSelectedCrimeId] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    if (searchParams.get("add") === "true") {
      setShowForm(true);
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const fetchCrimes = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const data = await getFilteredCrimes({ ...params, limit: 200 });
      setAllCrimes(Array.isArray(data) ? data : []);
    } catch {
      setAllCrimes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCrimes();
  }, [fetchCrimes]);

  const handleFilter = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    fetchCrimes(newFilters);
  };

  const handleReset = () => {
    setFilters({});
    setPage(1);
    fetchCrimes();
  };

  const totalPages = Math.ceil(allCrimes.length / PAGE_SIZE);
  const pageCrimes = allCrimes.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <MainLayout>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <span className="w-1.5 h-8 rounded-full" style={{ background: "#C9A84C" }} />
            Crime Cases
          </h1>
          <p className="text-sm mt-1" style={{ color: "#8B9BB4" }}>
            {allCrimes.length} total records found
          </p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="btn flex items-center gap-2 text-sm"
        >
          <FaPlus size={14} />
          Register Crime
        </button>
      </div>
      <CrimeFilter onFilter={handleFilter} onReset={handleReset} filters={filters} />
      <div className="mt-6">
        <CrimeTable
          crimes={pageCrimes}
          loading={loading}
          onSelectCrime={setSelectedCrimeId}
          page={page}
          totalPages={totalPages}
          onPrev={() => setPage((p) => Math.max(1, p - 1))}
          onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
        />
      </div>
      {showForm && (
        <CrimeForm
          onClose={() => setShowForm(false)}
          onSuccess={() => fetchCrimes(filters)}
        />
      )}
      {selectedCrimeId && (
        <CrimeDetail
          crimeId={selectedCrimeId}
          onClose={() => setSelectedCrimeId(null)}
        />
      )}
    </MainLayout>
  );
}

export default CrimeDetails;

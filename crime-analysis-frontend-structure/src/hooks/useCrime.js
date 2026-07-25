import { useState, useEffect, useCallback } from "react";
import * as crimeService from "../services/crimeService";

export function useCrimeStats() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    crimeService
      .getStatistics()
      .then(setStats)
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return { stats, loading };
}

export function useCrimeTrends() {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    crimeService
      .getTrends()
      .then(setTrends)
      .catch(() => setTrends([]))
      .finally(() => setLoading(false));
  }, []);

  return { trends, loading };
}

export function useCrimeCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    crimeService
      .getCategories()
      .then(setCategories)
      .catch(() => setCategories([]))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading };
}

export function useCrimeAreas() {
  const [areas, setAreas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    crimeService
      .getAreas()
      .then(setAreas)
      .catch(() => setAreas([]))
      .finally(() => setLoading(false));
  }, []);

  return { areas, loading };
}

export function useCrimeFilter() {
  const [crimes, setCrimes] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchFiltered = useCallback(async (params = {}) => {
    setLoading(true);
    try {
      const data = await crimeService.getFilteredCrimes(params);
      setCrimes(data);
    } catch {
      setCrimes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return { crimes, loading, fetchFiltered };
}

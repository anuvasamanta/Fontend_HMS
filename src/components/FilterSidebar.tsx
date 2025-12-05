"use client";
import { useEffect, useState } from "react";
import { Form, InputGroup } from "react-bootstrap";

export default function FilterSidebar({ onFilterChange }: any) {
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("");

  // Fetch specialties from backend
  const loadSpecialties = async () => {
    const res = await fetch("http://localhost:8400/user/getDoctorSpecialties");
    const data = await res.json();
    setSpecialties(data.specialties || []);
  };

  useEffect(() => {
    loadSpecialties();
  }, []);

  const handleSelect = (value: string) => {
    const newValue = value === selectedSpecialization ? "" : value;

    setSelectedSpecialization(newValue);

    onFilterChange((prev: any) => ({
      ...prev,
      specialization: newValue,
    }));
  };

  return (
    <div className="p-3 border rounded-4 shadow-sm bg-white mb-4">
      <h5 className="fw-bold mb-3">Filters</h5>

      <h6 className="fw-semibold">Specialities</h6>

      <InputGroup className="mb-3">
        <Form.Control
          placeholder="Search Speciality"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </InputGroup>

      <div style={{ maxHeight: "60vh", overflowY: "auto" }}>
        {specialties
          .filter((s) => s.toLowerCase().includes(search.toLowerCase()))
          .map((s, idx) => (
            <Form.Check
              key={idx}
              type="checkbox"
              label={s}
              checked={selectedSpecialization === s}
              onChange={() => handleSelect(s)}
            />
          ))}
      </div>
    </div>
  );
}
